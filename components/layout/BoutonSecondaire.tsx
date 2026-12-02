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
            className={`px-5 py-3 h-10 font-semibold tracking-tight bg-yellow-500 cursor-pointer group hover:bg-yellow-800 duration-500 transition`}
        >
            {nom} <ArrowRight size={17} className='transition-transform duration-500 group-hover:translate-x-1'/>
        </Button>
    )
}
