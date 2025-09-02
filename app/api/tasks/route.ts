import { NextResponse } from "next/server"
import { dbConnect } from "@/lib/db"
import { Task } from "@/models/Task"
import { getUserFromCookie } from "@/lib/jwt"

export async function GET() {
  // ✅ Await the promise
  const token = await getUserFromCookie()
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  await dbConnect()
  const tasks = await Task.find({ userId: token.userId }).sort({ createdAt: -1 })

  return NextResponse.json({ tasks })
}

export async function POST(req: Request) {
  // ✅ Await the promise
  const token = await getUserFromCookie()
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  await dbConnect()
  const { title, description } = await req.json()

  if (!title) {
    return NextResponse.json({ error: "Title required" }, { status: 400 })
  }

  const task = await Task.create({
    userId: token.userId,
    title,
    description,
    completed: false,
  })

  return NextResponse.json({ task }, { status: 201 })
}
