import type { DashboardStatsResponse } from "@/types/dashboard";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

// Dashboard statistics আনে
export const getDashboardStats = async (): Promise<DashboardStatsResponse> => {
    const response = await fetch(`${API_URL}/api/dashboard/stats`, {
        credentials: "include",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to load dashboard");
    }

    return result;
};