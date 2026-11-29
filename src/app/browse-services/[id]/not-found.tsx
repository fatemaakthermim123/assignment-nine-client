// ভুল id দিলে বা সার্ভিস approved না থাকলে এই বার্তা দেখায়
import Link from "next/link"

export default function ServiceNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="font-heading text-3xl font-bold">Service not found</h1>
      <p className="text-muted-foreground">
        This service doesn&apos;t exist or is no longer available.
      </p>
      <Link
        href="/browse-services"
        className="inline-flex h-9 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Browse services
      </Link>
    </main>
  )
}