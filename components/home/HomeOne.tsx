import { Produits } from '@/constant/data'
import { BadgeCheck, Cable, ChevronRight, Gamepad2, Headphones, Laptop, ShieldCheck, Smartphone, Tablet, Zap } from 'lucide-react';
import React from 'react'
import BoutonPrincipal from '../layout/BoutonPrincipal';
import BoutonSecondaire from '../layout/BoutonSecondaire';
import Image from 'next/image';
import TitreDeSection from '../layout/TitreDeSection';
import Link from 'next/link';

const categories = [
    { name: "Smartphones", slug: "smartphones", icon: Smartphone },
    { name: "Ordinateurs", slug: "ordinateurs", icon: Laptop },
    { name: "Tablettes", slug: "tablettes", icon: Tablet },
    { name: "Audio", slug: "audio", icon: Headphones },
    { name: "Accessoires", slug: "accessoires", icon: Cable },
    { name: "Gaming", slug: "gaming", icon: Gamepad2 },
];

const heroImage = [
    {
        id: 1,
        img: '/img-1.jpg',
        nom: "Ordinateur Portable"
    },
    {
        id: 2,
        img: '/img-2.jpg',
        nom: "Airport"
    },
    {
        id: 3,
        img: '/img-3.jpg',
        nom: "Casque bluetooth"
    },
]

export default function HomeOne() {
    const produits = Produits.slice(0, 3)

    return (
        <>
            <section className='relative isolate overflow-hidden bg-blue-950'>
                <div className="absolute inset-0 -z-10 bg-linear-to-r from-blue-950 via-blue-950 to-yellow-500/70" />
                <div className="absolute -right-40 -top-40 -z-10 h-125 w-125 rounded-full bg-yellow-400/20 blur-[120px]" />
                <div className='w-full max-w-7xl min-h-120 mx-auto relative px-5 py-14 sm:px-8 lg:px-10'>
                    <div className='grid lg:grid-cols-2 gap-10 items-center'>
                        <div className='relative z-10 space-y-6'>
                            <span className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-xs font-black uppercase tracking-wide text-blue-900">
                                <Zap size={15} fill="currentColor" />
                                Votre boutique high-tech
                            </span>
                            <h1 className="max-w-2xl text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                                La technologie qui vous rapproche de{" "}
                                <span className="text-yellow-400">
                                    l'essentiel.
                                </span>
                            </h1>
                            <p className="max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
                                Découvrez des smartphones, ordinateurs et accessoires sélectionnés pour vous offrir plus de performance, plus de confort et un meilleur quotidien.
                            </p>
                            <div className='flex flex-wrap gap-3 items-center'>
                                <BoutonPrincipal
                                    nom='Découvrir la boutique'
                                    lien='/produits'
                                />
                                <BoutonSecondaire
                                    nom='Nos promotions'
                                    lien=''
                                />
                            </div>
                            <div className="flex flex-wrap items-center gap-5 pt-3 text-sm text-slate-300">
                                <span className="flex items-center gap-2">
                                    <ShieldCheck className="text-yellow-400" size={18} />
                                    Achat en confiance
                                </span>
                                <span className="flex items-center gap-2">
                                    <BadgeCheck className="text-yellow-400" size={18} />
                                    Qualité au rendez-vous
                                </span>
                            </div>
                        </div>

                        <div className='relative flex min-h-80 items-center justify-center'>
                            <div className="absolute h-72 w-72 rounded-full bg-yellow-400/20 blur-[90px]" />
                            <div className="relative z-10 grid w-full grid-cols-2 items-center gap-3">
                                {
                                    heroImage.map((item) => (
                                        <div
                                            key={item.id}
                                            className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl transition hover:-translate-y-2 ${
                                                item.id === 1
                                                    ? "col-span-2 mx-auto w-[75%]"
                                                    : "col-span-1 w-full"
                                                }
                                            `}
                                        >
                                            <div className={`relative ${item.id === 1 ? "h-48" : "h-32"}`}>
                                                <Image
                                                    src={item.img}
                                                    alt={item.nom}
                                                    fill
                                                    unoptimized
                                                    className="object-cover transition duration-500 group-hover:scale-110"
                                                    sizes="(max-width: 768px) 45vw, 300px"
                                                />
                                            </div>
                                        </div>
                                    ))
                                }
                            </div>
                            <div className="absolute right-0 top-3 z-20 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full border-4 border-white bg-yellow-400 text-center text-slate-950 shadow-xl sm:right-4">
                                <span className="text-xs text-blue-950 font-bold">ELECTRO</span>
                                <span className="text-xl text-blue-50 font-bold">SHOP</span>
                                <span className="text-[9px] font-bold">HIGH-TECH</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className='w-full min-h-10 px-5 py-10'>
                <div className='w-full max-w-7xl mx-auto relative'>
                    <div className='space-y-5'>
                        <TitreDeSection
                            grandTitre='Explorez nos catégories'
                            description="Tout ce qu'il vous faut, réuni au même endroit."
                            nomLien='Toute les catégories'
                            url='/categories'
                            // lien
                        />
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                            {categories.map(({ name, slug, icon: Icon }) => (
                                <Link
                                    key={slug}
                                    href={`/produits?categorie=${slug}`}
                                    className="group flex flex-col items-center justify-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg sm:p-6"
                                >
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-blue-800 transition group-hover:bg-yellow-400 group-hover:text-slate-950">
                                        <Icon size={30} strokeWidth={1.7} />
                                    </div>

                                    <div className="flex items-center gap-1 text-center text-sm font-bold text-blue-800">
                                        {name}
                                        <ChevronRight
                                            size={14}
                                            className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                                        />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
