import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ToolbarBlocker } from "@/components/toolbar-blocker"
import { Suspense } from "react"

export const metadata: Metadata = {
  title: "Task-manager",
  description: "Created with Manoj Hegde",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          <ToolbarBlocker />
          {children}
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
