const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export type BookingInput = {
    serviceId: string
    customerEmail: string
    eventDate: string
    eventLocation: string
    message: string
}

export const createBooking = async (data: BookingInput) => {
    const res = await fetch(`${BASE_URL}/bookings`, {
        method: "POST",
        headers: {
            'content-type': 'application/json',
        },
        body: JSON.stringify(data),
    });
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
        throw new Error(result?.message ?? "Could not send booking request");
    }
    return result;
}

export const updateBookingStatus = async (
    id: string,
    status: "accepted" | "rejected",
    vendorEmail: string
) => {
    const res = await fetch(`${BASE_URL}/bookings/${id}`, {
        method: "PATCH",
        headers: {
            'content-type': 'application/json',
        },
        body: JSON.stringify({ status, vendorEmail }),
    });
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
        throw new Error(result?.message ?? "Could not update booking");
    }
    return result;
}