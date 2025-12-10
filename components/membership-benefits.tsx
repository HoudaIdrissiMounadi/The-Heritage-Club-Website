import { Crown, Shield, Star, Users, Car, Sparkles, Calendar, Gift } from "lucide-react"

const benefits = [
  {
    icon: Crown,
    title: "Accès Exclusif",
    description: "Entrée aux événements privés et aux installations réservées aux membres du club.",
  },
  {
    icon: Shield,
    title: "Assurance Premium",
    description: "Couverture complète pour vos véhicules de collection et chevaux de prestige.",
  },
  {
    icon: Star,
    title: "Conciergerie Dédiée",
    description: "Service personnalisé 24/7 pour tous vos besoins liés au club.",
  },
  {
    icon: Users,
    title: "Réseau Privilégié",
    description: "Connexions avec des collectionneurs et passionnés du monde entier.",
  },
  {
    icon: Car,
    title: "Garage Sécurisé",
    description: "Stockage climatisé et sécurisé pour vos automobiles de collection.",
  },
  {
    icon: Sparkles,
    title: "Restauration Expert",
    description: "Accès aux meilleurs artisans pour la restauration de vos trésors.",
  },
  {
    icon: Calendar,
    title: "Événements Mensuels",
    description: "Rallyes, concours d'élégance et soirées de gala exclusives.",
  },
  {
    icon: Gift,
    title: "Avantages Partenaires",
    description: "Réductions chez nos partenaires de luxe : hôtels, restaurants, boutiques.",
  },
]

export function MembershipBenefits() {
  return (
    <section id="benefits" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Privilèges</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">Avantages Membres</h2>
          <div className="w-16 h-px bg-primary mx-auto mb-8" />
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Rejoindre The Heritage Club, c&apos;est accéder à un monde d&apos;avantages exclusifs conçus pour les
            passionnés les plus exigeants.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-6 bg-card border border-border hover:border-primary transition-all duration-300"
            >
              <div className="w-12 h-12 mb-4 flex items-center justify-center bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-serif text-xl text-card-foreground mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
