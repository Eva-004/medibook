import type { LucideIcon } from "lucide-react";

export type UserRole = "patient" | "doctor" | "admin";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}