import mongoose from 'mongoose';

async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI is missing in the environment variables.');
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected');
}

export default connectDatabase;
