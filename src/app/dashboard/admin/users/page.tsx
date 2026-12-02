import { Card, CardContent } from "@/components/ui/card"
import { UsersFilter } from "@/app/components/users-filter"
import { UsersTable } from "@/app/components/users-table"
import { getUsers } from "@/lib/api/user"

// অ্যাডমিনের কুকি পড়তে হয়, তাই পেজ প্রতি রিকোয়েস্টে সার্ভারে বানানো হবে
export const instant = false

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; role?: string }>
}) {
  const { search, role } = await searchParams
  const users = await getUsers(search ?? "", role ?? "")

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Manage Users</h1>
        <p className="text-muted-foreground">
          View, search, and block or unblock platform users.
        </p>
      </div>

      <UsersFilter defaultSearch={search ?? ""} defaultRole={role ?? ""} />

      {users.length > 0 ? (
        <Card className="overflow-hidden py-0">
          <UsersTable users={users} />
        </Card>
      ) : (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No users found.
          </CardContent>
        </Card>
      )}
    </div>
  )
}
