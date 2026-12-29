import mongoose from 'mongoose';
import { env } from './env';

export async function connectDB(uri = env.mongodbUri): Promise<void> {
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri);
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}
