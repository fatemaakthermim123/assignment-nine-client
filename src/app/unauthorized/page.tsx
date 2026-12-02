import Link from "next/link"
import { ShieldAlert } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-10 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="size-8" aria-hidden="true" />
        </span>

        <h1 className="mt-6 text-2xl font-semibold">Access denied</h1>
        <p className="mt-3 text-muted-foreground">
          You do not have permission to view this page. If you think this is a
          mistake, try signing in with a different account.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button nativeButton={false} render={<Link href="/" />}>
            Go to Home
          </Button>
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link href="/sign-in" />}
          >
            Sign in with another account
          </Button>
        </div>
      </div>
    </main>
  )
}