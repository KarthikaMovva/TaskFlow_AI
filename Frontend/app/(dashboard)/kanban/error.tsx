"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function KanbanError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Kanban board rendering error", {
            name: error.name,
            message: error.message,
            digest: error.digest,
        });
    }, [error]);

    return (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-xs">
            <AlertCircle className="mx-auto mb-3 size-8 text-amber-600" aria-hidden="true" />
            <h2 className="text-lg font-semibold text-gray-900">Unable to display the Kanban board</h2>
            <p className="mt-2 text-sm text-gray-500">
                An unexpected issue occurred while rendering the board. Please try again.
            </p>
            <Button
                type="button"
                onClick={reset}
                className="mt-5 bg-purple-700 hover:bg-purple-800"
            >
                Retry
            </Button>
        </div>
    );
}
