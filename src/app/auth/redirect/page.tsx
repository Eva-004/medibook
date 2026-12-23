"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AuthRedirectPage() {
    const router = useRouter();

    useEffect(() => {
        const redirectUser = async () => {
            const { data } = await authClient.getSession();

            if (!data?.user) {
                router.replace("/login");
                return;
            }

            const role = data.user.role;

            if (role === "admin") {
                router.replace("/dashboard/admin");
            } else if (role === "doctor") {
                router.replace("/dashboard/doctor");
            } else {
                router.replace("/dashboard/patient");
            }
        };

        redirectUser();
    }, [router]);

    return (
        <div className="flex min-h-screen items-center justify-center">
            <p className="text-sm text-gray-500">Redirecting...</p>
        </div>
    );
}