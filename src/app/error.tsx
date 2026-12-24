"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

// Website error state।
export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Application Error:", error);
    }, [error]);

    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
            <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-red-50">
                <AlertCircle className="size-9 text-red-500" />
            </div>

            <h2 className="text-2xl font-bold text-[#142B50]">
                Something Went Wrong!
            </h2>

            <p className="mt-3 max-w-md text-sm text-gray-500">
                Sorry, something unexpected happened.
                Please try again.
            </p>

            <Button
                onClick={() => reset()}
                className="mt-6 gap-2 bg-[#142B50] hover:bg-[#1E3A8A]"
            >
                <RefreshCw size={16} />
                Try Again
            </Button>
        </div>
    );
}