import type { PaymentHistoryResponse } from "@/types/payment";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

// Stripe checkout শুরু করে
export const createCheckout = async (appointmentId: string) => {
    const response = await fetch(`${API_URL}/api/payments/checkout`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ appointmentId }),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Payment failed");
    }

    return result.data.url as string;
};

// Patient-এর payment history আনে
export const getPaymentHistory = async (): Promise<PaymentHistoryResponse> => {
    const response = await fetch(`${API_URL}/api/payments/history`, {
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to load payment history");
    }

    return response.json();
};