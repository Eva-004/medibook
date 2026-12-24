"use client";

import { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { getAllPayments } from "@/lib/admin-api";
import type { AdminPayment } from "@/types/admin";

// Admin-এর সব payment দেখায়।
export default function AdminPaymentsPage() {
    const [payments, setPayments] = useState<AdminPayment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Backend থেকে payment data load করে।
    useEffect(() => {
        const loadPayments = async () => {
            try {
                const data = await getAllPayments();
                setPayments(data);
            } catch (error) {
                setError(
                    error instanceof Error
                        ? error.message
                        : "Failed to load payments"
                );
            } finally {
                setLoading(false);
            }
        };

        loadPayments();
    }, []);

    const totalRevenue = payments
        .filter((payment) => payment.status === "paid")
        .reduce((total, payment) => total + payment.amount, 0);

    const paidCount = payments.filter(
        (payment) => payment.status === "paid"
    ).length;

    const pendingCount = payments.filter(
        (payment) => payment.status === "pending"
    ).length;

    const failedCount = payments.filter(
        (payment) => payment.status === "failed"
    ).length;

    const formatAmount = (amount: number, currency: string) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: currency.toUpperCase(),
        }).format(amount);

    const formatDate = (date: string) =>
        new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Payments</h1>
                <p className="text-sm text-muted-foreground">
                    View and monitor all platform payments.
                </p>
            </div>

            {/* Payment summary */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">
                            Total Revenue
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">
                            {payments.length
                                ? formatAmount(
                                    totalRevenue,
                                    payments[0].currency
                                )
                                : "$0.00"}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">
                            Total Payments
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">
                            {payments.length}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">
                            Successful Payments
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold text-green-600">
                            {paidCount}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-sm font-medium">
                            Pending / Failed
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold text-orange-600">
                            {pendingCount} / {failedCount}
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Payments table */}
            <Card>
                <CardHeader>
                    <CardTitle>All Transactions</CardTitle>
                </CardHeader>

                <CardContent>
                    {loading ? (
                        <p className="py-8 text-center text-muted-foreground">
                            Loading payments...
                        </p>
                    ) : error ? (
                        <p className="py-8 text-center text-red-500">
                            {error}
                        </p>
                    ) : payments.length === 0 ? (
                        <p className="py-8 text-center text-muted-foreground">
                            No payments found.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Patient</TableHead>
                                        <TableHead>Doctor</TableHead>
                                        <TableHead>Amount</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Date</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {payments.map((payment) => (
                                        <TableRow key={payment._id}>
                                            <TableCell>
                                                <div>
                                                    <p className="font-medium">
                                                        {payment.patientName}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {payment.patientEmail}
                                                    </p>
                                                </div>
                                            </TableCell>

                                            <TableCell>
                                                {payment.doctorName}
                                            </TableCell>

                                            <TableCell className="font-medium">
                                                {formatAmount(
                                                    payment.amount,
                                                    payment.currency
                                                )}
                                            </TableCell>

                                            <TableCell>
                                                <span
                                                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${payment.status === "paid"
                                                            ? "bg-green-100 text-green-700"
                                                            : payment.status === "pending"
                                                                ? "bg-yellow-100 text-yellow-700"
                                                                : "bg-red-100 text-red-700"
                                                        }`}
                                                >
                                                    {payment.status}
                                                </span>
                                            </TableCell>

                                            <TableCell>
                                                {formatDate(payment.createdAt)}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}