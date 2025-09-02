"use client"

import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export default function Notifications() {
  const [supported, setSupported] = useState(false)
  const [permission, setPermission] = useState<NotificationPermission>("default")

  useEffect(() => {
    const isSupported = "Notification" in window && "serviceWorker" in navigator
    setSupported(isSupported)
    if (isSupported) {
      setPermission(Notification.permission)
      navigator.serviceWorker.register("/sw.js").catch(() => {})
    }
  }, [])

  async function enable() {
    if (!supported) return
    const result = await Notification.requestPermission()
    setPermission(result)
    if (result === "granted") {
      const reg = await navigator.serviceWorker.getRegistration()
      reg?.showNotification("Notifications enabled", {
        body: "We’ll send quick reminders for your tasks.",
        icon: "/notification-bell.png",
      })
    }
  }

  async function remindIn10s() {
    const reg = await navigator.serviceWorker.getRegistration()
    if (!reg) return
    setTimeout(() => {
      reg.showNotification("Task reminder", {
        body: "Don’t forget to finish your pending tasks!",
        icon: "/reminder-icon.png",
      })
    }, 10000)
  }

  if (!supported) return null

  return (
    <div className="flex items-center gap-2">
      <Button size="icon" variant="outline" onClick={enable} aria-label="Enable notifications" title={permission}>
        <Bell className="h-5 w-5" />
      </Button>
      <Button variant="outline" onClick={remindIn10s} className="text-xs bg-transparent">
        Remind 10s
      </Button>
    </div>
  )
}
