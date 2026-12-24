"use client";

import { useEffect, useState } from "react";
import { getPaymentHistory } from "@/lib/payment-api";
import type { Payment } from "@/types/payment";
import { Card, CardContent } from "@/components/ui/card";

const PaymentHistoryPage = () => {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPayments = async () => {
            try {
                const result = await getPaymentHistory();
                setPayments(result.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        loadPayments();
    }, []);

    if (loading) {
        return <p className="p-6">Loading payment history...</p>;
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-[#142B50]">
                Payment History
            </h1>

            {payments.length === 0 ? (
                <p className="text-gray-500">No payment history found.</p>
            ) : (
                <div className="grid gap-4">
                    {payments.map((payment) => (
                        <Card key={payment._id}>
                            <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
                                <div>
                                    <p className="font-semibold">
                                        Doctor Appointment
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {new Date(
                                            payment.createdAt
                                        ).toLocaleDateString()}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        Appointment ID: {payment.appointmentId}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="font-semibold">
                                        ৳{payment.amount}
                                    </p>
                                    <span
                                        className={
                                            payment.status === "paid"
                                                ? "text-sm text-green-600"
                                                : "text-sm text-yellow-600"
                                        }
                                    >
                                        {payment.status}
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PaymentHistoryPage;