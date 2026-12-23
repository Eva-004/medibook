"use client";

import { useState } from "react";

import DashboardNavbar from "./DashboardNavbar";
import DashboardSidebar from "./DashboardSidebar";

import type { UserRole } from "@/types/dashboard";

interface Props {
  role: UserRole;
  children: React.ReactNode;
}

export default function DashboardShell({
  role,
  children,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar
        role={role}
        open={open}
        setOpen={setOpen}
      />

      <div className="min-w-0 flex-1">
        <DashboardNavbar role={role} setOpen={setOpen} />

        <main className="p-4 md:p-7">{children}</main>
      </div>
    </div>
  );
}