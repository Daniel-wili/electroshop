'use client'

import { Bus, Headset, ShieldCheck, Zap } from "lucide-react"
import Link from "next/link"
import { Separator } from "../ui/separator"

const lienDeNavigation = [
    {
        nom: "accueil",
        lien: '/'
    },
    {
        nom: "à propos",
        lien: "/a-propos"
    },
    {
        nom: "boutique",
        lien: "/produits"
    },
    {
        nom: "contact",
        lien: "/contact"
    }
]

const socialLinks = [
    {
        label: "GitHub",
        href: "https://github.com/daniel-wili",
        icon: (
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/daniel-iroume-a36687395?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        icon: (
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/share/1Fv5V7ez5t/",
        icon: (
            <svg className="w-7 h-7" viewBox="0 0 24 24" role="img" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
        ),
    },
]

const engagement = [
    {
        title: "Produits sélectionnés",
        icon: <ShieldCheck/>
    },
    {
        title: "Livraison",
        icon: <Bus/>
    },
    {
        title: "Assistance client",
        icon: <Headset/>
    }
]

export default function Footer() {
    const date = new Date().getFullYear()
    return (
        <footer className="w-full p-5 bg-[#0c0436] text-slate-50">
            <div className="w-full max-w-7xl mx-auto relative space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    <div className="space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg p-1 w-10 h-10 flex items-center justify-center bg-yellow-400 text-blue-900">
                                <Zap/>
                            </div>
                            <h4 className="text-blue-50 font-semibold tracking-tight text-2xl">
                                Electro<span className="text-yellow-400">Shop</span>
                            </h4>
                        </div>
                        <p>
                            Votre boutique de référence pour découvrir et acheter vos équipements électroniques au meilleur rapport qualité-prix.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <h3 className="font-semibold text-yellow-400">Navigation</h3>
                        <ul className="space-y-3">
                            {
                                lienDeNavigation.map((item) => (
                                    <li key={item.nom}>
                                        <Link href={item.lien} className="flex items-center gap-3 capitalize">
                                            <span className="w-1.5 h-1.5 bg-slate-50 rounded-full"/>
                                            {item.nom}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    <div className="space-y-3">
                        <h3 className="font-semibold text-yellow-400">Nos engagements</h3>
                        <ul className="space-y-4">
                            {
                                engagement.map((item) => (
                                    <li key={item.title} className="flex items-center gap-3">
                                        <span className="text-yellow-400">{item.icon}</span>
                                        {item.title}
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    <div className="space-y-3">
                        <h3 className="font-semibold text-yellow-400">Suivez-nous</h3>
                        <div className="flex items-center gap-5">
                            {
                                socialLinks.map((item) => (
                                    <Link 
                                        key={item.label} 
                                        href={item.href}
                                        className="group hover:-translate-y-1 duration-500 transition"
                                    >
                                        <div className="group-hover:text-yellow-400 transition duration-500">
                                            {item.icon}
                                        </div>
                                    </Link>
                                ))
                            }
                        </div>
                    </div>
                </div>
                <Separator/>
                <p className="text-center">
                    <Link href={`https://portofoliodanieliroume.vercel.app/`}>
                        &copy; {date} ElectroShop. Tous droits réservés.
                    </Link>
                </p>
            </div>
        </footer>
    )
}
