"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import DoctorCard from "@/components/doctors/DoctorCard";
import { getDoctors } from "@/lib/doctor-api";
import type { Doctor } from "@/types/doctor";

// Homepage-এর hero এবং featured doctors দেখায়।
export default function HomePage() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [loading, setLoading] = useState(true);

    // সর্বোচ্চ ৪ জন doctor load করে।
    useEffect(() => {
        const loadDoctors = async () => {
            try {
                const response = await getDoctors();
                setDoctors(response.doctors.slice(0, 4));
            } catch (error) {
                console.error("Failed to load doctors:", error);
            } finally {
                setLoading(false);
            }
        };

        loadDoctors();
    }, []);

    return (
        <main>
            {/* Hero Section */}
            <section className="bg-[#142B50] px-6 py-20 text-white md:py-28">
                <div className="mx-auto max-w-6xl text-center">
                    <h1 className="text-3xl font-bold leading-tight md:text-5xl">
                        Your Health, Our Priority
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-gray-200 md:text-lg">
                        Find experienced doctors and book your appointment
                        easily with MediBook.
                    </p>

                    <Button
                        
                        className="mt-8 bg-white text-[#142B50] hover:bg-gray-100"
                        size="lg"
                    >
                        <Link href="/doctors">Find a Doctor</Link>
                    </Button>
                </div>
            </section>

            {/* Find Doctor Section */}
            <section className="px-6 py-16">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-bold text-[#142B50] md:text-3xl">
                                Find Your Doctor
                            </h2>
                            <p className="mt-2 text-gray-500">
                                Choose the right doctor for your healthcare needs.
                            </p>
                        </div>

                        <Button
                            
                            variant="outline"
                            className="border-[#142B50] text-[#142B50]"
                        >
                            <Link href="/doctors">Find All Doctors</Link>
                        </Button>
                    </div>

                    {loading ? (
                        <p className="py-10 text-center text-gray-500">
                            Loading doctors...
                        </p>
                    ) : doctors.length === 0 ? (
                        <p className="py-10 text-center text-gray-500">
                            No doctors available right now.
                        </p>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {doctors.map((doctor) => (
                                <DoctorCard
                                    key={doctor._id}
                                    doctor={doctor}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}