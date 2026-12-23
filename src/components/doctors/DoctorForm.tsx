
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

export default function DoctorForm({
    profile,
    onSave,
    loading,
}: DoctorFormProps) {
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
            availableDays: [],
            startTime: "",
            endTime: "",
        },
    });

    const selectedDays = watch("availableDays") || [];

    // Load existing doctor profile
    useEffect(() => {
        if (profile) {
            reset({
                specialization: profile.specialization,
                qualification: profile.qualification,
                experience: profile.experience,
                consultationFee: profile.consultationFee,
                bio: profile.bio,
                image: profile.image || "",
                availableDays: profile.availableDays || [],
                startTime: profile.startTime || "",
                endTime: profile.endTime || "",
            });
        }
    }, [profile, reset]);

    // Toggle available days
    const toggleDay = (day: string) => {
        const updated = selectedDays.includes(day)
            ? selectedDays.filter((item) => item !== day)
            : [...selectedDays, day];

        setValue("availableDays", updated, {
            shouldDirty: true,
            shouldValidate: true,
        });
    };

    return (
        <form
            onSubmit={handleSubmit(onSave)}
            className="space-y-8"
        >
            {/* Professional Information */}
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

            {/* Availability Settings */}
            <div className="space-y-5 border-t pt-6">
                <div>
                    <h2 className="text-lg font-semibold text-[#142B50]">
                        Availability Settings
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Select your available days and consultation hours.
                    </p>
                </div>

                {/* Available Days */}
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

                {/* Consultation Time */}
                <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                        <Label>Start Time</Label>
                        <Input
                            type="time"
                            {...register("startTime", {
                                required: true,
                            })}
                        />
                    </div>

                    <div className="space-y-2">
                        <Label>End Time</Label>
                        <Input
                            type="time"
                            {...register("endTime", {
                                required: true,
                            })}
                        />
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
