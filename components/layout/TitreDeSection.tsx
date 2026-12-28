import React from 'react'
import BoutonPrincipal from './BoutonPrincipal'

export default function TitreDeSection(
    {
        grandTitre, description, center, lien, nomLien, url, color
    } :
    {
        grandTitre: string,
        description?: string,
        center?: boolean
        lien?: boolean,
        nomLien: string
        url:string
        color?: boolean
    }
) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div className={`max-w-2xl space-y-2 ${center ? 'text-center' : ''}`}>
                <div className='flex items-center gap-4'>
                    <span className={`h-8 w-1.5 rounded-full bg-yellow-500 ${center ? 'hidden' : ''}`}/>
                    <h2 className='text-2xl font-black tracking-tight text-blue-900 sm:text-3xl'>
                        {grandTitre}
                    </h2>
                </div>
                <p className="text-sm text-slate-500 sm:text-base">
                    {description}
                </p>
            </div>
            {
                lien && <BoutonPrincipal lien={url} nom={nomLien} blue={color}/>
            }
        </div>
    )
}
