import AppointmentList from "@/components/appointments/AppointmentList";

// Doctor নিজের কাছে আসা appointment manage করে
export default function DoctorAppointmentsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-[#142B50]">
                    Appointments
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    Manage patient appointment requests.
                </p>
            </div>

            <AppointmentList role="doctor" />
        </div>
    );
}