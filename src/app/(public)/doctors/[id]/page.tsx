"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getDoctorById } from "@/lib/doctor-api";
import type { Doctor } from "@/types/doctor";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import AppointmentBookingForm from "@/components/appointments/AppointmentBookingForm";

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
                    {/* Chamber Address */}
                    {doctor.chamber && (
                        <div className="mt-8 border-t pt-6">
                            <h2 className="font-semibold text-[#142B50]">
                                Chamber Address
                            </h2>

                            <p className="mt-2 whitespace-pre-line text-gray-600">
                                {doctor.chamber}
                            </p>
                        </div>
                    )}
                    {/* Availability */}
                    <div className="mt-8 border-t pt-6">
                        <h2 className="font-semibold text-[#142B50]">
                            Availability
                        </h2>

                        {/* Available Days */}
                        <div className="mt-4">
                            <p className="text-sm text-gray-500">Available Days</p>

                            <div className="mt-2 flex flex-wrap gap-2">
                                {doctor.availableDays?.map((day) => (
                                    <span
                                        key={day}
                                        className="rounded-md bg-blue-50 px-3 py-2 text-sm font-medium text-[#1E3A8A]"
                                    >
                                        {day}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Time Slots */}
                        <div className="mt-5">
                            <p className="text-sm text-gray-500">Available Time Slots</p>

                            <div className="mt-2 grid gap-2 sm:grid-cols-2">
                                {doctor.timeSlots?.map((slot) => (
                                    <div
                                        key={slot}
                                        className="rounded-md border px-3 py-2 text-sm text-gray-700"
                                    >
                                        {slot}
                                    </div>
                                ))}
                            </div>
                        </div>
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
            <Card className="mt-6">
                <CardContent className="p-8">
                    <h2 className="mb-5 text-xl font-semibold text-[#142B50]">
                        Book an Appointment
                    </h2>

                    <AppointmentBookingForm doctor={doctor} />
                </CardContent>
            </Card>
        </main>
    );
}