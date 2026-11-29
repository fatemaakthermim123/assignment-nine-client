"use client"

// ফিল্টার: ক্যাটাগরি, লোকেশন, দাম অনুযায়ী সাজানো।
// প্রতিটা পরিবর্তনে URL বদলায়, আর পেজ নতুন ডাটা আনে।

import { useRouter, useSearchParams } from "next/navigation"

import { Button } from "@/components/ui/button"
import { SERVICE_CATEGORIES } from "@/lib/api/service"

export function ServiceFiltersPanel() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const category = searchParams.get("category") ?? ""
  const location = searchParams.get("location") ?? ""
  const sort = searchParams.get("sort") ?? ""
  const hasFilters = Boolean(
    searchParams.get("search") || category || location || sort,
  )

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    router.push(`/browse-services?${params.toString()}`)
  }

  function handleLocationSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    setParam("location", String(formData.get("location") ?? "").trim())
  }

  return (
    <section className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/browse-services")}
          >
            Clear all
          </Button>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-6">
        {/* ক্যাটাগরি (একটা বাছাই করা যায়) */}
        <fieldset className="grid gap-2">
          <legend className="mb-1 text-sm font-medium">Category</legend>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
            <input
              type="radio"
              name="category"
              className="accent-primary"
              checked={category === ""}
              onChange={() => setParam("category", "")}
            />
            All categories
          </label>
          {SERVICE_CATEGORIES.map((item) => (
            <label
              key={item}
              className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground"
            >
              <input
                type="radio"
                name="category"
                className="accent-primary"
                checked={category === item}
                onChange={() => setParam("category", item)}
              />
              {item}
            </label>
          ))}
        </fieldset>

        {/* লোকেশন */}
        <form onSubmit={handleLocationSubmit} className="grid gap-2">
          <label htmlFor="location" className="text-sm font-medium">
            Location
          </label>
          <input
            key={location}
            id="location"
            name="location"
            placeholder="e.g. Dhaka"
            defaultValue={location}
            className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <Button type="submit" variant="outline" size="sm">
            Apply location
          </Button>
        </form>

        {/* দাম অনুযায়ী সাজানো */}
        <div className="grid gap-2">
          <label htmlFor="sort" className="text-sm font-medium">
            Sort by price
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => setParam("sort", event.target.value)}
            className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Newest first</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>
    </section>
  )
}