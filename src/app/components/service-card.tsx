"use client"

import { useRouter } from "next/navigation"
import { MapPin } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

import { authClient } from "@/lib/auth-client"
import type { PublicService } from "@/lib/api/service"

export function ServiceCard({ service }: { service: PublicService }) {
  const router = useRouter()
  const { data: session } = authClient.useSession()

  const vendorName = service.vendorName ?? "WedPlan vendor"

  // লগইন না থাকলে Sign In পেজে পাঠায়
  function handleViewDetails() {
    if (!session?.user) {
      router.push("/sign-in")
      return
    }
    router.push(`/browse-services/${service._id}`)
  }

  return (
    <Card className="gap-0 overflow-hidden py-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={service.images?.[0]}
        alt={service.serviceName}
        className="h-48 w-full object-cover"
      />

      <div className="flex flex-1 flex-col gap-3 p-4">
        <span className="w-fit rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
          {service.category}
        </span>

        <div>
          <h3 className="line-clamp-1 text-lg font-semibold">
            {service.serviceName}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            {service.location}
          </p>
        </div>

        {/* ভেন্ডরের তথ্য */}
        <div className="flex items-center gap-2">
          <Avatar className="size-6">
            {service.vendorImage && (
              <AvatarImage src={service.vendorImage} alt={vendorName} />
            )}
            <AvatarFallback className="text-xs">
              {vendorName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <span className="truncate text-sm text-muted-foreground">
            {vendorName}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <p className="text-lg font-semibold text-primary">
            ৳{service.price.toLocaleString()}
          </p>
          <Button size="sm" onClick={handleViewDetails}>
            View Details
          </Button>
        </div>
      </div>
    </Card>
  )
}