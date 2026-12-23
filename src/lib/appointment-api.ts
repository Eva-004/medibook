import type {
    AppointmentResponse,
    AppointmentsResponse,
} from "@/types/appointment";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

// Patient appointment booking request পাঠায়
export const bookAppointment = async (data: {
    doctorId: string;
    appointmentDate: string;
    timeSlot: string;
    reason: string;
}): Promise<AppointmentResponse> => {
    const response = await fetch(`${API_URL}/api/appointments`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Booking failed");
    }

    return result;
};

// Logged-in patient অথবা doctor-এর appointment list আনে
export const getMyAppointments = async (): Promise<AppointmentsResponse> => {
    const response = await fetch(`${API_URL}/api/appointments/my`, {
        credentials: "include",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to load appointments");
    }

    return result;
};

// Doctor appointment status update করে
export const updateAppointmentStatus = async (
    id: string,
    status: "approved" | "rejected" | "completed"
): Promise<AppointmentResponse> => {
    const response = await fetch(
        `${API_URL}/api/appointments/${id}/status`,
        {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify({ status }),
        }
    );

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Status update failed");
    }

    return result;
};