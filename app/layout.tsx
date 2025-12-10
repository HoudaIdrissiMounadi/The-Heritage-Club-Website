// -----------------------------------------------------
// Imports des types, polices, analytics et styles globaux
// -----------------------------------------------------
import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Cormorant_Garamond } from "next/font/google" // Import des polices Google optimisées
import { Analytics } from "@vercel/analytics/next" // Suivi des visites du site
import "./globals.css" // Fichier CSS global (thème Tailwind)


// -----------------------------------------------------
// Chargement et configuration des polices Google
// Next.js génère automatiquement des classes optimisées
// -----------------------------------------------------
const _playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const _cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
})


// -----------------------------------------------------
// Metadata du site (SEO, titre, description, favicon)
// Next.js l’injecte automatiquement dans le <head>
// -----------------------------------------------------
export const metadata: Metadata = {
  title: "The Heritage Club | Société des Chevaux & Automobiles de Prestige",
  description:
    "Une société exclusive dédiée à l'élégance intemporelle des chevaux et des automobiles de prestige. Rejoignez les membres distingués de The Heritage Club.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
}


// -----------------------------------------------------
// RootLayout : structure HTML principale du site
// Tout le contenu de l’application passe par ce layout
// -----------------------------------------------------
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr"> {/* Définition de la langue du document */}
      <body className="font-sans antialiased"> {/* Style global du body */}
        {children} {/* Contenu de chaque page */}
        <Analytics /> {/* Activation des analytics Vercel */}
      </body>
    </html>
  )
}
