"use client"
import { useRouter } from 'next/navigation'
import { Button } from '../ui/button'
import { ArrowRight } from 'lucide-react'

export default function BoutonPrincipal(
    {nom, lien, blue} : {nom: string, lien: string, blue?: boolean}
) {
    const router = useRouter()

    return (
        <Button
            onClick={() => router.push(lien)}
            className={`px-5 py-3 h-10 font-semibold tracking-tight ${blue ? 'bg-blue-950 hover:bg-blue-800 text-blue-50' : 'bg-yellow-400 text-blue-950 hover:text-blue-700 hover:bg-yellow-600'} cursor-pointer group duration-500 transition`}
        >
            {nom} <ArrowRight size={17} className='transition-transform duration-500 group-hover:translate-x-1'/>
        </Button>
    )
}
