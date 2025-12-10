// -----------------------------------------------------
// Importation de toutes les sections du site
// Chaque composant correspond à une partie de la page d'accueil
// -----------------------------------------------------
import { Navbar } from "@/components/navbar"                    // Barre de navigation
import { Hero } from "@/components/hero"                        // Section Hero (intro principale)
import { About } from "@/components/about"                      // Section À propos
import { Gallery } from "@/components/gallery"                  // Galerie d’images
import { Services } from "@/components/services"                // Services / Prestations
import { Testimonials } from "@/components/testimonials"        // Témoignages clients
import { MembershipBenefits } from "@/components/membership-benefits" // Avantages d’adhésion
import { JoinClub } from "@/components/join-club"               // Section pour rejoindre le club
import { EventsCalendar } from "@/components/events-calendar"   // Calendrier des événements
import { ContactForm } from "@/components/contact-form"         // Formulaire de contact
import { Footer } from "@/components/footer"                    // Pied de page


// -----------------------------------------------------
// Page d'accueil du site (route "/")
// Cette fonction renvoie toute la structure de la page Home
// -----------------------------------------------------
export default function Home() {
  return (
    // "main" contient toutes les sections du site
    <main className="min-h-screen bg-background">
      
      <Navbar />                 {/* Navigation fixe en haut */}
      <Hero />                   {/* Grande section d’accueil */}
      <About />                  {/* Présentation du club */}
      <Gallery />                {/* Galerie : chevaux, voitures, événements */}
      <Services />               {/* Services exclusifs proposés */}
      <Testimonials />           {/* Avis et retours des membres */}
      <MembershipBenefits />     {/* Avantages d’adhésion */}
      <JoinClub />               {/* Appel à l’action : rejoindre le club */}
      <EventsCalendar />         {/* Événements et planning */}
      <ContactForm />            {/* Formulaire pour contacter le club */}
      <Footer />                 {/* Pied de page */}

    </main>
  )
}
