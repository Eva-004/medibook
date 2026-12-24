import type { LucideIcon } from "lucide-react";

export type UserRole = "patient" | "doctor" | "admin";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}
export interface DashboardStats {
    totalAppointments?: number;
    pendingAppointments?: number;
    approvedAppointments?: number;
    completedAppointments?: number;
    totalPaid?: number;
    totalEarnings?: number;
    totalUsers?: number;
    totalDoctors?: number;
    totalPatients?: number;
    totalPayments?: number;
    totalRevenue?: number;
}

export interface DashboardStatsResponse {
    success: boolean;
    data: DashboardStats;
}