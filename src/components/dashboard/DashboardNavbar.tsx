"use client";

import { Menu, Bell } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { UserRole } from "@/types/dashboard";

interface Props {
  role: UserRole;
  setOpen: (open: boolean) => void;
}

export default function DashboardNavbar({
  role,
  setOpen,
}: Props) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-4 md:px-7">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setOpen(true)}
        >
          <Menu size={22} />
        </Button>

        <div>
          <h2 className="text-lg font-bold capitalize text-[#142B50]">
            {role} Dashboard
          </h2>

          <p className="hidden text-xs text-slate-500 sm:block">
            Welcome to MediBook
          </p>
        </div>
      </div>

      <Button variant="outline" size="icon" aria-label="Notifications">
        <Bell size={19} />
      </Button>
    </header>
  );
}