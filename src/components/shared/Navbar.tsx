
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
    Stethoscope,
    LayoutDashboard,
    Menu,
    X,
} from "lucide-react";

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

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const { data: session, isPending } = authClient.useSession();

    if (pathname.startsWith("/dashboard")) {
        return null;
    }

    // User logout করে login page-এ পাঠায়।
    const handleLogout = async () => {
        await authClient.signOut();
        setIsMenuOpen(false);
        router.push("/login");
        router.refresh();
    };

    const dashboardUrl = session
        ? getDashboardUrl(session.user.role || "patient")
        : "";

    // Menu item click করলে menu বন্ধ করে।
    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-40 border-b bg-white">
            <div className="mx-auto flex h-16 w-11/12 items-center justify-between gap-3">

                {/* Logo */}
                <Link
                    href="/"
                    className="flex shrink-0 items-center gap-2"
                    onClick={closeMenu}
                >
                    <Stethoscope className="size-7 text-[#1E3A8A]" />
                    <span className="text-xl font-bold text-[#142B50]">
                        MediBook
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-5 text-sm font-medium md:flex">
                    <Link href="/" className="hover:text-[#1E3A8A]">
                        Home
                    </Link>
                    <Link href="/doctors" className="hover:text-[#1E3A8A]">
                        Doctors
                    </Link>
                </nav>

                {/* Desktop Auth Buttons */}
                <div className="hidden shrink-0 items-center gap-2 md:flex">
                    {!isPending && (
                        session ? (
                            <>
                                <Link
                                    href={dashboardUrl}
                                    className="flex items-center gap-2 rounded-md border px-3 py-2 text-sm hover:bg-gray-100"
                                >
                                    <LayoutDashboard className="size-4" />
                                    Dashboard
                                </Link>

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
                                <Button variant="ghost" size="sm" >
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

                {/* Mobile Menu Toggle */}
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex size-10 items-center justify-center rounded-md border md:hidden"
                    aria-label="Toggle menu"
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? (
                        <X className="size-5" />
                    ) : (
                        <Menu className="size-5" />
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="border-t bg-white px-5 py-4 md:hidden">
                    <nav className="flex flex-col gap-4 text-sm font-medium">

                        <Link
                            href="/"
                            onClick={closeMenu}
                            className="hover:text-[#1E3A8A]"
                        >
                            Home
                        </Link>

                        <Link
                            href="/doctors"
                            onClick={closeMenu}
                            className="hover:text-[#1E3A8A]"
                        >
                            Doctors
                        </Link>

                        {!isPending && (
                            <div className="flex flex-col gap-3 border-t pt-4">
                                {session ? (
                                    <>
                                        <Link
                                            href={dashboardUrl}
                                            onClick={closeMenu}
                                            className="flex items-center gap-2 hover:text-[#1E3A8A]"
                                        >
                                            <LayoutDashboard className="size-4" />
                                            Dashboard
                                        </Link>

                                        <Button
                                            variant="outline"
                                            className="w-full"
                                            onClick={handleLogout}
                                        >
                                            Logout
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            onClick={closeMenu}
                                            className="hover:text-[#1E3A8A]"
                                        >
                                            Login
                                        </Link>

                                        <Button
                                            className="w-full bg-[#1E3A8A] hover:bg-[#142B50]"
                                           
                                        >
                                            <Link
                                                href="/register"
                                                onClick={closeMenu}
                                            >
                                                Register
                                            </Link>
                                        </Button>
                                    </>
                                )}
                            </div>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
