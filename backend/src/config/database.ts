import mongoose from 'mongoose';
import { env } from './environment';

export async function connectToDatabase(): Promise<void> {
  try {
    await mongoose.connect(env.MONGODB_URI, {
      dbName: env.DATABASE_NAME,
    });
    console.log(`Connected to MongoDB (${env.DATABASE_NAME})`);
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
}
