import Link from "next/link";
import { Stethoscope } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2">
          <Stethoscope className="size-7 text-[#1E3A8A]" />

          <span className="text-xl font-bold text-[#142B50]">
            MediBook
          </span>
        </Link>

        <nav className="flex items-center gap-5 text-sm font-medium">
          <Link href="/">Home</Link>
          <Link href="/doctors">Doctors</Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" >
            <Link href="/login">Login</Link>
          </Button>

          <Button
            className="bg-[#1E3A8A] hover:bg-[#142B50]"
            
          >
            <Link href="/register">Register</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}