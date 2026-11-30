"use client"

// My Bookings: লগইন করা কাস্টমারের জমা দেওয়া সব বুকিং রিকোয়েস্ট।

import { useEffect, useState } from "react"
import Link from "next/link"
import { CalendarDays, Clock, ImageIcon, MapPin } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { toast } from "@/components/ui/toast"

import { authClient } from "@/lib/auth-client"
import {
  getBookings,
  type Booking,
  type BookingStatus,
} from "@/lib/api/booking"

const STATUS_STYLES: Record<BookingStatus, string> = {
  pending: "border-accent/40 bg-accent/20 text-foreground",
  accepted: "border-primary/30 bg-primary/10 text-primary",
  rejected: "border-destructive/30 bg-destructive/10 text-destructive",
  cancelled: "border-border bg-muted text-muted-foreground",
}

function formatEventDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

function formatRequestDate(value: string) {
  return new Date(value).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export default function MyBookingsPage() {
  const { data: session, isPending } = authClient.useSession()
  const email = session?.user?.email

  // null মানে ডাটা এখনও আসেনি (লোডিং)
  const [bookings, setBookings] = useState<Booking[] | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const list = bookings ?? []
  const loading = bookings === null && (isPending || Boolean(email))

  useEffect(() => {
    if (!email) return

    let ignore = false
    getBookings(`customerEmail=${encodeURIComponent(email)}`)
      .then((data) => {
        if (!ignore) setBookings(data)
      })
      .catch((error) => {
        if (ignore) return
        toast.add({
          type: "error",
          title: "Could not load bookings",
          description:
            error instanceof Error ? error.message : "Something went wrong.",
        })
        setBookings((current) => current ?? [])
      })

    return () => {
      ignore = true
    }
  }, [email])

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">My Bookings</h1>
        <p className="text-muted-foreground">
          Track the booking requests you have sent to vendors.
        </p>
      </div>

      {loading && (
        <div className="grid gap-4">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-44 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      )}

      {!loading && list.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
            <p className="text-muted-foreground">
              You haven&apos;t sent any booking requests yet.
            </p>
            <Button
              nativeButton={false}
              render={<Link href="/browse-services" />}
            >
              Browse services
            </Button>
          </CardContent>
        </Card>
      )}

      {!loading &&
        list.map((booking) => {
          const expanded = expandedId === booking._id
          const vendorLabel = booking.vendorName ?? booking.vendorEmail

          return (
            <Card
              key={booking._id}
              className="gap-0 overflow-hidden rounded-2xl py-0 transition-shadow hover:shadow-md"
            >
              <div className="flex flex-col sm:flex-row">
                {/* ছবি + স্ট্যাটাস ব্যাজ */}
                <div className="relative h-44 w-full shrink-0 sm:h-auto sm:w-56">
                  {booking.serviceImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={booking.serviceImage}
                      alt={booking.serviceName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                      <ImageIcon className="size-8" aria-hidden="true" />
                    </div>
                  )}
                 
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex flex-col gap-2 p-4 pb-3">
                                       {/* স্ট্যাটাস ব্যাজ + নাম + বাটন */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span
                          className={`mb-1.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${STATUS_STYLES[booking.status]}`}
                        >
                          <span
                            className="size-1.5 rounded-full bg-current"
                            aria-hidden="true"
                          />
                          {booking.status}
                        </span>
                        <h2 className="line-clamp-1 text-xl font-semibold">
                          {booking.serviceName}
                        </h2>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="shrink-0"
                        onClick={() =>
                          setExpandedId(expanded ? null : booking._id)
                        }
                      >
                        {expanded ? "Hide details" : "View details"}
                      </Button>
                    </div>

                    {/* লোকেশন নামের নিচে */}
                    <p className="flex items-center gap-1.5 text-sm font-medium text-primary">
                      <MapPin className="size-4 shrink-0" aria-hidden="true" />
                      <span className="truncate">{booking.eventLocation}</span>
                    </p>

                    {/* ভেন্ডর */}
                    <div className="flex items-center gap-2">
                      <span className="flex size-6 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
                        {vendorLabel.charAt(0).toUpperCase()}
                      </span>
                      <span className="truncate text-sm text-muted-foreground">
                        {vendorLabel}
                      </span>
                    </div>
                  </div>

                  {/* নিচের ধূসর স্ট্রিপ: ইভেন্ট ডেট ও রিকোয়েস্টের তারিখ */}
                  <div className="mt-auto grid grid-cols-2 gap-3 border-t border-border bg-muted/40 px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <CalendarDays className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          Event date
                        </p>
                        <p className="truncate text-sm font-medium">
                          {formatEventDate(booking.eventDate)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Clock className="size-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">
                          Requested on
                        </p>
                        <p className="truncate text-sm font-medium">
                          {formatRequestDate(booking.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {expanded && (
                <div className="grid gap-4 border-t border-border p-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Vendor</p>
                    <p className="font-medium">{vendorLabel}</p>
                    <p className="text-muted-foreground">{booking.vendorEmail}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Event date</p>
                    <p className="font-medium">
                      {formatEventDate(booking.eventDate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Event location
                    </p>
                    <p className="font-medium">{booking.eventLocation}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Status</p>
                    <p className="font-medium capitalize">{booking.status}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-xs text-muted-foreground">
                      Your message
                    </p>
                    <p className="whitespace-pre-line">
                      {booking.message || "No message added."}
                    </p>
                  </div>
                </div>
              )}
            </Card>
          )
        })}
    </div>
  )
}