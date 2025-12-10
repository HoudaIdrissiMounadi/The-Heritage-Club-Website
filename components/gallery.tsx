"use client"

import { useState } from "react"
import { CarCard } from "./car-card"
import { HorseCard } from "./horse-card"

const cars = [
  {
    id: 1,
    name: "Bentley Continental",
    year: 1955,
    image: "/vintage-1955-bentley-continental-classic-car-elega.jpg",
    description: "Un chef-d'œuvre de l'ingénierie britannique",
  },
  {
    id: 2,
    name: "Ferrari 250 GTO",
    year: 1962,
    image: "/red-ferrari-250-gto-1962-classic-car-racing-herita.jpg",
    description: "L'icône ultime du sport automobile",
  },
  {
    id: 3,
    name: "Aston Martin DB5",
    year: 1964,
    image: "/silver-aston-martin-db5-1964-classic-car-james-bon.jpg",
    description: "L'élégance britannique incarnée",
  },
  {
    id: 4,
    name: "Mercedes-Benz 300SL",
    year: 1954,
    image: "/mercedes-benz-300sl-gullwing-1954-silver-classic.jpg",
    description: "Les ailes de mouette légendaires",
  },
  {
    id: 5,
    name: "Jaguar E-Type",
    year: 1961,
    image: "/jaguar-e-type-1961-british-racing-green-convertibl.jpg",
    description: "La plus belle voiture jamais conçue",
  },
  {
    id: 6,
    name: "Porsche 911",
    year: 1964,
    image: "/porsche-911-1964-classic-silver-german-sports-car.jpg",
    description: "L'icône intemporelle de Stuttgart",
  },
  {
    id: 7,
    name: "Rolls-Royce Silver Cloud",
    year: 1955,
    image: "/rolls-royce-silver-cloud-1955-luxury-classic-black.jpg",
    description: "Le summum du luxe britannique",
  },
  {
    id: 8,
    name: "Bugatti Type 57",
    year: 1936,
    image: "/bugatti-type-57-1936-blue-vintage-french-luxury.jpg",
    description: "L'art automobile français",
  },
  {
    id: 9,
    name: "Alfa Romeo 8C",
    year: 1938,
    image: "/alfa-romeo-8c-1938-red-italian-racing-classic.jpg",
    description: "La passion italienne",
  },
]

const horses = [
  {
    id: 1,
    name: "Pur-Sang Anglais",
    breed: "Thoroughbred",
    image: "/majestic-thoroughbred-horse-black-coat-elegant-pos.jpg",
    description: "Noblesse et puissance réunies",
  },
  {
    id: 2,
    name: "Frison",
    breed: "Friesian",
    image: "/black-friesian-horse-flowing-mane-majestic-elegant.jpg",
    description: "La grâce à l'état pur",
  },
  {
    id: 3,
    name: "Lipizzan",
    breed: "Lipizzan",
    image: "/white-lipizzan-horse-classical-dressage-elegant-no.jpg",
    description: "L'art équestre personnifié",
  },
  {
    id: 4,
    name: "Andalou",
    breed: "Andalusian",
    image: "/grey-andalusian-horse-spanish-noble-elegant-flowin.jpg",
    description: "La fierté espagnole",
  },
  {
    id: 5,
    name: "Arabe",
    breed: "Arabian",
    image: "/arabian-horse-chestnut-elegant-desert-noble-stalli.jpg",
    description: "L'élégance du désert",
  },
  {
    id: 6,
    name: "Hanovrien",
    breed: "Hanoverian",
    image: "/hanoverian-horse-bay-dressage-competition-elegant-.jpg",
    description: "Excellence en dressage",
  },
  {
    id: 7,
    name: "Lusitanien",
    breed: "Lusitano",
    image: "/lusitano-horse-grey-portuguese-classical-dressage.jpg",
    description: "La tradition portugaise",
  },
  {
    id: 8,
    name: "Selle Français",
    breed: "Selle Français",
    image: "/selle-francais-horse-bay-jumping-competition-athlet.jpg",
    description: "Champion de saut d'obstacles",
  },
  {
    id: 9,
    name: "Trakehner",
    breed: "Trakehner",
    image: "/trakehner-horse-dark-bay-elegant-german-warmblood.jpg",
    description: "La noblesse prussienne",
  },
]

export function Gallery() {
  const [activeTab, setActiveTab] = useState<"cars" | "horses">("cars")

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Collection</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">Notre Galerie</h2>
          <div className="w-16 h-px bg-primary mx-auto mb-12" />

          {/* Tabs */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveTab("cars")}
              className={`px-8 py-3 tracking-widest uppercase text-sm transition-colors ${
                activeTab === "cars"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              Automobiles
            </button>
            <button
              onClick={() => setActiveTab("horses")}
              className={`px-8 py-3 tracking-widest uppercase text-sm transition-colors ${
                activeTab === "horses"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
            >
              Chevaux
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeTab === "cars"
            ? cars.map((car) => <CarCard key={car.id} car={car} />)
            : horses.map((horse) => <HorseCard key={horse.id} horse={horse} />)}
        </div>
      </div>
    </section>
  )
}
 