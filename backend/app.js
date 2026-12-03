import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import chatbotRoutes from './routes/chatbotRoutes.js';
import requestRoutes from './routes/requestRoutes.js';
import organizationRoutes from './routes/organizationRoutes.js';
import escalationRoutes from './routes/escalationRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

export function createApp() {
  const app = express();

  app.use(helmet());

  const rawOrigins = (process.env.CLIENT_URL || 'http://localhost:5173,http://127.0.0.1:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  const allowedOriginSet = new Set(rawOrigins);
  if (allowedOriginSet.has('http://localhost:5173')) {
    allowedOriginSet.add('http://127.0.0.1:5173');
  }
  if (allowedOriginSet.has('http://127.0.0.1:5173')) {
    allowedOriginSet.add('http://localhost:5173');
  }

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOriginSet.has(origin)) {
          return callback(null, true);
        }
        const corsErr = new Error('Origin not allowed by CORS');
        corsErr.statusCode = 403;
        return callback(corsErr);
      },
      credentials: true
    })
  );

  app.use(express.json({ limit: '100kb' }));

  const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false
  });

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 35,
    message: { message: 'Too many authentication attempts. Please try again later.' }
  });

  const chatLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    max: 30,
    message: { message: 'Too many chat messages sent in a short time. Please wait a moment.' }
  });

  app.use('/api', generalLimiter);

  app.get('/api/health', (_req, res) => {
    const dbConnected = mongoose.connection.readyState === 1;
    const geminiConfigured = Boolean(
      process.env.GEMINI_API_KEY &&
        process.env.GEMINI_API_KEY !== 'your_google_gemini_api_key_here'
    );
    res.json({
      status: 'ok',
      service: 'Sahayak AI Backend',
      databaseConnected: dbConnected,
      geminiConfigured
    });
  });

  app.use('/api/auth', authLimiter, authRoutes);
  app.use('/api/users', userRoutes);
  app.use('/api/chat', chatLimiter, chatbotRoutes);
  app.use('/api/requests', requestRoutes);
  app.use('/api/organizations', organizationRoutes);
  app.use('/api/escalations', escalationRoutes);
  app.use('/api/admin', adminRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
