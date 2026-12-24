"use client";

import { useEffect, useState } from "react";
import {
    getMyAppointments,
    updateAppointmentStatus,
} from "@/lib/appointment-api";
import type { Appointment } from "@/types/appointment";

import { Button } from "@/components/ui/button";
import { createCheckout } from "@/lib/payment-api";
import {
    Card,
    CardContent,
} from "@/components/ui/card";

// Patient ও Doctor-এর appointment list এবং actions দেখায়
export default function AppointmentList({
    role,
}: {
    role: "patient" | "doctor";
}) {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [payingId, setPayingId] = useState<string | null>(null);

    // Logged-in user's appointment list load করে
    const fetchAppointments = async () => {
        try {
            const result = await getMyAppointments();
            setAppointments(result.data);
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Failed to load appointments"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    // Doctor appointment status update করে
    const handleStatus = async (
        id: string,
        status: "approved" | "rejected" | "completed"
    ) => {
        try {
            const result = await updateAppointmentStatus(id, status);

            setAppointments((previous) =>
                previous.map((appointment) =>
                    appointment._id === id && result.data
                        ? result.data
                        : appointment
                )
            );

            setMessage(result.message || "Status updated.");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Update failed"
            );
        }
    };

    if (loading) {
        return <p className="py-10 text-center">Loading appointments...</p>;
    }

    const handlePayment = async (appointmentId: string) => {
        try {
            setPayingId(appointmentId);

            const checkoutUrl = await createCheckout(appointmentId);

            window.location.href = checkoutUrl;
        } catch (error) {
            alert(error instanceof Error ? error.message : "Payment failed");
            setPayingId(null);
        }
    };

    return (
        <div className="space-y-4">
            {message && (
                <p className="rounded-md bg-gray-50 p-3 text-sm">
                    {message}
                </p>
            )}

            {appointments.length === 0 ? (
                <Card>
                    <CardContent className="py-12 text-center text-gray-500">
                        No appointments found.
                    </CardContent>
                </Card>
            ) : (
                appointments.map((appointment) => (
                    <Card key={appointment._id}>
                        <CardContent className="space-y-4 p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <p className="font-semibold text-[#142B50]">
                                        {role === "doctor"
                                            ? appointment.patientName
                                            : appointment.doctorName}
                                    </p>

                                    <p className="text-sm text-gray-500">
                                        {role === "doctor"
                                            ? appointment.patientEmail
                                            : appointment.doctorEmail}
                                    </p>
                                </div>

                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium capitalize">
                                    {appointment.status}
                                </span>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        Appointment Date
                                    </p>
                                    <p className="text-sm font-medium">
                                        {appointment.appointmentDate}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">
                                        Time Slot
                                    </p>
                                    <p className="text-sm font-medium">
                                        {appointment.timeSlot}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Reason
                                </p>
                                <p className="text-sm">
                                    {appointment.reason}
                                </p>
                            </div>

                            {role === "doctor" && (
                                <div className="flex flex-wrap gap-2 border-t pt-4">
                                    {appointment.status === "pending" && (
                                        <>
                                            <Button
                                                size="sm"
                                                onClick={() =>
                                                    handleStatus(
                                                        appointment._id,
                                                        "approved"
                                                    )
                                                }
                                            >
                                                Approve
                                            </Button>

                                            <Button
                                                size="sm"
                                                variant="destructive"
                                                onClick={() =>
                                                    handleStatus(
                                                        appointment._id,
                                                        "rejected"
                                                    )
                                                }
                                            >
                                                Reject
                                            </Button>
                                        </>
                                    )}

                                    {appointment.status === "approved" && (
                                        <Button
                                            size="sm"
                                            onClick={() =>
                                                handleStatus(
                                                    appointment._id,
                                                    "completed"
                                                )
                                            }
                                        >
                                            Mark Completed
                                        </Button>
                                    )}
                                </div>
                            )}
                            {role === "patient" && appointment.status === "approved" && (
                                <div className="mt-4">
                                    {appointment.paymentStatus === "paid" ? (
                                        <span className="text-sm font-medium text-green-600">
                                            Payment Completed
                                        </span>
                                    ) : (
                                        <Button
                                            onClick={() => handlePayment(appointment._id)}
                                            disabled={payingId === appointment._id}
                                        >
                                            {payingId === appointment._id
                                                ? "Redirecting..."
                                                : "Pay Now"}
                                        </Button>
                                    )}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))
            )}
        </div>
    );
}