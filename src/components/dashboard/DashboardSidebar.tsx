
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  CreditCard,
  UserRound,
  Users,
  Stethoscope,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

import type { UserRole, DashboardNavItem } from "@/types/dashboard";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface Props {
  role: UserRole;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const dashboardItems: Record<UserRole, DashboardNavItem[]> = {
  patient: [
    {
      label: "Dashboard",
      href: "/dashboard/patient",
      icon: LayoutDashboard,
    },
    {
      label: "Find Doctors",
      href: "/doctors",
      icon: Stethoscope,
    },
    {
      label: "My Appointments",
      href: "/dashboard/patient/appointments",
      icon: CalendarDays,
    },
    {
      label: "Payment History",
      href: "/dashboard/patient/payment-history",
      icon: CreditCard,
    },
  ],

  doctor: [
    {
      label: "Dashboard",
      href: "/dashboard/doctor",
      icon: LayoutDashboard,
    },
    {
      label: "Appointments",
      href: "/dashboard/doctor/appointments",
      icon: CalendarDays,
    },
    {
      label: "My Profile",
      href: "/dashboard/doctor/profile",
      icon: UserRound,
    },
  ],

  admin: [
    {
      label: "Dashboard",
      href: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Manage Users",
      href: "/dashboard/admin/users",
      icon: Users,
    },
    {
      label: "Payments",
      href: "/dashboard/admin/payments",
      icon: CreditCard,
    },
  ],
};

function SidebarContent({
  role,
  onNavigate,
}: {
  role: UserRole;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };
  return (
    <div className="flex h-full flex-col bg-[#142B50] p-4 text-white">
      <Link href="/" className="mb-9 flex items-center gap-3 px-2">
        <div className="flex size-10 items-center justify-center rounded-xl bg-white text-[#142B50]">
          <CalendarDays size={23} />
        </div>

        <span className="text-2xl font-bold">MediBook</span>
      </Link>

      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-blue-200">
        {role} menu
      </p>

      <nav className="flex flex-col gap-2">
        {dashboardItems[role].map((item) => {
          const Icon = item.icon;

          const active =
            pathname === item.href ||
            (item.href !== `/dashboard/${role}` &&
              pathname.startsWith(`${item.href}/`));

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors ${active
                ? "bg-white font-semibold text-[#142B50]"
                : "text-blue-100 hover:bg-white/10 hover:text-white"
                }`}
            >
              <Icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <Button
        variant="ghost"
        onClick={handleLogout}
        className="mt-auto w-full justify-start gap-3 text-white hover:bg-white/10 hover:text-white"
      >
        <LogOut size={19} />
        Logout
      </Button>
    </div>
  );
}

export default function DashboardSidebar({
  role,
  open,
  setOpen,
}: Props) {
  return (
    <>
      <aside className="hidden min-h-screen w-64 shrink-0 md:block">
        <SidebarContent role={role} />
      </aside>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="left"
          className="w-64 border-0 bg-[#142B50] p-0"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Dashboard Navigation</SheetTitle>
          </SheetHeader>

          <SidebarContent
            role={role}
            onNavigate={() => setOpen(false)}
          />
        </SheetContent>
      </Sheet>
    </>
  );
}
