import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { BookingRequestsTable } from "@/app/components/booking-requests-table"

import { getSession } from "@/lib/core/server"
import { getServices } from "@/lib/api/service"
import { getBookings, type Booking } from "@/lib/api/booking"

// লগইন কুকি পড়তে হয়, তাই পেজটা প্রতি রিকোয়েস্টে সার্ভারে বানানো হবে
export const instant = false

export default async function ServiceBookingsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const userSession = await getSession()
  const email = userSession?.user.email
  if (!email) notFound()

  // ভেন্ডরের নিজের সার্ভিসের ভিতর থেকে খোঁজা হচ্ছে, তাই অন্যের সার্ভিস খোলা যাবে না
  const services = await getServices(email)
  const service = services.find((s) => s._id === id)
  if (!service) notFound()

  // সার্ভারের সমস্যা হলে 500 না দেখিয়ে ফাঁকা তালিকা দেখানো
  let bookings: Booking[] = []
  try {
    bookings = await getBookings(`serviceId=${id}`)
  } catch (error) {
    console.error("Failed to load bookings:", error)
  }

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/dashboard/vendor/services"
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to My Services
      </Link>

      <div>
        <h1 className="text-2xl font-semibold">Booking Requests</h1>
        <p className="text-muted-foreground">
          Review requests for {service.serviceName} and accept or reject them.
        </p>
      </div>

      {bookings.length > 0 ? (
        <Card className="overflow-hidden py-0">
          <BookingRequestsTable bookings={bookings} vendorEmail={email} />
        </Card>
      ) : (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No booking requests yet for this service.
          </CardContent>
        </Card>
      )}
    </div>
  )
}