"use client";

import { useEffect, useState } from "react";
import { getDashboardStats } from "@/lib/dashboard-api";
import type { DashboardStats } from "@/types/dashboard";
import { Card, CardContent } from "@/components/ui/card";
import {
    CalendarDays,
    Clock,
    CheckCircle,
    Users,
    Stethoscope,
    CreditCard,
    Wallet,
    UserRound,
} from "lucide-react";

interface Props {
    role: "patient" | "doctor" | "admin";
}

export default function DashboardOverview({ role }: Props) {
    const [stats, setStats] = useState<DashboardStats>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            try {
                const result = await getDashboardStats();
                setStats(result.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadStats();
    }, []);

    const patientCards = [
        {
            title: "Total Appointments",
            value: stats.totalAppointments ?? 0,
            icon: CalendarDays,
        },
        {
            title: "Pending Appointments",
            value: stats.pendingAppointments ?? 0,
            icon: Clock,
        },
        {
            title: "Approved Appointments",
            value: stats.approvedAppointments ?? 0,
            icon: CheckCircle,
        },
        {
            title: "Completed Appointments",
            value: stats.completedAppointments ?? 0,
            icon: CalendarDays,
        },
        {
            title: "Total Paid",
            value: `৳${stats.totalPaid ?? 0}`,
            icon: Wallet,
        },
    ];

    const doctorCards = [
        {
            title: "Total Appointments",
            value: stats.totalAppointments ?? 0,
            icon: CalendarDays,
        },
        {
            title: "Pending Requests",
            value: stats.pendingAppointments ?? 0,
            icon: Clock,
        },
        {
            title: "Approved Appointments",
            value: stats.approvedAppointments ?? 0,
            icon: CheckCircle,
        },
        {
            title: "Completed Appointments",
            value: stats.completedAppointments ?? 0,
            icon: CalendarDays,
        },
        {
            title: "Total Earnings",
            value: `৳${stats.totalEarnings ?? 0}`,
            icon: Wallet,
        },
    ];

    const adminCards = [
        {
            title: "Total Users",
            value: stats.totalUsers ?? 0,
            icon: Users,
        },
        {
            title: "Total Doctors",
            value: stats.totalDoctors ?? 0,
            icon: Stethoscope,
        },
        {
            title: "Total Patients",
            value: stats.totalPatients ?? 0,
            icon: UserRound,
        },
        {
            title: "Total Appointments",
            value: stats.totalAppointments ?? 0,
            icon: CalendarDays,
        },
        {
            title: "Total Payments",
            value: stats.totalPayments ?? 0,
            icon: CreditCard,
        },
        {
            title: "Total Revenue",
            value: `৳${stats.totalRevenue ?? 0}`,
            icon: Wallet,
        },
    ];

    const cards =
        role === "patient"
            ? patientCards
            : role === "doctor"
                ? doctorCards
                : adminCards;

    if (loading) {
        return <p className="py-10 text-center">Loading dashboard...</p>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-[#142B50]">
                    Dashboard Overview
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Here is your account activity summary.
                </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <Card key={card.title}>
                            <CardContent className="flex items-center justify-between p-6">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        {card.title}
                                    </p>
                                    <h2 className="mt-2 text-2xl font-bold text-[#142B50]">
                                        {card.value}
                                    </h2>
                                </div>

                                <div className="rounded-xl bg-blue-50 p-3">
                                    <Icon className="h-6 w-6 text-[#142B50]" />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}