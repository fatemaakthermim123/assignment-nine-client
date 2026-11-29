// Browse Services: পাবলিক পেজ, লগইন ছাড়াই দেখা যায়।
// সার্ভার কম্পোনেন্ট: URL এর search params (search, category, location, sort)
// দিয়ে সার্ভার থেকে ফিল্টার করা সার্ভিস আনে।

import Link from "next/link"

import { Button } from "@/components/ui/button"
import { ServiceCard } from "@/app/components/service-card"
import { getPublicServices, type PublicService } from "@/lib/api/service"

import { ServiceSearchBar } from "@/app/components/service-search-bar"
import { ServiceFiltersPanel } from "@/app/components/service-filters-panel"

export default async function BrowseServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const search = await searchParams
  const urlSearch = new URLSearchParams(search as Record<string, string>)
  const query = urlSearch.toString()

  let services: PublicService[] = []
  let failed = false
  try {
    services = await getPublicServices(query)
  } catch {
    failed = true
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="font-heading text-3xl font-bold">Browse Wedding Services</h1>
        <p className="mt-1 text-muted-foreground">
          Find trusted vendors for every part of your wedding.
        </p>
      </div>

      {/* সার্চ */}
      <ServiceSearchBar />

      {/* ফিল্টার + সার্ভিসের তালিকা */}
      <div className="mt-6 flex flex-col gap-6 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
        <aside>
          <ServiceFiltersPanel />
        </aside>

        <section>
          {failed ? (
            <div className="rounded-xl border border-border bg-card p-10 text-center">
              <p className="text-destructive">
                Could not load services. Please try again.
              </p>
            </div>
          ) : (
            <>
              <h2 className="text-lg font-semibold">
                Found {services.length} {services.length === 1 ? "service" : "services"}
              </h2>

              {services.length === 0 ? (
                <div className="mt-4 flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-10 text-center">
                  <p className="text-muted-foreground">
                    No services match your search.
                  </p>
                  <Button
                    variant="outline"
                    nativeButton={false}
                    render={<Link href="/browse-services" />}
                  >
                    Clear filters
                  </Button>
                </div>
              ) : (
                <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {services.map((service) => (
                    <ServiceCard key={service._id} service={service} />
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  )
}