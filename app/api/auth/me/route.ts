import { NextResponse } from "next/server"
import { getUserFromCookie } from "@/lib/jwt"
import { dbConnect } from "@/lib/db"
import { User } from "@/models/User"

export async function GET() {
  try {
    // getUserFromCookie is async — await its result so `token` is the resolved value
    const token = await getUserFromCookie()
    if (!token) return NextResponse.json({ user: null }, { status: 401 })

    await dbConnect()
    const user = await User.findById(token.userId).select("_id name email")
    if (!user) return NextResponse.json({ user: null }, { status: 401 })

    return NextResponse.json({
      user: { id: user._1.toString(), name: user.name, email: user.email },
    })
  } catch (err) {
    // Log the error server-side (use console.error or a logger) for debugging
    console.error("GET /api/auth/me error:", err)
    return NextResponse.json({ user: null }, { status: 500 })
  }
}
