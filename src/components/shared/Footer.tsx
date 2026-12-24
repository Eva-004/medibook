"use client"
import Link from "next/link";
import { Stethoscope, Mail, MapPin, Phone } from "lucide-react";
import { usePathname } from "next/navigation";

// MediBook website-এর footer section।
export default function Footer() {
    const pathname = usePathname();
     if (pathname.startsWith("/dashboard")) {
        return null;
    }
    return (
        <footer className="bg-[#142B50] text-white">
            <div className="mx-auto grid w-11/12 max-w-6xl gap-10 py-12 md:grid-cols-3">
                {/* Brand */}
                <div>
                    <Link href="/" className="flex items-center gap-2">
                        <Stethoscope size={28} />
                        <span className="text-2xl font-bold">
                            MediBook
                        </span>
                    </Link>

                    <p className="mt-4 max-w-xs text-sm leading-6 text-blue-100">
                        Your health, our priority. Find trusted doctors
                        and book your appointments easily with MediBook.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="mb-4 text-lg font-semibold">
                        Quick Links
                    </h3>

                    <div className="flex flex-col gap-3 text-sm text-blue-100">
                        <Link href="/" className="hover:text-white">
                            Home
                        </Link>
                        <Link href="/doctors" className="hover:text-white">
                            Find Doctors
                        </Link>
                        <Link href="/login" className="hover:text-white">
                            Login
                        </Link>
                        <Link href="/register" className="hover:text-white">
                            Register
                        </Link>
                    </div>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="mb-4 text-lg font-semibold">
                        Contact Us
                    </h3>

                    <div className="space-y-4 text-sm text-blue-100">
                        <p className="flex items-center gap-3">
                            <Mail size={17} />
                            support@medibook.com
                        </p>

                        <p className="flex items-center gap-3">
                            <Phone size={17} />
                            +880 1234-567890
                        </p>

                        <p className="flex items-center gap-3">
                            <MapPin size={17} />
                            Sylhet, Bangladesh
                        </p>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/15">
                <p className="py-5 text-center text-sm text-blue-100">
                    © {new Date().getFullYear()} MediBook. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
