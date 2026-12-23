"use client";

import { useState } from "react";
import { bookAppointment } from "@/lib/appointment-api";
import type { Doctor } from "@/types/doctor";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface AppointmentBookingFormProps {
    doctor: Doctor;
}

// Patient doctor-এর available schedule থেকে appointment book করে
export default function AppointmentBookingForm({
    doctor,
}: AppointmentBookingFormProps) {
    const [appointmentDate, setAppointmentDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");
    const [reason, setReason] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const today = new Date();
    const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString()
        .split("T")[0];

    // Selected date-এর weekday doctor-এর availability-তে আছে কি না দেখে
    const selectedDay = appointmentDate
        ? new Date(`${appointmentDate}T12:00:00`).toLocaleDateString("en-US", {
              weekday: "long",
          })
        : "";

    const isAvailableDay = doctor.availableDays?.includes(selectedDay);

    const handleBooking = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage("");

        if (!isAvailableDay) {
            setMessage("Doctor is not available on this day.");
            return;
        }

        setLoading(true);

        try {
            const result = await bookAppointment({
                doctorId: doctor._id,
                appointmentDate,
                timeSlot,
                reason,
            });

            setMessage(result.message || "Appointment booked successfully.");
            setAppointmentDate("");
            setTimeSlot("");
            setReason("");
        } catch (error) {
            setMessage(
                error instanceof Error ? error.message : "Booking failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleBooking} className="space-y-5">
            <div className="space-y-2">
                <Label>Appointment Date</Label>
                <Input
                    type="date"
                    min={minDate}
                    value={appointmentDate}
                    onChange={(e) => {
                        setAppointmentDate(e.target.value);
                        setTimeSlot("");
                    }}
                    required
                />
                {appointmentDate && !isAvailableDay && (
                    <p className="text-sm text-red-500">
                        Doctor is not available on {selectedDay}.
                    </p>
                )}
            </div>

            <div className="space-y-2">
                <Label>Available Time Slots</Label>
                <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    required
                    disabled={!isAvailableDay}
                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                    <option value="">Select a time slot</option>
                    {doctor.timeSlots?.map((slot) => (
                        <option key={slot} value={slot}>
                            {slot}
                        </option>
                    ))}
                </select>
            </div>

            <div className="space-y-2">
                <Label>Reason for Appointment</Label>
                <Textarea
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Briefly describe your health concern..."
                    minLength={5}
                    required
                />
            </div>

            {message && (
                <p className="rounded-md bg-gray-50 p-3 text-sm">
                    {message}
                </p>
            )}

            <Button
                type="submit"
                disabled={loading || !isAvailableDay}
                className="w-full"
            >
                {loading ? "Booking..." : "Book Appointment"}
            </Button>
        </form>
    );
}