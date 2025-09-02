import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import TaskList from "@/components/task-list"
import Notifications from "@/components/notifications"

export default async function TasksPage() {
  const cookieStore = await cookies()
  const hasToken = !!cookieStore.get("token")?.value
  if (!hasToken) redirect("/auth")

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-sm h-[812px] px-5 py-6 flex flex-col animate-fade-in">
        <header className="flex items-center justify-between mb-4 animate-slide-up">
          <div>
            <h1 className="font-bold text-2xl leading-tight text-primary">My Tasks</h1>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Tap to complete. Edit or delete with actions.
            </p>
          </div>
          <Notifications />
        </header>
        <TaskList />
      </section>
    </main>
  )
}
