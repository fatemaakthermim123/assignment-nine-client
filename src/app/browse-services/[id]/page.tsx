// Service Details: লগইন করা ব্যবহারকারীর জন্য। সার্ভার কম্পোনেন্ট:
// লগইন না থাকলে Sign In এ পাঠায়, URL থেকে id নিয়ে সার্ভার থেকে সার্ভিস আনে, না পেলে notFound দেখায়।

import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { ArrowLeft, MapPin, Tag, Wallet } from "lucide-react"


import { ServiceGallery } from "@/app/components/service-gallery"
import { ServiceBookingCard } from "@/app/components/service-booking-card"
import { getSession } from "@/lib/core/server"
import { getServiceById } from "@/lib/actions/service"

// লগইন কুকি পড়তে হয়, তাই পেজ প্রতি রিকোয়েস্টে সার্ভারে বানানো হবে
export const instant = false

export default async function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  // লগইন না থাকলে Sign In পেজে পাঠানো
  const userSession = await getSession()
  if (!userSession) {
    redirect(`/sign-in?redirectTo=/browse-services/${id}`)
  }

  const service = await getServiceById(id)

  if (!service) notFound()

  const vendorName = service.vendorName ?? "WedPlan vendor"

  return (
    
      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <Link
          href="/browse-services"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to services
        </Link>

        <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* বাঁ দিক: ছবি ও বিবরণ */}
          <div className="flex min-w-0 flex-col gap-8">
            <ServiceGallery
              images={service.images}
              name={service.serviceName}
            />

            <div>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                {service.category}
              </span>
              <h1 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
                {service.serviceName}
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="size-4" aria-hidden="true" />
                {service.location}
              </p>
            </div>

            {/* তথ্যের তিনটা ঘর */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-border bg-card p-4">
                <Tag className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-2 text-xs text-muted-foreground">Category</p>
                <p className="text-sm font-medium">{service.category}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4">
                <MapPin className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-2 text-xs text-muted-foreground">Location</p>
                <p className="text-sm font-medium">{service.location}</p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4">
                <Wallet className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-2 text-xs text-muted-foreground">Price</p>
                <p className="text-sm font-medium">
                  ৳{service.price.toLocaleString()}
                </p>
              </div>
            </div>

            <section>
              <h2 className="text-xl font-semibold">About this service</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </section>

            {/* ভেন্ডরের তথ্য */}
            <section className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
              {service.vendorImage ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={service.vendorImage}
                  alt={vendorName}
                  className="size-14 rounded-full border border-border object-cover"
                />
              ) : (
                <span className="flex size-14 items-center justify-center rounded-full bg-secondary text-lg font-semibold text-secondary-foreground">
                  {vendorName.charAt(0).toUpperCase()}
                </span>
              )}
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Offered by</p>
                <p className="truncate text-lg font-semibold">{vendorName}</p>
                <p className="truncate text-sm text-muted-foreground">
                  {service.vendorEmail}
                </p>
              </div>
            </section>
          </div>

          {/* ডান দিক: বুকিং কার্ড */}
          <aside>
            <ServiceBookingCard service={service} />
          </aside>
        </div>
      </main>
    
  )
}