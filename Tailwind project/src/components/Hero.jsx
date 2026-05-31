import React from 'react'
import Button from './Button'

const Hero = () => {
    return (
        <section className="max-w-4xl mx-auto text-center px-4 py-20 md:py-32 flex flex-col items-center">
        
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-slate-900 tracking-tight leading-[1.15] md:leading-[1.1]">
                The Best Way To{' '}
                <span className="relative inline-block whitespace-nowrap">
                    <span className="absolute inset-0 bg-yellow-200 -rotate-1 rounded-xl transform scale-105 -z-10" />
                    <span className="relative text-slate-950 px-2">Review</span>
                </span>{' '}
                Creative Assets
            </h1>

        
            <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mt-6 mb-8 leading-relaxed">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sapiente quibusdam voluptatibus 
                quia sunt accusamus ducimus ex! Repellat eaque quas suscipit?
            </p>

            <div className="w-full sm:w-auto flex justify-center">
                <Button title="Join Subscription" />
            </div>

        </section>
    )
}

export default Hero