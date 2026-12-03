import { Suspense } from "react"

import { Banner } from "@/app/components/banner"
import { FeaturedServices } from "@/app/components/featured-services"
import { ServiceCategories } from "@/app/components/service-categories"
import { WhyChooseWedPlan } from "@/app/components/why-choose-wedplan"
import { HowItWorks } from "@/app/components/how-it-works"

// সার্ভিস আসার আগে এই ফাঁকা কার্ডগুলো দেখায়
function FeaturedServicesFallback() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
      <div className="h-10 w-72 animate-pulse rounded-lg bg-muted" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-96 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <main>
      <Banner />

      <Suspense fallback={<FeaturedServicesFallback />}>
        <FeaturedServices />
      </Suspense>

      <ServiceCategories />
      <WhyChooseWedPlan />
      <HowItWorks />
    </main>
  )
}
