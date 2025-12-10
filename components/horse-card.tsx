"use client"

import { useState } from "react"

interface HorseCardProps {
  horse: {
    id: number
    name: string
    breed: string
    image: string
    description: string
  }
}

export function HorseCard({ horse }: HorseCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="group relative overflow-hidden bg-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={horse.image || "/placeholder.svg"}
          alt={horse.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? "scale-110" : "scale-100"
          }`}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <p className="text-primary text-sm tracking-wider mb-2">{horse.breed}</p>
        <h3 className="font-serif text-2xl text-foreground mb-2">{horse.name}</h3>
        <p className="text-muted-foreground text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {horse.description}
        </p>
      </div>
      <div className="absolute top-4 right-4 w-8 h-8 border border-primary/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-primary text-xs">+</span>
      </div>
    </div>
  )
}
