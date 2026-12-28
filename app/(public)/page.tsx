"use client"

import HomeOne from '@/components/home/HomeOne'
import HomeTwo from '@/components/home/HomeTwo'
import BoutonPrincipal from '@/components/layout/BoutonPrincipal'
import TitreDeSection from '@/components/layout/TitreDeSection'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Produits } from '@/constant/data'
import { ArrowRight, Heart, ShoppingCart, Zap } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'

const formatPrice = (price: number) => new Intl.NumberFormat("fr-FR").format(price) + " FCFA"

export default function PageAccueil() {
    const produit = Produits.slice(0, 4)
    const [favorites, setFavorites] = useState<string[]>([])

    const toggleClick = (id: string) => {
        setFavorites((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])
    }

    return (
        <main className='w-full'>
            <HomeOne/>

            <section className='w-full min-h-10 px-5 py-10 bg-blue-50'>
                <div className='max-w-7xl mx-auto w-full relative'>
                    <div className='space-y-5'>
                        <TitreDeSection
                            grandTitre='Nos produits incontournables'
                            description="Découvrez les équipements qui méritent votre attention."
                            lien
                            nomLien='Voir toute la boutique'
                            url='/produits'
                        />
                        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
                            {
                                produit.map((item) => (
                                    <Card key={item.id} className='group relative'>
                                        <Image
                                            src={item.coverImage}
                                            alt={item.name}
                                            width={1024}
                                            height={1024}
                                            className='object-cover aspect-video group-hover:scale-110 transition duration-500'
                                        />
                                        <Button
                                            type="button"
                                            aria-label="Ajouter aux favoris"
                                            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center cursor-pointer rounded-full bg-white shadow-sm transition hover:bg-yellow-400"
                                            variant={`secondary`}
                                            onClick={() => toggleClick(item.id)}
                                        >
                                            <Heart 
                                                size={18} 
                                                className={`
                                                    transition-all duration-500
                                                    ${
                                                        favorites.includes(item.id) ? 'fill-red-500 text-red-500' : ''
                                                    }
                                                `}
                                            />
                                        </Button>
                                        <CardHeader>
                                            <CardTitle className='font-bold text-lg'>{item.name}</CardTitle>
                                            <CardDescription>
                                                {
                                                    item.description.length > 60 ? `${item.description.slice(0, 60)}...` : `${item.description}`
                                                }
                                            </CardDescription>
                                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                                <span className="text-lg font-black text-yellow-700">
                                                    {formatPrice(item.price)}
                                                </span>
                                                {item.oldPrice && (
                                                    <span className="text-xs text-slate-400 line-through">
                                                        {formatPrice(item.oldPrice)}
                                                    </span>
                                                )}
                                            </div>
                                            <Link
                                                href={`/produits/${item.slug}`}
                                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-400 py-3 text-sm font-black text-slate-950 transition hover:bg-yellow-300"
                                            >
                                                <ShoppingCart size={17} />
                                                Découvrir ce produit
                                            </Link>
                                        </CardHeader>
                                    </Card>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </section>

            <section className="px-5 py-10 w-full">
                <div className='relative isolate overflow-hidden rounded-3xl bg-blue-950 px-6 py-12 sm:px-10 lg:px-14'>
                    <div className="absolute inset-0 -z-10 bg-linear-to-r from-blue-950 via-slate-900 to-yellow-500/80" />
                    <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full bg-yellow-400/30 blur-[100px]" />
                    <div className='grid items-center gap-8 lg:grid-cols-2'>
                        <div className="space-y-5">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400 text-slate-950">
                                <Zap size={30} fill="currentColor" />
                            </div>
                            <h2 className="max-w-lg text-3xl font-black leading-tight text-white sm:text-4xl">
                                Faites-vous plaisir avec{" "}
                                <span className="text-yellow-400">
                                    nos offres !
                                </span>
                            </h2>
                            <p className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
                                Le moment idéal pour renouveler vos équipements
                                et découvrir de nouvelles technologies.
                            </p>
                            <BoutonPrincipal
                                nom='Profiter des offres'
                                lien=''
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            {
                                produit.slice(0, 3).map((product) => (
                                    <Link
                                        key={product.id}
                                        href={`/produits/${product.slug}`}
                                        className="relative flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-white p-3 transition hover:-translate-y-2 sm:h-48"
                                    >
                                        <Image
                                            src={product.coverImage}
                                            alt={product.name}
                                            fill
                                            unoptimized
                                            className="object-cover aspect-video"
                                            sizes="180px"
                                        />
                                    </Link>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </section>

            <HomeTwo/>
        </main>
    )
}
