import { Crown, Car, Users, Calendar } from "lucide-react"

const services = [
  {
    icon: Crown,
    title: "Adhésion Exclusive",
    description: "Rejoignez une communauté de passionnés partageant les mêmes valeurs d'excellence et de raffinement.",
  },
  {
    icon: Car,
    title: "Rallyes & Concours",
    description: "Participez à des événements prestigieux mettant en valeur les plus belles automobiles de collection.",
  },
  {
    icon: Users,
    title: "Événements Équestres",
    description: "Découvrez nos compétitions et présentations célébrant la noblesse du monde équestre.",
  },
  {
    icon: Calendar,
    title: "Soirées Privées",
    description: "Accédez à des réceptions exclusives dans les plus beaux domaines et châteaux.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary tracking-[0.3em] uppercase text-sm mb-4">Privilèges</p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">Nos Services</h2>
          <div className="w-16 h-px bg-primary mx-auto" />
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group text-center p-8 border border-border hover:border-primary transition-colors duration-300"
            >
              <div className="w-16 h-16 mx-auto mb-6 border border-primary/50 flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-xl text-foreground mb-4">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mt-24 text-center max-w-3xl mx-auto">
          <blockquote className="font-serif text-2xl md:text-3xl text-foreground/90 italic leading-relaxed">
            &ldquo;L&apos;élégance est la seule beauté qui ne se fane jamais.&rdquo;
          </blockquote>
          <p className="text-primary mt-6 tracking-widest uppercase text-sm">— Audrey Hepburn</p>
        </div>
      </div>
    </section>
  )
}
