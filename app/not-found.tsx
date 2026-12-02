"use client";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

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
                <Button 
                    className="bg-yellow-500 text-slate-950 hover:bg-yellow-600 px-3 py-2 h-10 cursor-pointer transition duration-500"
                    onClick={() => router.push('/')}    
                >
                    <Home className="mr-2 size-4" />
                    Accueil
                </Button>
                <Button 
                    variant="outline"
                    className={` px-3 py-2 h-10 cursor-pointer transition duration-500`}
                    onClick={() => router.push('/produits')}    
                >
                    <ArrowLeft className="mr-2 size-4" />
                    Retour à la boutique
                </Button>
            </div>
        </div>
    );
}
