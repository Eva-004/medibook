export interface Doctor {
    _id: string;
    userId: string;
    specialization: string;
    qualification: string;
    experience: number;
    consultationFee: number;
    bio: string;
    image?: string;
    availableDays?: string[];
    startTime: string;
    endTime: string;
    createdAt: string;
    updatedAt: string;
}

export interface DoctorFormData {
    specialization: string;
    qualification: string;
    experience: number;
    consultationFee: number;
    bio: string;
    image?: string;
    availableDays: string[];
    startTime: string;
    endTime: string;
}

export interface DoctorResponse {
    success: boolean;
    message?: string;
    data?: Doctor | null;
}

export interface DoctorsResponse {
    success: boolean;
    doctors: Doctor[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}