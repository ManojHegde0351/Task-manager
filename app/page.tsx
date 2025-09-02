import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto max-w-sm h-[812px] px-5 py-6 flex flex-col justify-between animate-fade-in">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-primary animate-scale-in" aria-hidden="true" />
            <span className="font-sans font-semibold text-lg text-balance">Task Manager</span>
          </div>
          <Link className="text-primary font-medium transition-colors hover:opacity-80" href="/auth">
            Sign in
          </Link>
        </header>

        <div className="flex flex-col items-start gap-4 animate-slide-up">
          <h1 className="text-3xl font-bold leading-tight text-balance text-primary">
            Organize your day. Stay on track.
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Add tasks, toggle status, and manage your work—fast and simple on mobile.
          </p>
          <Link
            href="/auth"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-3 text-primary-foreground font-medium w-full transition-all duration-200 ease-out shadow-sm hover:shadow-md active:scale-95"
          >
            Get started
          </Link>
        </div>

        <footer className="text-xs text-muted-foreground leading-5">
          Primary: Indigo • Neutrals: White/Slate • Accent: Emerald
        </footer>
      </section>
    </main>
  )
}
