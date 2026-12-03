import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Organization from '../models/Organization.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const DEMO_SEED_ORGANIZATIONS = [
  {
    name: 'Asha Kiran Community Clinic (Demo)',
    description:
      'Sample community health center offering primary checkups, essential medicine guidance, and patient triage.',
    assistanceCategories: ['Medical Assistance'],
    servicesOffered: [
      'Primary Medical Screening (Demo)',
      'Essential Medicine Guidance',
      'Maternal & Pediatric Checkups'
    ],
    address: 'Demo Sector 12, Civic Care Road',
    city: 'New Delhi',
    state: 'Delhi',
    contactNumber: '+91 0000-110-101',
    email: 'medical-demo@sahayak-example.org',
    website: 'https://example.org/asha-kiran-demo',
    coordinates: { lat: 28.6139, lng: 77.209 },
    languagesSupported: ['English', 'Hindi'],
    availability: '24/7 Demo Intake',
    verificationStatus: 'Demo',
    isDemo: true
  },
  {
    name: 'Annapurna Shared Kitchen Network (Demo)',
    description:
      'Sample food bank and community kitchen providing daily hot meals and emergency dry ration kits.',
    assistanceCategories: ['Food and Basic Needs'],
    servicesOffered: [
      'Daily Hot Meals (Demo)',
      'Weekly Family Ration Kits',
      'Clean Drinking Water Access'
    ],
    address: 'Demo Lane 4, Harbour Welfare Zone',
    city: 'Mumbai',
    state: 'Maharashtra',
    contactNumber: '+91 0000-110-102',
    email: 'food-demo@sahayak-example.org',
    website: 'https://example.org/annapurna-demo',
    coordinates: { lat: 19.076, lng: 72.8777 },
    languagesSupported: ['English', 'Hindi', 'Marathi'],
    availability: 'Daily, 8:00 AM – 9:00 PM',
    verificationStatus: 'Demo',
    isDemo: true
  },
  {
    name: 'Punjab Seva Langar & Ration Collective (Demo)',
    description:
      'Sample food and basic needs support center serving families and travelers across Punjab with cooked meals and ration kits.',
    assistanceCategories: ['Food and Basic Needs', 'Shelter and Housing'],
    servicesOffered: [
      'Community Meal Distribution (Demo)',
      'Emergency Dry Ration Packs',
      'Winter Blanket Support'
    ],
    address: 'Demo GT Road, Model Town Block',
    city: 'Ludhiana',
    state: 'Punjab',
    contactNumber: '+91 0000-110-111',
    email: 'punjab-food-demo@sahayak-example.org',
    website: 'https://example.org/punjab-seva-demo',
    coordinates: { lat: 30.901, lng: 75.8573 },
    languagesSupported: ['Punjabi', 'Hindi', 'English'],
    availability: 'Daily, 7:00 AM – 10:00 PM',
    verificationStatus: 'Demo',
    isDemo: true
  },
  {
    name: 'VidyaJyoti Learning Collective (Demo)',
    description:
      'Sample educational trust assisting first-generation learners with scholarships, books, and digital literacy.',
    assistanceCategories: ['Education Support'],
    servicesOffered: [
      'Scholarship Application Help (Demo)',
      'Free Textbook & Kit Distribution',
      'After-School Mentorship'
    ],
    address: 'Demo Avenue 8, Knowledge Park',
    city: 'Bengaluru',
    state: 'Karnataka',
    contactNumber: '+91 0000-110-103',
    email: 'edu-demo@sahayak-example.org',
    website: 'https://example.org/vidyajyoti-demo',
    coordinates: { lat: 12.9716, lng: 77.5946 },
    languagesSupported: ['English', 'Hindi', 'Telugu'],
    availability: 'Mon–Sat, 9:30 AM – 6:00 PM',
    verificationStatus: 'Demo',
    isDemo: true
  },
  {
    name: 'Swavalamban Financial Aid Desk (Demo)',
    description:
      'Sample social finance desk helping families navigate emergency micro-grants and public welfare documentation.',
    assistanceCategories: ['Financial Assistance'],
    servicesOffered: [
      'Emergency Utility & Rent Guidance (Demo)',
      'Welfare Scheme Enrollment Help',
      'Livelihood Micro-Grant Referrals'
    ],
    address: 'Demo Plaza 3, Citizen Support Block',
    city: 'Jaipur',
    state: 'Rajasthan',
    contactNumber: '+91 0000-110-104',
    email: 'finance-demo@sahayak-example.org',
    website: 'https://example.org/swavalamban-demo',
    coordinates: { lat: 26.9124, lng: 75.7873 },
    languagesSupported: ['English', 'Hindi'],
    availability: 'Mon–Fri, 10:00 AM – 5:30 PM',
    verificationStatus: 'Demo',
    isDemo: true
  },
  {
    name: 'Suraksha Sakhi Crisis Hub (Demo)',
    description:
      'Sample women support center offering confidential counseling, legal guidance, and emergency safe stay referrals.',
    assistanceCategories: ['Women Safety'],
    servicesOffered: [
      'Confidential Crisis Listening (Demo)',
      'Legal Aid Navigation',
      'Emergency Safe Shelter Referral'
    ],
    address: 'Demo Wing B, Safe Haven Complex',
    city: 'New Delhi',
    state: 'Delhi',
    contactNumber: '+91 0000-110-105',
    email: 'safety-demo@sahayak-example.org',
    website: 'https://example.org/suraksha-sakhi-demo',
    coordinates: { lat: 28.6304, lng: 77.2177 },
    languagesSupported: ['English', 'Hindi', 'Bengali'],
    availability: '24/7 Confidential Demo Desk',
    verificationStatus: 'Demo',
    isDemo: true
  },
  {
    name: 'BalRaksha Child Care Alliance (Demo)',
    description:
      'Sample child welfare organization supporting vulnerable minors with safe care, nutrition, and school re-entry.',
    assistanceCategories: ['Child Protection', 'Education Support'],
    servicesOffered: [
      'Child Welfare Triage (Demo)',
      'Safe Transitional Care',
      'Nutrition & School Reintegration'
    ],
    address: 'Demo Street 19, Park Welfare Circle',
    city: 'Kolkata',
    state: 'West Bengal',
    contactNumber: '+91 0000-110-106',
    email: 'child-demo@sahayak-example.org',
    website: 'https://example.org/balraksha-demo',
    coordinates: { lat: 22.5726, lng: 88.3639 },
    languagesSupported: ['English', 'Hindi', 'Bengali'],
    availability: '24/7 Demo Response',
    verificationStatus: 'Demo',
    isDemo: true
  },
  {
    name: 'ManasCare Listening Center (Demo)',
    description:
      'Sample mental wellness collective providing empathetic peer listening, stress counseling, and referral care.',
    assistanceCategories: ['Mental Health Support'],
    servicesOffered: [
      'Multilingual Emotional Support (Demo)',
      'Stress & Anxiety Guidance',
      'Community Support Circles'
    ],
    address: 'Demo Courtyard 7, Marina Wellness Lane',
    city: 'Chennai',
    state: 'Tamil Nadu',
    contactNumber: '+91 0000-110-107',
    email: 'wellbeing-demo@sahayak-example.org',
    website: 'https://example.org/manascare-demo',
    coordinates: { lat: 13.0827, lng: 80.2707 },
    languagesSupported: ['English', 'Tamil', 'Telugu'],
    availability: 'Daily, 8:00 AM – 11:00 PM',
    verificationStatus: 'Demo',
    isDemo: true
  },
  {
    name: 'Vriddha Sathi Senior Care (Demo)',
    description:
      'Sample elder care service delivering home check-ins, mobility aid loans, and senior citizen benefit help.',
    assistanceCategories: ['Elderly Care'],
    servicesOffered: [
      'Home Wellness Check-ins (Demo)',
      'Mobility & Hearing Aid Support',
      'Pension Paperwork Assistance'
    ],
    address: 'Demo Garden Road 14, Silver Care Enclave',
    city: 'Pune',
    state: 'Maharashtra',
    contactNumber: '+91 0000-110-108',
    email: 'senior-demo@sahayak-example.org',
    website: 'https://example.org/vriddha-sathi-demo',
    coordinates: { lat: 18.5204, lng: 73.8567 },
    languagesSupported: ['English', 'Hindi', 'Marathi'],
    availability: 'Mon–Sun, 8:00 AM – 8:00 PM',
    verificationStatus: 'Demo',
    isDemo: true
  },
  {
    name: 'Apada Rahat Rapid Relief (Demo)',
    description:
      'Sample disaster preparedness and relief network coordinating emergency kits, shelter maps, and family check-ins.',
    assistanceCategories: ['Disaster Relief', 'Shelter and Housing'],
    servicesOffered: [
      'Emergency Relief Kits (Demo)',
      'Flood & Cyclone Shelter Coordination',
      'Post-Disaster Family Reconnect'
    ],
    address: 'Demo Logistics Hub 2, Coastal Relief Way',
    city: 'Chennai',
    state: 'Tamil Nadu',
    contactNumber: '+91 0000-110-110',
    email: 'relief-demo@sahayak-example.org',
    website: 'https://example.org/apada-rahat-demo',
    coordinates: { lat: 13.0475, lng: 80.209 },
    languagesSupported: ['English', 'Tamil', 'Hindi'],
    availability: '24/7 Emergency Demo Mode',
    verificationStatus: 'Demo',
    isDemo: true
  }
];

async function runSeed() {
  try {
    await connectDB(process.env.MONGODB_URI);
    for (const orgData of DEMO_SEED_ORGANIZATIONS) {
      await Organization.findOneAndUpdate(
        { name: orgData.name },
        { $setOnInsert: orgData },
        { upsert: true, new: true }
      );
    }
    console.log(`Seeded ${DEMO_SEED_ORGANIZATIONS.length} demo organizations cleanly.`);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

if (process.argv[1]?.endsWith('seedData.js')) {
  runSeed();
}
