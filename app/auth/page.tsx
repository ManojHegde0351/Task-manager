"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin")
  return (
    <main className="min-h-screen bg-secondary text-foreground">
      <section className="mx-auto max-w-sm h-[812px] px-5 py-6 flex flex-col animate-fade-in">
        <header className="mb-6">
          <h1 className="font-bold text-2xl text-primary">Welcome</h1>
          <p className="text-muted-foreground leading-relaxed">Sign in to continue or create an account.</p>
        </header>

        <div className="flex gap-2 mb-4">
          <Button
            variant={mode === "signin" ? "default" : "outline"}
            className="flex-1 transition-all duration-200 ease-out active:scale-95"
            onClick={() => setMode("signin")}
          >
            Sign in
          </Button>
          <Button
            variant={mode === "signup" ? "default" : "outline"}
            className="flex-1 transition-all duration-200 ease-out active:scale-95"
            onClick={() => setMode("signup")}
          >
            Sign up
          </Button>
        </div>

        <Card className="shadow-sm rounded-xl border border-border animate-slide-up">
          <CardHeader>
            <CardTitle className="text-lg">{mode === "signin" ? "Sign in" : "Create account"}</CardTitle>
          </CardHeader>
          <CardContent>
            <AuthForm mode={mode} />
          </CardContent>
        </Card>
      </section>
    </main>
  )
}

function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/auth/${mode === "signin" ? "login" : "register"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mode === "signin" ? { email, password } : { name, email, password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Request failed")
      router.replace("/tasks")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      {mode === "signup" && (
        <div className="grid gap-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="focus-visible:ring-2 focus-visible:ring-primary transition-all duration-200"
          />
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="focus-visible:ring-2 focus-visible:ring-primary transition-all duration-200"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="focus-visible:ring-2 focus-visible:ring-primary transition-all duration-200"
        />
      </div>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <Button
        disabled={loading}
        className="mt-2 bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 ease-out shadow-sm hover:shadow-md active:scale-95"
      >
        {loading ? "Please wait..." : mode === "signin" ? "Sign in" : "Create account"}
      </Button>
    </form>
  )
}
