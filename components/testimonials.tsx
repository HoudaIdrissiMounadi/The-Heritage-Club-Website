"use client"

import { Quote, Star } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    id: 1,
    name: "Comte Philippe de Montfort",
    role: "Membre Fondateur",
    image: "/comte-philippe-aristocrat-portrait-elegant-suit.jpg",
    content:
      "The Heritage Club représente l'essence même de ce que devrait être un club privé. L'attention portée aux détails, la qualité des événements et la fraternité entre membres sont incomparables.",
    rating: 5,
  },
  {
    id: 2,
    name: "Lady Victoria Ashworth",
    role: "Membre Platine",
    image: "/lady-victoria-elegant-woman-portrait-pearls.jpg",
    content:
      "Depuis mon adhésion, j'ai découvert une communauté exceptionnelle de passionnés. Les rallyes automobiles et les concours équestres organisés sont d'une qualité remarquable.",
    rating: 5,
  },
  {
    id: 3,
    name: "Baron Henri de Castellane",
    role: "Membre Or",
    image: "/baron-henri-distinguished-gentleman-portrait.jpg",
    content:
      "Un havre de paix pour les amateurs d'excellence. La restauration de ma Bugatti Type 57 par les experts du club a dépassé toutes mes attentes.",
    rating: 5,
  },
  {
    id: 4,
    name: "Duchesse Marie-Élise",
    role: "Membre Diamant",
    image: "/duchesse-marie-elise-elegant-lady-portrait.jpg",
    content:
      "Les écuries du club sont absolument magnifiques. Mes Lipizzans n'ont jamais été aussi bien soignés. Une équipe dédiée et passionnée.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Témoignages</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-card-foreground mb-6">
            Ce Que Disent Nos Membres
          </h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-background p-8 border border-border relative group">
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20 group-hover:text-primary/40 transition-colors" />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/80 leading-relaxed mb-8 italic">&ldquo;{testimonial.content}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-serif text-lg text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-primary tracking-wide">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
