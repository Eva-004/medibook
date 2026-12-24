import type { AdminUser, AdminPayment } from "@/types/admin";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

// সব user আনে
export const getAllUsers = async (): Promise<AdminUser[]> => {
    const response = await fetch(`${API_URL}/api/admin/users`, {
        credentials: "include",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to load users");
    }

    return result.data;
};

// User role update করে
export const updateUserRole = async (
    id: string,
    role: string
) => {
    const response = await fetch(
        `${API_URL}/api/admin/users/${id}/role`,
        {
            method: "PATCH",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ role }),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Role update failed");
    }

    return result;
};

// User block অথবা unblock করে
export const toggleUserBlockApi = async (
    id: string,
    isBlocked: boolean
) => {
    const response = await fetch(
        `${API_URL}/api/admin/users/${id}/block`,
        {
            method: "PATCH",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ isBlocked }),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Block update failed");
    }

    return result;
};

// সব payment আনে
export const getAllPayments = async (): Promise<AdminPayment[]> => {
    const response = await fetch(`${API_URL}/api/admin/payments`, {
        credentials: "include",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to load payments");
    }

    return result.data;
};