"use client"

// নাম দিয়ে সার্চ: সাবমিট করলে URL এ ?search=... বসে, আগের ফিল্টারগুলো থাকে।

import { useRouter, useSearchParams } from "next/navigation"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ServiceSearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const value = String(formData.get("searchField") ?? "").trim()

    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set("search", value)
    } else {
      params.delete("search")
    }
    router.push(`/browse-services?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          key={searchParams.get("search") ?? ""}
          name="searchField"
          aria-label="Search services"
          placeholder="Search services by name..."
          defaultValue={searchParams.get("search") ?? ""}
          className="h-10 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
      <Button type="submit" className="sm:h-10">
        Search Services
      </Button>
    </form>
  )
}