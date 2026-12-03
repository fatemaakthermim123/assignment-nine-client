import Link from "next/link"
import { Compass } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-border bg-gradient-to-b from-primary/10 via-card to-card p-10 text-center shadow-sm">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Compass className="size-8" aria-hidden="true" />
        </span>

        <p className="mt-6 font-heading text-7xl font-bold text-primary">404</p>
        <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
        <p className="mt-3 text-muted-foreground">
          Sorry, we couldn&apos;t find the page you are looking for. It may have
          been moved, removed, or the link might be incorrect.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button nativeButton={false} render={<Link href="/" />}>
            Go to Home
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/browse-services" />}
          >
            Browse Services
          </Button>
        </div>
      </div>
    </main>
  )
}