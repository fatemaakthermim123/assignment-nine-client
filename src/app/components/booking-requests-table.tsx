"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

import { updateBookingStatus } from "@/lib/actions/booking"
import type { Booking, BookingStatus } from "@/lib/api/booking"

const STATUS_STYLES: Record<BookingStatus, string> = {
  pending: "bg-accent/30 text-foreground",
  accepted: "bg-primary/15 text-primary",
  rejected: "bg-destructive/10 text-destructive",
  cancelled: "bg-muted text-muted-foreground",
}

export function BookingRequestsTable({
  bookings,
  vendorEmail,
}: {
  bookings: Booking[]
  vendorEmail: string
}) {
  const router = useRouter()
  const [busyId, setBusyId] = useState<string | null>(null)

  async function handleStatus(id: string, status: "accepted" | "rejected") {
    setBusyId(id)
    try {
      const result = await updateBookingStatus(id, status, vendorEmail)
      if (result.error) throw new Error(result.error)

      toast.add({
        type: "success",
        title: status === "accepted" ? "Booking accepted" : "Booking rejected",
      })
      router.refresh()
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not update booking",
        description:
          error instanceof Error ? error.message : "Something went wrong.",
      })
      // ইতিমধ্যে প্রসেস হয়ে থাকলে তালিকা নতুন করে আনা
      router.refresh()
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted text-foreground">
          <tr>
            <th className="px-4 py-3">Customer</th>
            <th className="px-4 py-3">Service</th>
            <th className="px-4 py-3">Event date</th>
            <th className="px-4 py-3">Event location</th>
            <th className="px-4 py-3">Message</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id} className="border-t border-border">
              <td className="px-4 py-3">
                <p className="font-medium">{booking.customerName}</p>
                <p className="text-xs text-muted-foreground">
                  {booking.customerEmail}
                </p>
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  {booking.serviceImage && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={booking.serviceImage}
                      alt={booking.serviceName}
                      className="size-10 shrink-0 rounded-md border border-border object-cover"
                    />
                  )}
                  <span className="font-medium">{booking.serviceName}</span>
                </div>
              </td>
              <td className="whitespace-nowrap px-4 py-3">{booking.eventDate}</td>
              <td className="px-4 py-3">{booking.eventLocation}</td>
              <td className="max-w-[240px] px-4 py-3 text-muted-foreground">
                {booking.message || "—"}
              </td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[booking.status]}`}
                >
                  {booking.status}
                </span>
              </td>
              <td className="px-4 py-3">
                {/* শুধু pending রিকোয়েস্টে বাটন দেখায় */}
                {booking.status === "pending" ? (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      disabled={busyId === booking._id}
                      onClick={() => handleStatus(booking._id, "accepted")}
                    >
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      disabled={busyId === booking._id}
                      onClick={() => handleStatus(booking._id, "rejected")}
                    >
                      Reject
                    </Button>
                  </div>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}