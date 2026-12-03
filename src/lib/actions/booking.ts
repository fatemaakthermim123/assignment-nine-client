"use server"

import { protectedMutation } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export type BookingInput = {
    serviceId: string
    customerEmail: string
    eventDate: string
    eventLocation: string
    message: string
}

export const createBooking = async (data: BookingInput) => {
    const res = await protectedMutation(`${BASE_URL}/bookings`, "POST", data);
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
        return { error: result?.message ?? "Could not send booking request" };
    }
    return result;
}

export const updateBookingStatus = async (
    id: string,
    status: "accepted" | "rejected",
    vendorEmail: string
) => {
    const res = await protectedMutation(`${BASE_URL}/bookings/${id}`, "PATCH", { status, vendorEmail });
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
        return { error: result?.message ?? "Could not update booking" };
    }
    return result;
}