"use client"

import type React from "react"
import useSWR from "swr"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2, Pencil, Plus } from "lucide-react"

const fetcher = (url: string) => fetch(url, { cache: "no-store" }).then((r) => r.json())

type Task = {
  _id: string
  title: string
  description?: string
  completed: boolean
}

export default function TaskList() {
  const { data, mutate, isLoading } = useSWR<{ tasks: Task[] }>("/api/tasks", fetcher)
  const [title, setTitle] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  async function addTask(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
    setTitle("")
    mutate()
  }

  async function toggle(id: string, completed: boolean) {
    await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    })
    mutate()
  }

  async function remove(id: string) {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" })
    mutate()
  }

  function startEdit(t: Task) {
    setEditingId(t._id)
    setEditingTitle(t.title)
  }

  async function saveEdit() {
    if (!editingId) return
    await fetch(`/api/tasks/${editingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editingTitle }),
    })
    setEditingId(null)
    setEditingTitle("")
    mutate()
  }

  const tasks = data?.tasks || []
  const pending = tasks.filter((t) => !t.completed)
  const completed = tasks.filter((t) => t.completed)

  return (
    <div className="flex-1 flex flex-col gap-4">
      <form onSubmit={addTask} className="flex items-center gap-2">
        <Input
          id="new-task-input"
          ref={inputRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 focus-visible:ring-2 focus-visible:ring-primary transition-all duration-200"
        />
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 ease-out shadow-sm hover:shadow-md active:scale-95">
          Add
        </Button>
      </form>

      <section className="flex-1 overflow-y-auto pb-24">
        <h2 className="font-semibold text-lg mb-2">Pending</h2>
        <div className="space-y-2">
          {isLoading && <p className="text-muted-foreground">Loading...</p>}
          {pending.map((t) => (
            <Card
              key={t._id}
              className="border border-border transition-colors duration-200 animate-fade-in hover:bg-secondary/60"
            >
              <CardContent className="p-3 flex items-center gap-3">
                <Checkbox checked={t.completed} onCheckedChange={(v) => toggle(t._id, !!v)} />
                {editingId === t._id ? (
                  <div className="flex items-center gap-2 flex-1">
                    <Input
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      className="focus-visible:ring-2 focus-visible:ring-primary transition-all duration-200"
                    />
                    <Button
                      size="sm"
                      onClick={saveEdit}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 active:scale-95"
                    >
                      Save
                    </Button>
                  </div>
                ) : (
                  <div className="flex-1">
                    <p className="font-medium leading-relaxed text-pretty">{t.title}</p>
                  </div>
                )}
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => startEdit(t)}
                  aria-label="Edit task"
                  className="transition-colors hover:text-primary"
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => remove(t._id)}
                  aria-label="Delete task"
                  className="transition-colors hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </CardContent>
            </Card>
          ))}
          {pending.length === 0 && !isLoading && <p className="text-muted-foreground">No pending tasks.</p>}
        </div>

        <h2 className="font-semibold text-lg mt-6 mb-2">Completed</h2>
        <div className="space-y-2">
          {completed.map((t) => (
            <Card
              key={t._id}
              className="border border-border bg-secondary transition-colors duration-200 animate-fade-in hover:bg-secondary/70"
            >
              <CardContent className="p-3 flex items-center gap-3">
                <Checkbox checked={t.completed} onCheckedChange={(v) => toggle(t._id, !!v)} />
                <div className="flex-1">
                  <p className="leading-relaxed line-through text-muted-foreground text-pretty">{t.title}</p>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => remove(t._id)}
                  aria-label="Delete task"
                  className="transition-colors hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </CardContent>
            </Card>
          ))}
          {completed.length === 0 && <p className="text-muted-foreground">No completed tasks yet.</p>}
        </div>
      </section>

      <Button
        type="button"
        aria-label="Add task"
        onClick={() => inputRef.current?.focus()}
        className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-accent text-accent-foreground shadow-lg ring-1 ring-accent/30 transition-transform duration-200 ease-out hover:scale-105 active:scale-95"
        size="icon"
      >
        <Plus className="h-5 w-5" />
      </Button>
    </div>
  )
}
