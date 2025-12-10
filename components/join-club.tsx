import { Check } from "lucide-react"
import Link from "next/link"

const membershipTiers = [
  {
    name: "Classique",
    price: "2 500",
    period: "/ an",
    description: "Pour les passionnés débutant leur collection",
    features: [
      "Accès aux événements mensuels",
      "Newsletter exclusive",
      "Réductions partenaires 10%",
      "Accès au réseau membres",
      "1 invité par événement",
    ],
    featured: false,
  },
  {
    name: "Prestige",
    price: "7 500",
    period: "/ an",
    description: "Pour les collectionneurs confirmés",
    features: [
      "Tous les avantages Classique",
      "Conciergerie dédiée",
      "Garage sécurisé (1 véhicule)",
      "Accès aux rallyes privés",
      "3 invités par événement",
      "Réductions partenaires 25%",
    ],
    featured: true,
  },
  {
    name: "Élite",
    price: "25 000",
    period: "/ an",
    description: "Pour les grands collectionneurs",
    features: [
      "Tous les avantages Prestige",
      "Garage sécurisé illimité",
      "Écurie privée (2 boxes)",
      "Événements sur mesure",
      "Invités illimités",
      "Service VIP mondial",
      "Accès conseil d'administration",
    ],
    featured: false,
  },
]

export function JoinClub() {
  return (
    <section id="membership" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Adhésion</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-card-foreground mb-6">
            Rejoignez The Heritage Club
          </h2>
          <div className="w-16 h-px bg-primary mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Choisissez le niveau d&apos;adhésion qui correspond à vos aspirations et rejoignez notre communauté
            d&apos;exception.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {membershipTiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative p-8 border transition-all duration-300 ${
                tier.featured
                  ? "bg-accent text-accent-foreground border-primary scale-105 shadow-2xl"
                  : "bg-background border-border hover:border-primary"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs tracking-widest uppercase">
                  Populaire
                </div>
              )}

              <div className="text-center mb-8">
                <h3
                  className={`font-serif text-2xl mb-2 ${tier.featured ? "text-accent-foreground" : "text-foreground"}`}
                >
                  {tier.name}
                </h3>
                <p className={`text-sm mb-4 ${tier.featured ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                  {tier.description}
                </p>
                <div className="flex items-baseline justify-center">
                  <span
                    className={`font-serif text-5xl ${tier.featured ? "text-accent-foreground" : "text-foreground"}`}
                  >
                    {tier.price}€
                  </span>
                  <span className={`ml-1 ${tier.featured ? "text-accent-foreground/70" : "text-muted-foreground"}`}>
                    {tier.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check
                      className={`w-5 h-5 mt-0.5 flex-shrink-0 ${tier.featured ? "text-primary" : "text-primary"}`}
                    />
                    <span
                      className={`text-sm ${tier.featured ? "text-accent-foreground/90" : "text-muted-foreground"}`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className={`block w-full py-3 text-center tracking-widest uppercase text-sm transition-colors ${
                  tier.featured
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                Postuler
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
