import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI
if (!MONGODB_URI) {
  throw new Error("Missing MONGODB_URI. Add it in Project Settings > Environment Variables.")
}

let cached = (global as any).mongoose as {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null }
}

export async function dbConnect() {
  if (cached.conn) return cached.conn
  const MONGODB_URI = process.env.MONGODB_URI
  if (!MONGODB_URI) {
    throw new Error(
      "Missing MONGODB_URI. Add it in .env.local (development) or Project Settings > Environment Variables.",
    )
  }
  if (!cached.promise) {
    try {
      // Optional: make query casting explicit for Mongoose 7+
      mongoose.set("strictQuery", true)
      cached.promise = mongoose.connect(MONGODB_URI).then((m) => m)
    } catch (err: any) {
      console.error("[v0] Mongo connection error:", err?.message || err)
      throw err
    }
  }
  cached.conn = await cached.promise
  return cached.conn
}
