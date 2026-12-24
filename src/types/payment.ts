export interface Payment {
    _id: string;
    appointmentId: string;
    patientId: string;
    doctorId: string;
    amount: number;
    currency: string;
    stripeSessionId: string;
    status: "pending" | "paid" | "failed";
    createdAt: string;
}

export interface PaymentHistoryResponse {
    success: boolean;
    data: Payment[];
}