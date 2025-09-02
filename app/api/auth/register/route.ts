import { NextResponse } from "next/server"
import { dbConnect } from "@/lib/db"
import { User } from "@/models/User"
import bcrypt from "bcryptjs"
import { signToken, setAuthCookie } from "@/lib/jwt"

export async function POST(req: Request) {
  try {
    await dbConnect()
    const { name, email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }
    if (typeof email !== "string" || typeof password !== "string") {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 })
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters" }, { status: 400 })
    }

    const exists = await User.findOne({ email })
    if (exists) {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 })
    }

    const passwordHash = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, passwordHash })

    const token = signToken({ userId: user._id.toString() })
    const res = NextResponse.json(
      { user: { id: user._id.toString(), name: user.name, email: user.email } },
      { status: 201 },
    )
    setAuthCookie(res, token)
    return res
  } catch (err: any) {
    // Handle Mongo duplicate key race conditions (E11000)
    if (err?.code === 11000) {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 })
    }
    console.error("[v0] Register error:", err?.message || err)
    return NextResponse.json({ error: "Registration failed" }, { status: 500 })
  }
}
