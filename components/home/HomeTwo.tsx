import React from 'react'
import TitreDeSection from '../layout/TitreDeSection';
import { BadgeCheck, Headset, ShieldCheck, Truck } from 'lucide-react';

const brands = [
    "Apple",
    "Samsung",
    "HP",
    "Lenovo",
    "ASUS",
    "Huawei",
    "Xiaomi",
]

const benefits = [
    {
        title: "Livraison rapide",
        description: "Recevez vos produits partout au Cameroun.",
        icon: Truck,
    },
    {
        title: "Paiement sécurisé",
        description: "Achetez en toute confiance.",
        icon: ShieldCheck,
    },
    {
        title: "Support réactif",
        description: "Une équipe disponible pour vous accompagner.",
        icon: Headset,
    },
    {
        title: "Qualité garantie",
        description: "Des produits fiables et durables.",
        icon: BadgeCheck,
    },
];

export default function HomeTwo() {
    return (
        <>
            <section className='w-full px-5 py-10'>
                <div className='w-full max-w-7xl mx-auto relative'>
                    <div className='space-y-5'>
                        <TitreDeSection
                            grandTitre='Les marques que vous aimez'
                            description="Retrouvez les grandes références de la technologie."
                            nomLien=''
                            url=''
                        />
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                            {
                                brands.map((brand) => (
                                    <div
                                        key={brand}
                                        className="flex h-20 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 px-3 transition hover:border-yellow-400 hover:bg-yellow-50"
                                    >
                                        <span className="text-lg font-black tracking-tight text-blue-900">
                                            {brand}
                                        </span>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </section> 

            <section className='w-full min-h-10 px-5 py-10'>
                <div className='w-full max-w-7xl mx-auto relative'>
                    <div className='space-y-5'>
                        <TitreDeSection
                            grandTitre='Pourquoi choisir ElectroShop ?'
                            description="Bien plus qu'une boutique : une expérience pensée pour vous."
                            url=''
                            nomLien=''
                        />
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {
                                benefits.map(({ title, description, icon: Icon }) => (
                                    <div
                                        key={title}
                                        className="flex items-center gap-4 rounded-2xl bg-slate-50 p-5 transition hover:bg-yellow-50"
                                    >
                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-slate-950">
                                            <Icon size={25} />
                                        </div>
                                        <div>
                                            <h3 className="font-black text-slate-950">
                                                {title}
                                            </h3>
                                            <p className="mt-1 text-sm leading-relaxed text-slate-500">
                                                {description}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </section> 
        </>
    )
}
