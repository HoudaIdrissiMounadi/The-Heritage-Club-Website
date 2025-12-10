"use client"

import { Calendar, MapPin, Clock, Users } from "lucide-react"
import Image from "next/image"

const events = [
  {
    id: 1,
    title: "Rallye des Châteaux de la Loire",
    date: "15 Mars 2025",
    time: "09:00",
    location: "Château de Chambord",
    category: "Automobile",
    spots: 24,
    image: "/event-rallye-chateaux-loire-vintage-cars-castle.jpg",
  },
  {
    id: 2,
    title: "Concours d'Élégance Équestre",
    date: "28 Mars 2025",
    time: "14:00",
    location: "Domaine de Chantilly",
    category: "Équestre",
    spots: 50,
    image: "/event-concours-elegance-equestre-dressage-horses.jpg",
  },
  {
    id: 3,
    title: "Gala Annuel - Soirée de Printemps",
    date: "12 Avril 2025",
    time: "19:30",
    location: "Hôtel Ritz Paris",
    category: "Gala",
    spots: 120,
    image: "/event-gala-annuel-ritz-paris-elegant-ballroom.jpg",
  },
  {
    id: 4,
    title: "Tour de Provence Automobile",
    date: "3-5 Mai 2025",
    time: "08:00",
    location: "Nice - Saint-Tropez",
    category: "Automobile",
    spots: 30,
    image: "/event-tour-provence-classic-cars-coastal-road.jpg",
  },
  {
    id: 5,
    title: "Journée Portes Ouvertes Écuries",
    date: "18 Mai 2025",
    time: "10:00",
    location: "Écuries du Club, Normandie",
    category: "Équestre",
    spots: 80,
    image: "/event-portes-ouvertes-ecuries-normandie-stables.jpg",
  },
  {
    id: 6,
    title: "Enchères Collection Prestige",
    date: "7 Juin 2025",
    time: "15:00",
    location: "Salon des Arts, Paris",
    category: "Vente",
    spots: 200,
    image: "/event-encheres-prestige-auction-vintage-car.jpg",
  },
]

const categoryColors: Record<string, string> = {
  Automobile: "bg-primary text-primary-foreground",
  Équestre: "bg-accent text-accent-foreground",
  Gala: "bg-secondary text-secondary-foreground",
  Vente: "bg-muted text-foreground",
}

export function EventsCalendar() {
  return (
    <section id="events" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Agenda</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Calendrier des Événements
          </h2>
          <div className="w-16 h-px bg-primary mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Découvrez nos prochains événements exclusifs réservés aux membres du Heritage Club.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="group bg-card border border-border overflow-hidden hover:border-primary transition-all duration-300"
            >
              {/* Event Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className={`absolute top-4 left-4 px-3 py-1 text-xs tracking-widest uppercase ${categoryColors[event.category]}`}
                >
                  {event.category}
                </div>
              </div>

              {/* Event Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl text-card-foreground mb-4 group-hover:text-primary transition-colors">
                  {event.title}
                </h3>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{event.spots} places disponibles</span>
                  </div>
                </div>

                <button className="w-full py-2 border border-primary text-primary text-sm tracking-widest uppercase hover:bg-primary hover:text-primary-foreground transition-colors">
                  Réserver
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
