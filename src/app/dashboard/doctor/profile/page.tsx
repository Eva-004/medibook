"use client";

import { useEffect, useState } from "react";
import DoctorForm from "@/components/doctors/DoctorForm";
import { getMyDoctorProfile, saveDoctorProfile } from "@/lib/doctor-api";
import type { Doctor, DoctorFormData } from "@/types/doctor";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserRound } from "lucide-react";

// Doctor নিজের profile এবং availability manage করে
export default function DoctorProfilePage() {
    const [profile, setProfile] = useState<Doctor | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    // Backend থেকে logged-in doctor's profile load করে
    const fetchProfile = async () => {
        try {
            const result = await getMyDoctorProfile();
            setProfile(result.data || null);
        } catch {
            setMessage("Failed to load doctor profile.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    // New profile create অথবা existing profile update করে
    const handleSave = async (data: DoctorFormData) => {
        setSaving(true);
        setMessage("");

        try {
            const result = await saveDoctorProfile(data, !!profile);

            setProfile(result.data || null);
            setMessage(result.message || "Profile saved successfully.");
        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Failed to save profile."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="py-20 text-center text-gray-500">
                Loading profile...
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-4xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-[#142B50]">
                    My Profile
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage your professional information and availability.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-blue-50 p-3">
                            <UserRound className="h-6 w-6 text-[#142B50]" />
                        </div>

                        <div>
                            <CardTitle>
                                {profile ? "Update Your Profile" : "Create Your Profile"}
                            </CardTitle>
                            <p className="mt-1 text-sm text-gray-500">
                                Add your details and consultation schedule.
                            </p>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    {message && (
                        <div className="mb-5 rounded-md border bg-gray-50 p-3 text-sm">
                            {message}
                        </div>
                    )}

                    <DoctorForm
                        profile={profile}
                        onSave={handleSave}
                        loading={saving}
                    />
                </CardContent>
            </Card>
        </div>
    );
}