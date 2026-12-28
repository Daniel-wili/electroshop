"use client";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import BoutonPrincipal from "@/components/layout/BoutonPrincipal";
import BoutonSecondaire from "@/components/layout/BoutonSecondaire";

export default function NotFound() {
    const router = useRouter();

    return (
        <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
            <div className="mb-6 flex size-20 items-center justify-center rounded-2xl bg-yellow-100 text-yellow-600 dark:bg-yellow-950">
                <SearchX className="size-10" />
            </div>
            <span className="mb-2 text-7xl font-black tracking-tighter text-yellow-500">
                404
            </span>
            <h1 className="mb-3 text-2xl font-bold text-slate-900 dark:text-white">
                Page introuvable
            </h1>
            <p className="mb-8 max-w-md text-sm leading-6 text-muted-foreground">
                Oups ! La page que vous recherchez n'existe pas, a été déplacée ou n'est plus disponible.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
                <BoutonPrincipal
                    nom="Retour à l'accueil"
                    lien="/"
                />
            </div>
        </div>
    );
}
