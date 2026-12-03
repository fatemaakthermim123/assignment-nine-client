"use client"

// বুকিং কার্ড: দাম + বুকিং ফর্ম।
// লগইন না থাকলে Sign In এ পাঠায়; অ্যাডমিন বা নিজের সার্ভিস হলে বার্তা দেখায়।

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { toast } from "@/components/ui/toast"

import { authClient } from "@/lib/auth-client"
import { createBooking } from "@/lib/actions/booking"
import type { PublicService } from "@/lib/api/service"

const EMPTY_FORM = { eventDate: "", eventLocation: "", message: "" }

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-lg bg-muted p-3 text-sm text-muted-foreground">
      {children}
    </p>
  )
}

export function ServiceBookingCard({ service }: { service: PublicService }) {
  const router = useRouter()
  const { data: session, isPending } = authClient.useSession()
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [submitting, setSubmitting] = useState(false)
  // আজকের তারিখ (এর আগের তারিখ বাছাই করা যাবে না)
  const [today] = useState(() => new Date().toISOString().split("T")[0])

  const user = session?.user
  const role = (user as { role?: string } | undefined)?.role
  const isOwner = Boolean(user?.email) && user?.email === service.vendorEmail

  function updateField(field: keyof typeof EMPTY_FORM, value: string) {
    setFormData((data) => ({ ...data, [field]: value }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // লগইন না থাকলে Sign In পেজে পাঠায়
    if (!user?.email) {
      router.push(`/sign-in?redirectTo=/browse-services/${service._id}`)
      return
    }

    setSubmitting(true)
    try {
      const result = await createBooking({
        serviceId: service._id,
        customerEmail: user.email,
        eventDate: formData.eventDate,
        eventLocation: formData.eventLocation,
        message: formData.message,
      })
      if (result.error) throw new Error(result.error)

      toast.add({
        type: "success",
        title: "Booking request sent",
        description: "The vendor will review your request.",
      })
      setFormData(EMPTY_FORM)
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not send request",
        description:
          error instanceof Error ? error.message : "Something went wrong.",
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="gap-0 py-0 lg:sticky lg:top-24">
      <div className="border-b border-border p-5">
        <p className="text-sm text-muted-foreground">Starting price</p>
        <p className="text-3xl font-bold text-primary">
          ৳{service.price.toLocaleString()}
        </p>
      </div>

      <div className="p-5">
        {isPending ? (
          <div className="h-48 animate-pulse rounded-lg bg-muted" />
        ) : role === "admin" ? (
          <Notice>Admins can&apos;t submit booking requests.</Notice>
        ) : isOwner ? (
          <Notice>This is your own service, so you can&apos;t book it.</Notice>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4">
            <h2 className="text-lg font-semibold">Request a booking</h2>

            <div className="grid gap-2">
              <label htmlFor="eventDate" className="text-sm font-medium">
                Event date
              </label>
              <input
                id="eventDate"
                type="date"
                min={today}
                value={formData.eventDate}
                onChange={(event) => updateField("eventDate", event.target.value)}
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                required
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="eventLocation" className="text-sm font-medium">
                Event location
              </label>
              <input
                id="eventLocation"
                type="text"
                placeholder="e.g. Dhaka, Banani"
                value={formData.eventLocation}
                onChange={(event) =>
                  updateField("eventLocation", event.target.value)
                }
                className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                required
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium">
                Additional message
              </label>
              <textarea
                id="message"
                placeholder="Tell the vendor about your event..."
                value={formData.message}
                onChange={(event) => updateField("message", event.target.value)}
                className="min-h-24 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? "Sending…" : "Request Booking"}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              The vendor will review and respond to your request.
            </p>
          </form>
        )}
      </div>
    </Card>
  )
}