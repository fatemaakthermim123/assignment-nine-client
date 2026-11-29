// পেজ লোড হওয়ার সময় এটা দেখায় (Next.js নিজে থেকেই ব্যবহার করে)
export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <div className="h-9 w-72 animate-pulse rounded bg-muted" />
      <div className="mt-6 h-16 animate-pulse rounded-xl bg-muted" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-80 animate-pulse rounded-xl bg-muted" />
        ))}
      </div>
    </main>
  )
}