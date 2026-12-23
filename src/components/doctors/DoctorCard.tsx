import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Doctor } from "@/types/doctor";

export default function DoctorCard({ doctor }: { doctor: Doctor }) {
  
    return (
        <Card className="overflow-hidden">
            <CardContent className="p-5">
                <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={doctor.image} alt="Doctor" />
                        <AvatarFallback>DR</AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                        <h2 className="font-semibold text-[#142B50]">
                            {doctor.specialization}
                        </h2>
                        <p className="text-sm text-gray-500">
                            {doctor.qualification}
                        </p>
                    </div>
                </div>

                <div className="mt-5 space-y-2 text-sm text-gray-600">
                    <p>Experience: {doctor.experience} years</p>
                    <p>Consultation Fee: ৳{doctor.consultationFee}</p>
                </div>

                <Button  className="mt-5 w-full bg-[#142B50]">
                    <Link href={`/doctors/${doctor._id}`}>
                        View Details
                    </Link>
                </Button>
            </CardContent>
        </Card>
    );
}