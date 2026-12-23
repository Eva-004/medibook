import AppointmentList from "@/components/appointments/AppointmentList";

// Patient নিজের booked appointments দেখতে পারে
export default function PatientAppointmentsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-[#142B50]">
                    My Appointments
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    View your appointment requests and their status.
                </p>
            </div>

            <AppointmentList role="patient" />
        </div>
    );
}