import { NextResponse } from "next/server"
import { dbConnect } from "@/lib/db"
import { User } from "@/models/User"
import bcrypt from "bcryptjs"
import { signToken, setAuthCookie } from "@/lib/jwt"

export async function POST(req: Request) {
  try {
    await dbConnect()
    const { email, password } = await req.json()
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }
    const user = await User.findOne({ email })
    if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })

    const ok = await bcrypt.compare(password, user.passwordHash)
    if (!ok) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })

    const token = signToken({ userId: user._id.toString() })
    const res = NextResponse.json({
      user: { id: user._id.toString(), name: user.name, email: user.email },
    })
    setAuthCookie(res, token)
    return res
  } catch (err: any) {
    console.error("[v0] Login error:", err?.message || err)
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
