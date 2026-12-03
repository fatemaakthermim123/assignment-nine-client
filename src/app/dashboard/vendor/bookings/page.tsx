import { Card, CardContent } from "@/components/ui/card"
import { BookingRequestsTable } from "@/app/components/booking-requests-table"

import { getSession } from "@/lib/core/server"
import { getBookings, type Booking } from "@/lib/api/booking"

// লগইন কুকি পড়তে হয়, তাই পেজটা প্রতি রিকোয়েস্টে সার্ভারে বানানো হবে
export const instant = false

export default async function VendorBookingRequestsPage() {
  const userSession = await getSession()
  const email = userSession?.user.email ?? ""

  // সার্ভার টোকেন থেকে ভেন্ডর চিনে শুধু তার সার্ভিসের রিকোয়েস্ট পাঠায়
  let bookings: Booking[] = []
  let failed = false
  try {
    bookings = await getBookings()
  } catch (error) {
    console.error("Failed to load bookings:", error)
    failed = true
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Booking Requests</h1>
        <p className="text-muted-foreground">
          Review booking requests for your services and accept or reject them.
        </p>
      </div>

      {failed ? (
        <Card>
          <CardContent className="py-10 text-center text-destructive">
            Could not load booking requests. Please try again.
          </CardContent>
        </Card>
      ) : bookings.length > 0 ? (
        <Card className="overflow-hidden py-0">
          <BookingRequestsTable bookings={bookings} vendorEmail={email} />
        </Card>
      ) : (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No booking requests yet.
          </CardContent>
        </Card>
      )}
    </div>
  )
}