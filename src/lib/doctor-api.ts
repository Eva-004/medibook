import type {
    DoctorFormData,
    DoctorResponse,
    DoctorsResponse,
} from "@/types/doctor";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export const getDoctors = async (
    search = "",
    specialization = "",
    page = 1
): Promise<DoctorsResponse> => {
    const params = new URLSearchParams({
        search,
        specialization,
        page: String(page),
        limit: "8",
    });

    const response = await fetch(`${API_URL}/api/doctors?${params}`);

    if (!response.ok) {
        throw new Error("Failed to fetch doctors");
    }

    return response.json();
};

export const getDoctorById = async (id: string) => {
    const response = await fetch(`${API_URL}/api/doctors/${id}`);

    if (!response.ok) {
        throw new Error("Failed to fetch doctor details");
    }

    return response.json() as Promise<DoctorResponse>;
};

export const getMyDoctorProfile = async () => {
    const response = await fetch(`${API_URL}/api/doctors/profile/me`, {
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch your profile");
    }

    return response.json() as Promise<DoctorResponse>;
};

export const saveDoctorProfile = async (
    data: DoctorFormData,
    isUpdate: boolean
) => {
    const response = await fetch(`${API_URL}/api/doctors/profile`, {
        method: isUpdate ? "PATCH" : "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to save profile");
    }

    return result as DoctorResponse;
};