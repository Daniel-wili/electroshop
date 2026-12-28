"use client"
import { useRouter } from 'next/navigation'
import { Button } from '../ui/button'
import { ArrowRight } from 'lucide-react'

export default function BoutonSecondaire(
    {nom, lien} : {nom: string, lien: string}
) {
    const router = useRouter()

    return (
        <Button
            onClick={() => router.push(lien)}
            className={`px-5 py-3 h-10 font-semibold tracking-tight cursor-pointer group hover:bg-blue-800 duration-500 transition hover:text-blue-50`}
            variant={`secondary`}
        >
            {nom} <ArrowRight size={17} className='transition-transform duration-500 group-hover:translate-x-1'/>
        </Button>
    )
}
