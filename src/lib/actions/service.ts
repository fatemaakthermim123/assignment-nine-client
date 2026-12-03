"use server"

import type { PublicService, Service, ServiceInput } from "@/lib/api/service"
import { authFetch, protectedMutation } from "@/lib/core/server"

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export const getServices = async (): Promise<Service[]> => {
    const res = await authFetch(`${BASE_URL}/services`);
    if (!res.ok) {
        throw new Error("Could not load services");
    }
    return res.json();
}

export const getAllServices = async (): Promise<Service[]> => {
    const res = await authFetch(`${BASE_URL}/admin/services`);
    if (!res.ok) {
        throw new Error("Could not load services");
    }
    return res.json();
}

export const getServiceById = async (id: string): Promise<PublicService | null> => {
    const res = await authFetch(`${BASE_URL}/browse-services/${id}`);
    if (res.status === 404) {
        return null;
    }
    if (!res.ok) {
        throw new Error("Could not load service");
    }
    return res.json();
}

export const createService = async (data: ServiceInput & { vendorEmail: string }) => {
    const res = await protectedMutation(`${BASE_URL}/services`, "POST", data);
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
        return { error: result?.message || "Could not add service" };
    }
    return result;
}

export const updateService = async (id: string, data: ServiceInput) => {
    const res = await protectedMutation(`${BASE_URL}/services/${id}`, "PATCH", data);
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
        return { error: result?.message || "Could not update service" };
    }
    return result;
}

export const deleteService = async (id: string) => {
    const res = await protectedMutation(`${BASE_URL}/services/${id}`, "DELETE");
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
        return { error: result?.message || "Could not delete service" };
    }
    return result;
}

export const updateServiceStatus = async (id: string, status: "approved" | "rejected") => {
    const res = await protectedMutation(`${BASE_URL}/admin/services/${id}/status`, "PATCH", { status });
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
        return { error: result?.message || "Could not update service status" };
    }
    return result;
}

export const deleteServiceAsAdmin = async (id: string) => {
    const res = await protectedMutation(`${BASE_URL}/admin/services/${id}`, "DELETE");
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
        return { error: result?.message || "Could not delete service" };
    }
    return result;
}