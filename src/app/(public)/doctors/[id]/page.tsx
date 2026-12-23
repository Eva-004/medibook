"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getDoctorById } from "@/lib/doctor-api";
import type { Doctor } from "@/types/doctor";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function DoctorDetailsPage() {
    const params = useParams<{ id: string }>();
    const [doctor, setDoctor] = useState<Doctor | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const result = await getDoctorById(params.id);
                setDoctor(result.data || null);
            } catch {
                setDoctor(null);
            } finally {
                setLoading(false);
            }
        };

        fetchDoctor();
    }, [params.id]);

    if (loading) {
        return <p className="py-20 text-center">Loading doctor details...</p>;
    }

    if (!doctor) {
        return <p className="py-20 text-center">Doctor not found.</p>;
    }
    const formatTime = (time: string) => {
        const [hours, minutes] = time.split(":");
        const date = new Date();

        date.setHours(Number(hours), Number(minutes));

        return date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });
    };

    return (
        <main className="mx-auto max-w-4xl px-4 py-12">
            <Card>
                <CardContent className="p-8">
                    <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
                        <Avatar className="h-24 w-24">
                            <AvatarImage src={doctor.image} alt="Doctor" />
                            <AvatarFallback>DR</AvatarFallback>
                        </Avatar>

                        <div>
                            <h1 className="text-2xl font-bold text-[#142B50]">
                                {doctor.specialization}
                            </h1>
                            <p className="mt-1 text-gray-500">
                                {doctor.qualification}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                        <div>
                            <p className="text-sm text-gray-500">Experience</p>
                            <p className="mt-1 font-semibold">
                                {doctor.experience} years
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Consultation Fee
                            </p>
                            <p className="mt-1 font-semibold">
                                ৳{doctor.consultationFee}
                            </p>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Consultation Time</p>
                        <p className="mt-1 font-semibold">
                            {formatTime(doctor.startTime)} - {formatTime(doctor.endTime)}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Available Days</p>
                        <p className="mt-1 font-semibold">
                            {doctor.availableDays?.join(", ") || "Not specified"}
                        </p>
                    </div>

                    <div className="mt-8">
                        <h2 className="font-semibold text-[#142B50]">
                            About Doctor
                        </h2>
                        <p className="mt-2 whitespace-pre-line text-gray-600">
                            {doctor.bio}
                        </p>
                    </div>
                </CardContent>
            </Card>
        </main>
    );
}