import { NextResponse } from "next/server"
import { dbConnect } from "@/lib/db"
import { Task } from "@/models/Task"
import { getUserFromCookie } from "@/lib/jwt"

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  // ✅ Await the promise
  const token = await getUserFromCookie()
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  await dbConnect()
  const body = await req.json()
  const { title, description, completed } = body

  const task = await Task.findOneAndUpdate(
    { _id: params.id, userId: token.userId },
    {
      $set: {
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(completed !== undefined && { completed }),
      },
    },
    { new: true },
  )

  if (!task) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json({ task })
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  // ✅ Await the promise
  const token = await getUserFromCookie()
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  await dbConnect()
  const res = await Task.deleteOne({ _id: params.id, userId: token.userId })

  if (res.deletedCount === 0) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  return NextResponse.json({ ok: true })
}
