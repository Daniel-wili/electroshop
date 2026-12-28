"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "../ui/button"
import { Menu, ShoppingBag } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet"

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

export default function Navbar() {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10)
        window.addEventListener('scroll', onScroll, {passive: true})
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <nav 
            className={`
                w-full p-3 sticky top-0 right-0 left-0 z-50 transition duration-500 
                ${
                    scrolled ? 'backdrop-blur-md' : 'bg-yellow-50' 
                }
            `}
        >
            <div className="w-full flex items-center justify-between gap-5">
                <Link
                    href={`/`}
                    className="flex items-center gap-2"
                >
                    <img
                        src={`/favicon.png`}
                        alt="logo d'electroshop"
                        className="sm:rounded-md rounded-lg lg:w-10 lg:h-10 sm:w-17 sm:h-17 w-13 h-13"
                    />
                    <h4 className="lg:text-lg sm:text-4xl text-xl text-blue-950 font-bold">
                        Electro<br />
                        <span className="text-yellow-500">Shop</span>
                    </h4>
                </Link>

                <div className="lg:flex hidden items-center justify-between gap-3">
                    {
                        lienDeNavigation.map((item) => (
                            <Link
                                key={item.nom}
                                href={item.lien}
                                className={`
                                    font-semibold capitalize text-lg
                                    ${
                                        scrolled ? 'text-yellow-400' : 'text-blue-950'
                                    }
                                `}
                            >
                                {item.nom}
                            </Link>
                        ))
                    }
                </div>

                <div className="flex items-center gap-4">
                    <Button 
                        className={`bg-blue-950 text-yellow-500 cursor-pointer w-9 h-9`}
                        onClick={() => router.push('/produits')}
                    >
                        <ShoppingBag/>
                    </Button>

                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger className={`lg:hidden`}>
                            <Menu className="bg-blue-950 text-yellow-500 p-1.5 rounded-sm w-9 h-9"/>
                        </SheetTrigger>
                        <SheetContent className={`py-10 pl-5 capitalize text-yellow-600`}>
                            <ul className="space-y-5">
                                {
                                    lienDeNavigation.map((item) => (
                                        <li
                                            key={item.nom}
                                            onClick={() => setOpen(false)}
                                            className="text-lg font-semibold"
                                        >
                                            <Link href={item.lien}>
                                                {item.nom}
                                            </Link>
                                        </li>
                                    ))
                                }
                            </ul>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    )
}
