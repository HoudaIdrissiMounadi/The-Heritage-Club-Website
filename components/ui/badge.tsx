import * as React from 'react'
// ↑ Importation de React pour utiliser JSX et les types.

import { Slot } from '@radix-ui/react-slot'
// ↑ Slot permet de remplacer le composant parent par un autre (utile pour `asChild`).

import { cva, type VariantProps } from 'class-variance-authority'
// ↑ cva = outil permettant de générer des classes Tailwind dynamiques selon un thème ou variant.
//   VariantProps → type qui récupère automatiquement les variants définis dans cva.

import { cn } from '@/lib/utils'
// ↑ Fonction utilitaire pour fusionner proprement plusieurs classes Tailwind.

// -------------------------------------------------------------
// 🔵 Définition des variantes de style pour le Badge
// -------------------------------------------------------------

const badgeVariants = cva(
  // Classes par défaut appliquées à tous les badges
  'inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden',

  {
    // -----------------------------------------
    // 🟦 Variantes du badge (thèmes de couleur)
    // -----------------------------------------
    variants: {
      variant: {
        // 🟥 Badge principal
        default:
          'border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90',

        // 🟫 Badge secondaire
        secondary:
          'border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90',

        // 🔥 Badge destructif (alerte / danger)
        destructive:
          'border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',

        // ⚪ Badge outline (bordure, transparent)
        outline:
          'text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground',
      },
    },

    // Variant par défaut si l’utilisateur n’en donne pas
    defaultVariants: {
      variant: 'default',
    },
  },
)

// -------------------------------------------------------------
// 🟢 Composant Badge
// -------------------------------------------------------------

function Badge({
  className,   // Permet d’ajouter des classes personnalisées
  variant,     // Choix du style parmi les variants définis ci-dessus
  asChild = false, // Si true → remplace le <span> par un autre composant
  ...props     // Autres propriétés HTML (id, onClick, etc.)
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  
  // Si asChild = true → on utilise Slot
  // Cela permet de transformer le Badge en <a>, <button>, etc. tout en gardant les classes
  const Comp = asChild ? Slot : 'span'

  return (
    <Comp
      data-slot="badge" // Indication interne utilisée par shadcn/ui
      className={cn(badgeVariants({ variant }), className)}
      // ↑ Fusionne la classe générée par cva + les classes personnalisées

      {...props} // Transmission de toutes les autres propriétés
    />
  )
}

// Exportation
export { Badge, badgeVariants }
