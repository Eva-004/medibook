import { Stethoscope } from "lucide-react";

// Website loading state।
export default function Loading() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
            <div className="relative flex size-16 items-center justify-center rounded-full bg-blue-50">
                <Stethoscope className="size-8 text-[#142B50]" />
                <span className="absolute inset-0 animate-ping rounded-full border-2 border-[#142B50]/30" />
            </div>

            <h2 className="text-lg font-semibold text-[#142B50]">
                Loading MediBook...
            </h2>

            <p className="text-sm text-gray-500">
                Please wait while we prepare your page.
            </p>
        </div>
    );
}