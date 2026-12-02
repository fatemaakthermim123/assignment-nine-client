"use client"

import { Fragment, useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

import { authClient } from "@/lib/auth-client"
import type { UserRow } from "@/lib/api/user"

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  })

export function UsersTable({ users }: { users: UserRow[] }) {
  const router = useRouter()
  const [busyId, setBusyId] = useState<string | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)

  async function handleBlock(user: UserRow) {
    setBusyId(user.id)
    const { error } = await authClient.admin.banUser({
      userId: user.id,
      banReason: "Blocked by admin",
    })
    setBusyId(null)

    if (error) {
      toast.add({
        type: "error",
        title: "Could not block user",
        description: error.message ?? "Something went wrong.",
      })
      return
    }
    toast.add({ type: "success", title: "User blocked" })
    router.refresh()
  }

  async function handleUnblock(user: UserRow) {
    setBusyId(user.id)
    const { error } = await authClient.admin.unbanUser({ userId: user.id })
    setBusyId(null)

    if (error) {
      toast.add({
        type: "error",
        title: "Could not unblock user",
        description: error.message ?? "Something went wrong.",
      })
      return
    }
    toast.add({ type: "success", title: "User unblocked" })
    router.refresh()
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted text-foreground">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <Fragment key={user.id}>
              <tr className="border-t border-border">
                <td className="px-4 py-3 font-medium">{user.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
                <td className="px-4 py-3 capitalize">{user.role}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      user.banned
                        ? "bg-destructive/10 text-destructive"
                        : "bg-primary/15 text-primary"
                    }`}
                  >
                    {user.banned ? "Blocked" : "Active"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setOpenId(openId === user.id ? null : user.id)
                      }
                    >
                      {openId === user.id ? "Hide" : "Details"}
                    </Button>

                    {/* অ্যাডমিন একাউন্ট ব্লক করা যাবে না */}
                    {user.role !== "admin" &&
                      (user.banned ? (
                        <Button
                          size="sm"
                          disabled={busyId === user.id}
                          onClick={() => handleUnblock(user)}
                        >
                          Unblock
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                          disabled={busyId === user.id}
                          onClick={() => handleBlock(user)}
                        >
                          Block
                        </Button>
                      ))}
                  </div>
                </td>
              </tr>

              {/* Details চাপলে এই সারি খোলে */}
              {openId === user.id && (
                <tr className="border-t border-border bg-muted/30">
                  <td colSpan={5} className="px-4 py-4">
                    <dl className="grid gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-muted-foreground">User ID</dt>
                        <dd className="break-all">{user.id}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Joined</dt>
                        <dd>{formatDate(user.createdAt)}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Role</dt>
                        <dd className="capitalize">{user.role}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Status</dt>
                        <dd>
                          {user.banned
                            ? `Blocked${user.banReason ? ` (${user.banReason})` : ""}`
                            : "Active"}
                        </dd>
                      </div>
                    </dl>
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}