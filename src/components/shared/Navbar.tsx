"use client";

import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { Stethoscope, LayoutDashboard } from "lucide-react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

// User-এর role অনুযায়ী dashboard URL দেয়।
const getDashboardUrl = (role: string) => {
    switch (role) {
        case "admin":
            return "/dashboard/admin";
        case "doctor":
            return "/dashboard/doctor";
        default:
            return "/dashboard/patient";
    }
};

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();

    const { data: session, isPending } = authClient.useSession();

    if (pathname.startsWith("/dashboard")) {
        return null;
    }

    // User logout করে login page-এ পাঠায়।
    const handleLogout = async () => {
        await authClient.signOut();
        router.push("/login");
        router.refresh();
    };

    const dashboardUrl = session
        ? getDashboardUrl(session.user.role || "patient")
        : "";

    return (
        <header className="sticky top-0 z-40 border-b bg-white">
            <div className="mx-auto flex h-16 w-11/12 items-center justify-between gap-2">
                <Link href="/" className="flex shrink-0 items-center gap-2">
                    <Stethoscope className="size-7 text-[#1E3A8A]" />
                    <span className="text-xl font-bold text-[#142B50]">
                        MediBook
                    </span>
                </Link>

                <nav className="flex items-center gap-3 text-sm font-medium sm:gap-5">
                    <Link href="/">Home</Link>
                    <Link href="/doctors">Doctors</Link>
                </nav>

                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                    {!isPending && (
                        session ? (
                            <>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    
                                    className="px-2 sm:px-3"
                                >
                                    <Link href={dashboardUrl}>
                                        <LayoutDashboard className="size-4 sm:mr-1" />
                                        <span className="hidden sm:inline">
                                            Dashboard
                                        </span>
                                    </Link>
                                </Button>

                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button variant="ghost" size="sm">
                                    <Link href="/login">Login</Link>
                                </Button>

                                <Button
                                    size="sm"
                                    className="bg-[#1E3A8A] hover:bg-[#142B50]"
                                   
                                >
                                    <Link href="/register">Register</Link>
                                </Button>
                            </>
                        )
                    )}
                </div>
            </div>
        </header>
    );
}