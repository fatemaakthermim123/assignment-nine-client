"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"

export function UsersFilter({
  defaultSearch,
  defaultRole,
}: {
  defaultSearch: string
  defaultRole: string
}) {
  const router = useRouter()
  const [search, setSearch] = useState(defaultSearch)
  const [role, setRole] = useState(defaultRole)

  // সার্চ আর রোল ঠিকানার ভিতরে (?search=...&role=...) রাখা হয়, পেজ সেখান থেকে পড়ে
  function applyFilter(nextSearch: string, nextRole: string) {
    const params = new URLSearchParams()
    if (nextSearch.trim()) params.set("search", nextSearch.trim())
    if (nextRole) params.set("role", nextRole)
    router.push(`/dashboard/admin/users?${params.toString()}`)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    applyFilter(search, role)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-3">
      <InputGroup className="max-w-xs bg-card">
        <InputGroupInput
          type="text"
          placeholder="Search by name or email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </InputGroup>

      <select
        value={role}
        onChange={(event) => {
          setRole(event.target.value)
          applyFilter(search, event.target.value)
        }}
        className="h-9 rounded-lg border border-input bg-card px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <option value="">All roles</option>
        <option value="customer">Customer</option>
        <option value="vendor">Vendor</option>
        <option value="admin">Admin</option>
      </select>

      <Button type="submit">Search</Button>
    </form>
  )
}