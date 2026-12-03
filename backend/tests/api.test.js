import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import request from 'supertest';
import { MongoMemoryServer } from 'mongodb-memory-server';

import { createApp } from '../app.js';
import User from '../models/User.js';
import Organization from '../models/Organization.js';
import { DEMO_SEED_ORGANIZATIONS } from '../scripts/seedData.js';

let mongod;
let app;
let userToken;
let adminToken;
let guestRequestId;
let guestTrackingToken;
let createdRequestDbId;
let seededOrgId;
let createdOrgId;
let escalationId;

before(async () => {
  process.env.JWT_SECRET = 'test_jwt_secret_sahayak_ai_2026';
  process.env.NODE_ENV = 'test';
  delete process.env.GEMINI_API_KEY;

  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  await Organization.insertMany(DEMO_SEED_ORGANIZATIONS);

  app = createApp();
});

after(async () => {
  await mongoose.disconnect();
  if (mongod) await mongod.stop();
});

test('GET /api/health returns service status and DB state', async () => {
  const res = await request(app).get('/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.status, 'ok');
  assert.equal(res.body.databaseConnected, true);
  assert.equal(res.body.geminiConfigured, false);
});

test('User registration hashes password, prevents duplicates, and issues JWT', async () => {
  const res = await request(app).post('/api/auth/register').send({
    fullName: 'Simran Kaur',
    email: 'simran@example.com',
    phoneNumber: '+91 9876543210',
    preferredLanguage: 'Punjabi',
    password: 'password123',
    confirmPassword: 'password123'
  });

  assert.equal(res.status, 201);
  assert.ok(res.body.token);
  assert.equal(res.body.user.role, 'user');
  assert.equal(res.body.user.password, undefined);
  userToken = res.body.token;

  const dbUser = await User.findOne({ email: 'simran@example.com' }).select('+password');
  assert.ok(dbUser.password.startsWith('$2'));
  assert.notEqual(dbUser.password, 'password123');

  const dupRes = await request(app).post('/api/auth/register').send({
    fullName: 'Simran Duplicate',
    email: 'simran@example.com',
    phoneNumber: '+91 9876543210',
    password: 'password123',
    confirmPassword: 'password123'
  });
  assert.equal(dupRes.status, 409);
});

test('User login validates credentials and protected /api/auth/me works', async () => {
  const badLogin = await request(app).post('/api/auth/login').send({
    email: 'simran@example.com',
    password: 'wrongpassword'
  });
  assert.equal(badLogin.status, 401);

  const loginRes = await request(app).post('/api/auth/login').send({
    email: 'simran@example.com',
    password: 'password123'
  });
  assert.equal(loginRes.status, 200);
  assert.ok(loginRes.body.token);

  const unauthMe = await request(app).get('/api/auth/me');
  assert.equal(unauthMe.status, 401);

  const meRes = await request(app)
    .get('/api/auth/me')
    .set('Authorization', `Bearer ${userToken}`);
  assert.equal(meRes.status, 200);
  assert.equal(meRes.body.user.email, 'simran@example.com');
});

test('Organization directory supports filtering, Punjab search, and coordinate distance', async () => {
  const listRes = await request(app).get('/api/organizations');
  assert.equal(listRes.status, 200);
  assert.equal(listRes.body.count, DEMO_SEED_ORGANIZATIONS.length);
  assert.ok(listRes.body.organizations.every((o) => o.verificationStatus === 'Demo'));
  seededOrgId = listRes.body.organizations[0]._id;

  const searchRes = await request(app)
    .get('/api/organizations/search')
    .query({
      category: 'Food and Basic Needs',
      state: 'Punjab',
      lat: 30.901,
      lng: 75.8573
    });
  assert.equal(searchRes.status, 200);
  assert.ok(searchRes.body.organizations.length >= 1);
  assert.match(searchRes.body.organizations[0].state, /Punjab/i);
  assert.equal(typeof searchRes.body.organizations[0].distanceKm, 'number');

  const detailRes = await request(app).get(`/api/organizations/${seededOrgId}`);
  assert.equal(detailRes.status, 200);
  assert.equal(detailRes.body.organization._id, seededOrgId);
});

test('Guest emergency request triggers safety rules, 112 contacts, history, and privacy protection', async () => {
  const reqRes = await request(app).post('/api/requests').send({
    name: 'Ravi Kumar',
    email: 'ravi.guest@example.com',
    phoneNumber: '+91 9123456789',
    assistanceCategory: 'Medical Assistance',
    problemDescription: 'Patient having severe chest pain and difficulty breathing right now.',
    location: { city: 'Ludhiana', state: 'Punjab' },
    preferredLanguage: 'Hindi',
    urgencyLevel: 'Low'
  });

  assert.equal(reqRes.status, 201);
  assert.ok(reqRes.body.request.requestId.startsWith('SAH-'));
  assert.ok(reqRes.body.request.trackingToken);
  assert.equal(reqRes.body.request.urgencyLevel, 'Emergency');
  assert.ok(reqRes.body.escalationId);
  assert.ok(
    reqRes.body.emergencyContacts.contacts.some((c) => c.number === '112')
  );

  guestRequestId = reqRes.body.request.requestId;
  guestTrackingToken = reqRes.body.request.trackingToken;
  createdRequestDbId = reqRes.body.request.id;

  // Public lookup without token must hide private details
  const publicLookup = await request(app).get(`/api/requests/${guestRequestId}`);
  assert.equal(publicLookup.status, 200);
  assert.equal(publicLookup.body.request.isRestrictedView, true);
  assert.equal(publicLookup.body.request.contactInfo, undefined);
  assert.equal(publicLookup.body.request.problemDescription, undefined);

  // Lookup with tracking token reveals private details
  const tokenLookup = await request(app)
    .get(`/api/requests/${guestRequestId}`)
    .query({ token: guestTrackingToken });
  assert.equal(tokenLookup.status, 200);
  assert.equal(tokenLookup.body.request.isRestrictedView, false);
  assert.equal(tokenLookup.body.request.contactInfo.email, 'ravi.guest@example.com');

  const histRes = await request(app).get(`/api/requests/${guestRequestId}/history`);
  assert.equal(histRes.status, 200);
  assert.equal(histRes.body.history.length, 1);
  assert.equal(histRes.body.history[0].newStatus, 'Submitted');
});

test('Authenticated user can submit request, view my-requests, and log human escalation', async () => {
  const createRes = await request(app)
    .post('/api/requests')
    .set('Authorization', `Bearer ${userToken}`)
    .send({
      name: 'Simran Kaur',
      email: 'simran@example.com',
      phoneNumber: '+91 9876543210',
      assistanceCategory: 'Food and Basic Needs',
      problemDescription: 'Need weekly ration support for a family of four in Ludhiana.',
      location: { city: 'Ludhiana', state: 'Punjab' },
      preferredLanguage: 'Punjabi',
      urgencyLevel: 'Medium'
    });
  assert.equal(createRes.status, 201);

  const myReqRes = await request(app)
    .get('/api/requests/my-requests')
    .set('Authorization', `Bearer ${userToken}`);
  assert.equal(myReqRes.status, 200);
  assert.equal(myReqRes.body.requests.length, 1);

  const escRes = await request(app)
    .post('/api/escalations')
    .set('Authorization', `Bearer ${userToken}`)
    .send({
      requestIdCode: createRes.body.request.requestId,
      escalationReason: 'Need callback from Punjabi-speaking coordinator.',
      urgencyLevel: 'High',
      callbackPhone: '+91 9876543210',
      preferredLanguage: 'Punjabi'
    });
  assert.equal(escRes.status, 201);
  escalationId = escRes.body.escalation._id;

  const myEscRes = await request(app)
    .get('/api/escalations/my-escalations')
    .set('Authorization', `Bearer ${userToken}`);
  assert.equal(myEscRes.status, 200);
  assert.equal(myEscRes.body.escalations.length, 1);
});

test('Chatbot returns honest 503 when Gemini key is absent while preserving immediate emergency alert', async () => {
  const chatRes = await request(app).post('/api/chat/message').send({
    message: 'Someone is unconscious and not breathing, please help',
    preferredLanguage: 'English'
  });

  assert.equal(chatRes.status, 503);
  assert.equal(chatRes.body.geminiUnavailable, true);
  assert.ok(chatRes.body.safetyAlert);
  assert.equal(chatRes.body.safetyAlert.urgencyLevel, 'Emergency');
  assert.ok(
    chatRes.body.safetyAlert.emergencyContacts.contacts.some((c) => c.number === '112')
  );
});

test('Admin routes block normal users (403) and work for authenticated admin', async () => {
  const forbidden = await request(app)
    .get('/api/admin/dashboard')
    .set('Authorization', `Bearer ${userToken}`);
  assert.equal(forbidden.status, 403);

  await User.create({
    fullName: 'Admin Coordinator',
    email: 'admin@sahayak.test',
    phoneNumber: '+91 9999999999',
    password: 'adminPassword123',
    role: 'admin'
  });

  const adminLogin = await request(app).post('/api/auth/login').send({
    email: 'admin@sahayak.test',
    password: 'adminPassword123'
  });
  assert.equal(adminLogin.status, 200);
  adminToken = adminLogin.body.token;

  const dashRes = await request(app)
    .get('/api/admin/dashboard')
    .set('Authorization', `Bearer ${adminToken}`);
  assert.equal(dashRes.status, 200);
  assert.ok(dashRes.body.stats.totalRequests >= 2);
  assert.ok(dashRes.body.stats.emergencyRequests >= 1);

  const statusRes = await request(app)
    .patch(`/api/admin/requests/${createdRequestDbId}/status`)
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ status: 'Under Review', updateMessage: 'Emergency coordinator reviewing case.' });
  assert.equal(statusRes.status, 200);
  assert.equal(statusRes.body.request.status, 'Under Review');

  const assignRes = await request(app)
    .patch(`/api/admin/requests/${createdRequestDbId}/assign`)
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ organizationId: seededOrgId });
  assert.equal(assignRes.status, 200);
  assert.equal(assignRes.body.request.status, 'Assigned');

  const escUpdate = await request(app)
    .patch(`/api/admin/escalations/${escalationId}`)
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ escalationStatus: 'Under Review', adminNotes: 'Assigned to Punjab volunteer desk.' });
  assert.equal(escUpdate.status, 200);
  assert.equal(escUpdate.body.escalation.escalationStatus, 'Under Review');

  const addOrg = await request(app)
    .post('/api/admin/organizations')
    .set('Authorization', `Bearer ${adminToken}`)
    .send({
      name: 'Amritsar Community Aid Trust',
      description: 'Community medical and food support organization.',
      assistanceCategories: ['Medical Assistance', 'Food and Basic Needs'],
      address: 'Mall Road 10',
      city: 'Amritsar',
      state: 'Punjab',
      contactNumber: '+91 9811111111'
    });
  assert.equal(addOrg.status, 201);
  createdOrgId = addOrg.body.organization._id;

  const verifyOrg = await request(app)
    .patch(`/api/admin/organizations/${createdOrgId}/verify`)
    .set('Authorization', `Bearer ${adminToken}`)
    .send({ verificationStatus: 'Verified' });
  assert.equal(verifyOrg.status, 200);
  assert.equal(verifyOrg.body.organization.verificationStatus, 'Verified');

  const delOrg = await request(app)
    .delete(`/api/admin/organizations/${createdOrgId}`)
    .set('Authorization', `Bearer ${adminToken}`);
  assert.equal(delOrg.status, 200);
});
