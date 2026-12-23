"use client";

import { authClient } from "@/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const loginSchema = z.object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const router = useRouter();
    const [error, setError] = useState("");

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (values: LoginFormData) => {
        setError("");

        const { error } = await authClient.signIn.email({
            email: values.email,
            password: values.password,
        });

        if (error) {
            setError(error.message || "Login failed");
            return;
        }

        const { data } = await authClient.getSession();
        const role = data?.user?.role;

        if (role === "admin") {
            router.replace("/dashboard/admin");
        } else if (role === "doctor") {
            router.replace("/dashboard/doctor");
        } else {
            router.replace("/dashboard/patient");
        }

        router.refresh();
    };

   const handleGoogleLogin = async () => {
    const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${process.env.NEXT_PUBLIC_CLIENT_URL}/auth/redirect`,
        errorCallbackURL: `${process.env.NEXT_PUBLIC_CLIENT_URL}/login`,
    });

    if (error) {
        console.error("Google login failed:", error.message);
    }
};

    return (
        <div className="flex min-h-[calc(100vh-72px)] items-center justify-center px-4 py-12">
            <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-sm">
                <h1 className="text-2xl font-bold text-[#142B50]">
                    Welcome Back
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Login to manage your appointments.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5">
                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            className="mt-2"
                            {...register("email")}
                        />
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            className="mt-2"
                            {...register("password")}
                        />
                        {errors.password && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {error && (
                        <p className="text-sm text-red-500">{error}</p>
                    )}

                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#142B50] hover:bg-[#1e3a8a]"
                    >
                        {isSubmitting ? "Logging in..." : "Login"}
                    </Button>
                </form>

                <div className="my-5 flex items-center gap-3">
                    <div className="h-px flex-1 bg-gray-200" />
                    <span className="text-xs text-gray-400">OR</span>
                    <div className="h-px flex-1 bg-gray-200" />
                </div>

                <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleGoogleLogin}
                >
                    Continue with Google
                </Button>

                <p className="mt-6 text-center text-sm text-gray-500">
                    Don`t have an account?{" "}
                    <Link
                        href="/register"
                        className="font-semibold text-[#1e3a8a]"
                    >
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}