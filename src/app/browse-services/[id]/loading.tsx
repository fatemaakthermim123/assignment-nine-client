// ডাটা আসার সময় এটা দেখায় (Next.js নিজে থেকেই ব্যবহার করে)
export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="h-5 w-32 animate-pulse rounded bg-muted" />
      <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex flex-col gap-6">
          <div className="h-72 animate-pulse rounded-2xl bg-muted sm:h-[420px]" />
          <div className="h-10 w-2/3 animate-pulse rounded bg-muted" />
          <div className="h-32 animate-pulse rounded bg-muted" />
        </div>
        <div className="h-96 animate-pulse rounded-2xl bg-muted" />
      </div>
    </main>
  )
}