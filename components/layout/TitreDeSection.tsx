import React from 'react'

export default function TitreDeSection(
    {petitTitre, grandTitre, description} :
    {
        petitTitre?: string,
        grandTitre: string,
        description?: string
    }
) {
    return (
        <div className='max-w-2xl'>
            <span className='text-yellow-600'>{petitTitre}</span>
            <h2 className='text-blue-900'>{grandTitre}</h2>
            <p className='text-muted-foreground'>{description}</p>
        </div>
    )
}
