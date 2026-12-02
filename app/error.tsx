
"use client";

import { AlertTriangle, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({
  error,
  reset,
}: ErrorProps) {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
            <div className="mb-6 flex size-16 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
                <AlertTriangle className="size-8" />
            </div>
            <h1 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">
                Une erreur est survenue !
            </h1>
            <p className="mb-6 max-w-md text-sm leading-6 text-muted-foreground">
                Désolé, une erreur inattendue s'est produite.
                Veuillez réessayer dans quelques instants.
            </p>
            <Button
                onClick={reset}
                className="gap-2 bg-yellow-500 text-slate-950 hover:bg-yellow-600"
            >
                <RefreshCcw className="size-4" />
                Réessayer
            </Button>
        </div>
    );
}
