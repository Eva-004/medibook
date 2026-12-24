export interface AdminUser {
    _id: string;
    name: string;
    email: string;
    role: "patient" | "doctor" | "admin";
    image?: string;
    createdAt?: string;
    isBlocked?: boolean;
}

export interface AdminPayment {
    _id: string;
    appointmentId: string;
    patientId: string;
    doctorId: string;
    patientName: string;
    patientEmail: string;
    doctorName: string;
    amount: number;
    currency: string;
    status: "pending" | "paid" | "failed";
    createdAt: string;
}