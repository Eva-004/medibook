"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import type { Doctor, DoctorFormData } from "@/types/doctor";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface DoctorFormProps {
    profile: Doctor | null;
    onSave: (data: DoctorFormData) => void;
    loading: boolean;
}

const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];

const slots = [
    "09:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "02:00 PM - 03:00 PM",
    "03:00 PM - 04:00 PM",
    "04:00 PM - 05:00 PM",
];

export default function DoctorForm({
    profile,
    onSave,
    loading,
}: DoctorFormProps) {
    // Form fields এবং availability selection manage করে
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
    } = useForm<DoctorFormData>({
        defaultValues: {
            specialization: "",
            qualification: "",
            experience: 0,
            consultationFee: 0,
            bio: "",
            image: "",
            chamber: "",
            availableDays: [],
            timeSlots: [],
        },
    });

    const selectedDays = watch("availableDays") || [];
    const selectedSlots = watch("timeSlots") || [];

    // Existing doctor profile form-এ load করে
    useEffect(() => {
        if (profile) {
            reset({
                specialization: profile.specialization,
                qualification: profile.qualification,
                experience: profile.experience,
                consultationFee: profile.consultationFee,
                bio: profile.bio,
                image: profile.image || "",
                chamber: profile.chamber || "",
                availableDays: profile.availableDays || [],
                timeSlots: profile.timeSlots || [],
            });
        }
    }, [profile, reset]);

    // Available days select বা unselect করে
    const toggleDay = (day: string) => {
        const updated = selectedDays.includes(day)
            ? selectedDays.filter((item) => item !== day)
            : [...selectedDays, day];

        setValue("availableDays", updated, { shouldDirty: true });
    };

    // Time slots select বা unselect করে
    const toggleSlot = (slot: string) => {
        const updated = selectedSlots.includes(slot)
            ? selectedSlots.filter((item) => item !== slot)
            : [...selectedSlots, slot];

        setValue("timeSlots", updated, { shouldDirty: true });
    };

    return (
        <form
            onSubmit={handleSubmit(onSave)}
            className="space-y-8"
        >
            {/* Professional information */}
            <div className="space-y-5">
                <h2 className="text-lg font-semibold text-[#142B50]">
                    Professional Information
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label>Specialization</Label>
                        <Input
                            placeholder="e.g. Cardiologist"
                            {...register("specialization", {
                                required: true,
                            })}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Qualification</Label>
                        <Input
                            placeholder="e.g. MBBS, FCPS"
                            {...register("qualification", {
                                required: true,
                            })}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Experience (years)</Label>
                        <Input
                            type="number"
                            min="0"
                            {...register("experience", {
                                valueAsNumber: true,
                                required: true,
                            })}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>Consultation Fee (৳)</Label>
                        <Input
                            type="number"
                            min="0"
                            {...register("consultationFee", {
                                valueAsNumber: true,
                                required: true,
                            })}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label>Profile Image URL</Label>
                    <Input
                        type="url"
                        placeholder="https://example.com/image.jpg"
                        {...register("image")}
                    />
                </div>

                <div className="space-y-2">
                    <Label>About Yourself</Label>
                    <Textarea
                        rows={5}
                        placeholder="Write about your professional experience..."
                        {...register("bio", {
                            required: true,
                            minLength: 10,
                        })}
                    />
                </div>
            </div>
            <div className="space-y-2">
                <Label>Chamber Address</Label>
                <Textarea
                    rows={3}
                    placeholder="Enter your chamber name and full address..."
                    {...register("chamber", {
                        required: true,
                        minLength: 5,
                    })}
                />
            </div>

            {/* Doctor availability settings */}
            <div className="space-y-5 border-t pt-6">
                <div>
                    <h2 className="text-lg font-semibold text-[#142B50]">
                        Availability Settings
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Select the days and time slots when you are available.
                    </p>
                </div>

                <div className="space-y-3">
                    <Label>Available Days</Label>

                    <div className="flex flex-wrap gap-2">
                        {days.map((day) => (
                            <Button
                                key={day}
                                type="button"
                                size="sm"
                                variant={
                                    selectedDays.includes(day)
                                        ? "default"
                                        : "outline"
                                }
                                onClick={() => toggleDay(day)}
                            >
                                {day}
                            </Button>
                        ))}
                    </div>
                </div>

                <div className="space-y-3">
                    <Label>Available Time Slots</Label>

                    <div className="grid gap-2 sm:grid-cols-2">
                        {slots.map((slot) => (
                            <Button
                                key={slot}
                                type="button"
                                variant={
                                    selectedSlots.includes(slot)
                                        ? "default"
                                        : "outline"
                                }
                                onClick={() => toggleSlot(slot)}
                                className="justify-start"
                            >
                                {slot}
                            </Button>
                        ))}
                    </div>
                </div>
            </div>

            <Button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto"
            >
                {loading
                    ? "Saving..."
                    : profile
                        ? "Update Profile"
                        : "Create Profile"}
            </Button>
        </form>
    );
}