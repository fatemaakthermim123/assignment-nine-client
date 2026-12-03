"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { toast } from "@/components/ui/toast"
import { DeleteServiceDialog } from "@/app/components/delete-dialog"

import {
  deleteServiceAsAdmin,
  updateServiceStatus,
} from "@/lib/actions/service"
import type { Service } from "@/lib/api/service"

type AdminService = Service & { vendorEmail: string; createdAt: string }

const STATUS_STYLES: Record<Service["status"], string> = {
  pending: "bg-accent/30 text-foreground",
  approved: "bg-primary/15 text-primary",
  rejected: "bg-destructive/10 text-destructive",
}

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  })

export function AdminServicesTable({ services }: { services: Service[] }) {
  const router = useRouter()
  const list = services as AdminService[]

  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("")
  const [busyId, setBusyId] = useState<string | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AdminService | null>(null)

  const text = search.trim().toLowerCase()
  const filtered = list.filter((service) => {
    if (status && service.status !== status) return false
    if (!text) return true
    return (
      service.serviceName.toLowerCase().includes(text) ||
      service.vendorEmail.toLowerCase().includes(text) ||
      service.category.toLowerCase().includes(text) ||
      service.location.toLowerCase().includes(text)
    )
  })

  const pendingCount = list.filter((s) => s.status === "pending").length

  async function handleStatus(
    service: AdminService,
    nextStatus: "approved" | "rejected"
  ) {
    setBusyId(service._id)
    try {
      const result = await updateServiceStatus(service._id, nextStatus)
      if (result.error) throw new Error(result.error)

      toast.add({
        type: "success",
        title: nextStatus === "approved" ? "Service approved" : "Service rejected",
      })
      router.refresh()
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not update service",
        description:
          error instanceof Error ? error.message : "Something went wrong.",
      })
    } finally {
      setBusyId(null)
    }
  }

  async function handleDelete(service: AdminService) {
    setBusyId(service._id)
    try {
      const result = await deleteServiceAsAdmin(service._id)
      if (result.error) throw new Error(result.error)

      toast.add({ type: "success", title: "Service deleted" })
      setDeleteTarget(null)
      router.refresh()
    } catch (error) {
      toast.add({
        type: "error",
        title: "Delete failed",
        description:
          error instanceof Error ? error.message : "Something went wrong.",
      })
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {/* সার্চ ও ফিল্টার */}
      <div className="flex flex-wrap items-center gap-3">
        <InputGroup className="max-w-xs bg-card">
          <InputGroupInput
            type="text"
            placeholder="Search by service, vendor, category or location"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </InputGroup>

        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="h-9 rounded-lg border border-input bg-card px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>

        <p className="text-sm text-muted-foreground">
          Showing {filtered.length} of {list.length} services
          {pendingCount > 0 && ` · ${pendingCount} waiting for review`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            {list.length === 0
              ? "No services have been submitted yet."
              : "No services match your search."}
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden py-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted text-foreground">
                <tr>
                  <th className="px-4 py-3">Service</th>
                  <th className="px-4 py-3">Vendor</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Submitted</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((service) => {
                  const busy = busyId === service._id

                  return (
                    <tr key={service._id} className="border-t border-border">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {service.images?.[0] && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={service.images[0]}
                              alt={service.serviceName}
                              className="size-12 shrink-0 rounded-md border border-border object-cover"
                            />
                          )}
                          <div className="min-w-0">
                            <p className="font-medium">{service.serviceName}</p>
                            <p className="text-xs text-muted-foreground">
                              {service.category}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {service.vendorEmail}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        ৳{service.price.toLocaleString()}
                      </td>
                      <td className="px-4 py-3">{service.location}</td>
                      <td className="whitespace-nowrap px-4 py-3">
                        {formatDate(service.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[service.status]}`}
                        >
                          {service.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {service.status !== "approved" && (
                            <Button
                              size="sm"
                              disabled={busy}
                              onClick={() => handleStatus(service, "approved")}
                            >
                              Approve
                            </Button>
                          )}
                          {service.status !== "rejected" && (
                            <Button
                              size="sm"
                              variant="outline"
                              disabled={busy}
                              onClick={() => handleStatus(service, "rejected")}
                            >
                              Reject
                            </Button>
                          )}
                          <Button
                            size="icon"
                            variant="outline"
                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                            aria-label="Delete service"
                            title="Delete"
                            disabled={busy}
                            onClick={() => setDeleteTarget(service)}
                          >
                            <Trash2 />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <DeleteServiceDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        serviceName={deleteTarget?.serviceName ?? ""}
        loading={busyId !== null && busyId === deleteTarget?._id}
        onConfirm={() => {
          if (deleteTarget) handleDelete(deleteTarget)
        }}
      />
    </div>
  )
}