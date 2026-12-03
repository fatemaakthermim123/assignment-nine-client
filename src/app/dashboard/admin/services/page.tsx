import { AdminServicesTable } from "@/app/components/admin-services-table"
import { getAllServices } from "@/lib/actions/service"

// অ্যাডমিনের কুকি পড়তে হয়, তাই পেজটা প্রতি রিকোয়েস্টে সার্ভারে বানানো হবে
export const instant = false

export default async function AdminServicesPage() {
  const services = await getAllServices()

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Manage Services</h1>
        <p className="text-muted-foreground">
          Review, approve, reject, and remove services submitted by vendors.
        </p>
      </div>

      <AdminServicesTable services={services} />
    </div>
  )
}
