import jwt from "jsonwebtoken"
import { cookies } from "next/headers"
import type { NextResponse } from "next/server" // add type for response cookie setting

function getJwtSecret() {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw new Error(
      "Missing JWT_SECRET. Add it in .env.local (development) or Project Settings > Environment Variables.",
    )
  }
  return secret
}

export function signToken(payload: object) {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: "7d" })
}

export function verifyToken<T = any>(token: string): T | null {
  try {
    return jwt.verify(token, getJwtSecret()) as T
  } catch {
    return null
  }
}

export function setAuthCookie(res: NextResponse, token: string) {
  res.cookies.set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
  })
}

export function clearAuthCookie(res: NextResponse) {
  res.cookies.set("token", "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  })
}

export async function getUserFromCookie(): Promise<{ userId: string } | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get("token")?.value
  if (!token) return null
  return verifyToken<{ userId: string }>(token)
}