import { Loader2 } from "lucide-react"

export default function Loading() {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5">
            <div className="flex items-center gap-2">
                <div className="flex size-12 items-center justify-center rounded-xl bg-yellow-500 text-2xl font-bold text-slate-950">
                    E
                </div>
                <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    Electro<span className="text-yellow-500">Shop</span>
                </span>
            </div>
            <Loader2 className="size-8 animate-spin text-yellow-500" />
            <p className="text-sm text-muted-foreground">
                Chargement en cours...
            </p>
        </div>
    );
}
