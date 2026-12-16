import mongoose from 'mongoose';

let memoryServer;

export async function connectDB(databaseUri = process.env.MONGODB_URI) {
  if (mongoose.connection.readyState === 1) return mongoose.connection;

  let uri = databaseUri || 'mongodb://127.0.0.1:27017/estatehub';
  if (uri === ':memory:' || process.env.MONGODB_MEMORY === 'true') {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri();
  }

  await mongoose.connect(uri);
  return mongoose.connection;
}

export function getDB() {
  return mongoose.connection;
}

export async function closeDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = undefined;
  }
}

export async function clearDB() {
  await mongoose.connection.dropDatabase();
}
