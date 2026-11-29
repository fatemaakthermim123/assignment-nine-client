const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export const SERVICE_CATEGORIES = [
  "Photography & Videography",
  "Wedding Venues",
  "Decoration & Florist",
  "Catering Services",
  "Makeup & Styling",
  "Wedding Fashion",
]

export type Service = {
  _id: string
  serviceName: string
  category: string
  description: string
  price: number
  location: string
  images: string[]
  vendorEmail: string
  status: "pending" | "approved" | "rejected"
  createdAt: string
}

// Browse Services ও Details এ সার্ভার ভেন্ডরের নাম ও ছবি জুড়ে দেয়
export type PublicService = Service & {
  vendorName?: string
  vendorImage?: string
}

export type ServiceInput = {
  serviceName: string
  category: string
  description: string
  price: number
  location: string
  images?: string[]
}

export const getServices = async (vendorEmail: string): Promise<Service[]> => {
  const res = await fetch(
    `${BASE_URL}/services?vendorEmail=${encodeURIComponent(vendorEmail)}`,
  )
  if (!res.ok) {
    throw new Error("Could not load services")
  }
  return res.json()
}

export const getPublicServices = async (query = ""): Promise<PublicService[]> => {
  const res = await fetch(`${BASE_URL}/browse-services?${query}`, {
    cache: "no-store",
  })
  if (!res.ok) {
    throw new Error("Could not load services")
  }
  return res.json()
}

// একটা সার্ভিস আনে; না পেলে null (পেজে notFound দেখাবে)
export const getPublicServiceById = async (
  id: string,
): Promise<PublicService | null> => {
  const res = await fetch(`${BASE_URL}/browse-services/${id}`, {
    cache: "no-store",
  })
  if (res.status === 404) {
    return null
  }
  if (!res.ok) {
    throw new Error("Could not load service")
  }
  return res.json()
}