import mongoose from 'mongoose';

let isConnected = false;

export default async function connect() {
  if (isConnected) {
    return;
  }

  try {
    const conn = await mongoose.connect(process.env.MongoDB_URI!);
    isConnected = true;
  } catch (error) {
    const err = error as Error;
    throw new Error('Failed to connect to MongoDB');
  }
}
