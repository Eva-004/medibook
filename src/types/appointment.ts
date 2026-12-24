// Appointment data এবং user details-এর structure
export type AppointmentStatus =
    | "pending"
    | "approved"
    | "rejected"
    | "completed";

export interface Appointment {
    _id: string;
    patientId: string;
    doctorId: string;
    patientName?: string;
    patientEmail?: string;
    doctorName?: string;
    doctorEmail?: string;
    appointmentDate: string;
    timeSlot: string;
    reason: string;
    paymentStatus?: "unpaid" | "paid";
    status: AppointmentStatus;
    createdAt: string;
    updatedAt: string;
}

export interface AppointmentResponse {
    success: boolean;
    message?: string;
    data?: Appointment;
}

export interface AppointmentsResponse {
    success: boolean;
    data: Appointment[];
}