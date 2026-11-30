const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export type BookingStatus = "pending" | "accepted" | "rejected" | "cancelled"

export type Booking = {
    _id: string
    serviceId: string
    serviceName: string
    serviceImage: string | null
    vendorId: string | null
    vendorEmail: string
    vendorName: string | null
    customerId: string
    customerEmail: string
    customerName: string
    eventDate: string
    eventLocation: string
    message: string
    status: BookingStatus
    createdAt: string
}

// GET /bookings?customerEmail=...
export const getBookings = async (query = ""): Promise<Booking[]> => {
    const res = await fetch(`${BASE_URL}/bookings?${query}`, {
        cache: "no-store",
    });
    if (!res.ok) {
        throw new Error("Could not load bookings");
    }
    return res.json();
}