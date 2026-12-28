
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI inside .env");
}

const cached = globalThis as typeof globalThis & {
  mongoose?: {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
};

const cachedMongoose = cached.mongoose ?? {
  conn: null,
  promise: null,
};

cached.mongoose = cachedMongoose;

export async function connectDB() {
  if (cachedMongoose.conn) {
    return cachedMongoose.conn;
  }

  if (!cachedMongoose.promise) {
    cachedMongoose.promise = mongoose.connect(MONGODB_URI);
  }

  try {
    cachedMongoose.conn = await cachedMongoose.promise;
    console.log("MongoDB connected successfully!");
    return cachedMongoose.conn;
  } catch (error) {
    cachedMongoose.promise = null;
    throw error;
  }
}
