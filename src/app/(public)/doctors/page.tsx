"use client";

import { useEffect, useState } from "react";
import DoctorCard from "@/components/doctors/DoctorCard";
import { getDoctors } from "@/lib/doctor-api";
import type { Doctor } from "@/types/doctor";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DoctorsPage() {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [search, setSearch] = useState("");
    const [specialization, setSpecialization] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                setLoading(true);
                const result = await getDoctors(search, specialization, page);

                setDoctors(result.doctors);
                setTotalPages(result.pagination.totalPages);
            } catch {
                setDoctors([]);
            } finally {
                setLoading(false);
            }
        };

        fetchDoctors();
    }, [search, specialization, page]);

    return (
        <main className="mx-auto max-w-7xl px-4 py-12">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-[#142B50]">
                    Find Your Doctor
                </h1>
                <p className="mt-2 text-gray-500">
                    Find the right specialist for your healthcare needs.
                </p>
            </div>

            <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-[1fr_1fr_auto]">
                <Input
                    placeholder="Search specialization..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setPage(1);
                    }}
                />

                <Input
                    placeholder="Filter specialization..."
                    value={specialization}
                    onChange={(e) => {
                        setSpecialization(e.target.value);
                        setPage(1);
                    }}
                />

                <Button
                    variant="outline"
                    onClick={() => {
                        setSearch("");
                        setSpecialization("");
                        setPage(1);
                    }}
                >
                    Clear
                </Button>
            </div>

            {loading ? (
                <p className="py-16 text-center text-gray-500">
                    Loading doctors...
                </p>
            ) : doctors.length === 0 ? (
                <p className="py-16 text-center text-gray-500">
                    No doctors found.
                </p>
            ) : (
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {doctors.map((doctor) => (
                        <DoctorCard key={doctor._id} doctor={doctor} />
                    ))}
                </div>
            )}

            {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-4">
                    <Button
                        variant="outline"
                        disabled={page === 1}
                        onClick={() => setPage((prev) => prev - 1)}
                    >
                        Previous
                    </Button>

                    <span className="text-sm text-gray-600">
                        Page {page} of {totalPages}
                    </span>

                    <Button
                        variant="outline"
                        disabled={page === totalPages}
                        onClick={() => setPage((prev) => prev + 1)}
                    >
                        Next
                    </Button>
                </div>
            )}
        </main>
    );
}