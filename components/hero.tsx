"use client"

import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image - using placeholder */}
      <div className="absolute inset-0">
        <img
          src="/luxury-vintage-car-and-elegant-horse-in-misty-esta.jpg"
          alt="Heritage Club - Luxury automobiles and horses"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <p className="text-primary tracking-[0.4em] uppercase text-sm mb-6">Bienvenue au</p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground mb-6 leading-tight text-balance">
          The Heritage Club
        </h1>
        <div className="w-24 h-px bg-primary mx-auto mb-6" />
        <p className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide mb-4">
          Horses & Luxury Automobiles Society
        </p>
        <p className="text-lg text-muted-foreground/80 max-w-2xl mx-auto mb-12 leading-relaxed">
          Une société exclusive dédiée à la célébration de l&apos;élégance intemporelle des chevaux et des automobiles
          de prestige.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#about"
            className="px-8 py-4 bg-primary text-primary-foreground tracking-widest uppercase text-sm hover:bg-primary/90 transition-colors"
          >
            Découvrir
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border border-primary text-primary tracking-widest uppercase text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Nous Rejoindre
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-primary" size={32} />
      </div>
    </section>
  )
}
