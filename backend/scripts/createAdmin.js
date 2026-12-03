import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../.env') });

async function createAdmin() {
  const rl = readline.createInterface({ input, output });
  try {
    const fullName =
      process.env.ADMIN_NAME || (await rl.question('Admin Full Name: ')).trim();
    const email =
      (process.env.ADMIN_EMAIL || (await rl.question('Admin Email: '))).trim().toLowerCase();
    const phoneNumber =
      process.env.ADMIN_PHONE || (await rl.question('Admin Phone Number: ')).trim();
    const password =
      process.env.ADMIN_PASSWORD || (await rl.question('Admin Password (min 6 chars): '));

    if (!fullName || !email || !phoneNumber || !password || password.length < 6) {
      throw new Error('All fields are required and password must be at least 6 characters.');
    }

    await connectDB(process.env.MONGODB_URI);

    const existing = await User.findOne({ email });
    if (existing) {
      existing.role = 'admin';
      existing.fullName = fullName;
      existing.phoneNumber = phoneNumber;
      existing.password = password;
      await existing.save();
      console.log(`Updated existing user (${email}) to admin role.`);
    } else {
      await User.create({
        fullName,
        email,
        phoneNumber,
        password,
        preferredLanguage: 'English',
        role: 'admin'
      });
      console.log(`Created new admin account: ${email}`);
    }
  } catch (err) {
    console.error('Failed to create admin:', err.message);
    process.exitCode = 1;
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
}

createAdmin();
