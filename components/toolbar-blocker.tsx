"use client"

import { useEffect } from "react"

export function ToolbarBlocker() {
  useEffect(() => {
    const selectors = [
      "[data-nextjs-toolbar]",
      "#__next_toolbar",
      ".nextjs-toolbar",
      ".vercel-toolbar",
      ".vercel-toolbar-badge",
      "#vercel-toolbar",
      "#vercel-live-feedback",
      "#nextjs-portal",
      "nextjs-portal",
      "vercel-live-feedback",
      "vercel-live-feedback-badge",
      "vercel-toolbar",
    ]

    const removeAll = () => {
      try {
        selectors.forEach((sel) => {
          document.querySelectorAll(sel).forEach((el) => el.remove())
        })
      } catch {
        // swallow - purely best-effort cleanup
      }
    }

    // initial cleanup + observe for re-injection
    removeAll()
    const mo = new MutationObserver(() => removeAll())
    mo.observe(document.documentElement, { childList: true, subtree: true })
    return () => mo.disconnect()
  }, [])

  return null
}
