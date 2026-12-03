import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });

const PORT = Number(process.env.PORT || 5000);

async function startServer() {
  if (!process.env.JWT_SECRET) {
    console.error('FATAL: JWT_SECRET is not set in environment variables.');
    process.exit(1);
  }

  try {
    await connectDB(process.env.MONGODB_URI);
    const app = createApp();
    app.listen(PORT, () => {
      console.log(`Sahayak AI backend listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start Sahayak AI backend:', err.message);
    process.exit(1);
  }
}

startServer();
