// Import de React pour créer des composants
import * as React from 'react'

// Import de Slot pour remplacer le composant par un enfant tout en gardant les styles
import { Slot } from '@radix-ui/react-slot'

// Import de cva pour gérer les variantes CSS dynamiques et VariantProps pour typer les props
import { cva, type VariantProps } from 'class-variance-authority'

// Import de la fonction utilitaire cn pour combiner plusieurs classes dynamiquement
import { cn } from '@/lib/utils'

/* Définition des variantes de style du composant Button avec cva
   - On définit les styles de base
   - On crée plusieurs variantes : variant (couleur/fond) et size (taille)
   - Chaque variante peut être utilisée facilement via props */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        // Variante par défaut (bouton principal)
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        // Variante destructrice (bouton rouge pour supprimer)
        destructive:
          'bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60',
        // Variante outline (bordure seulement)
        outline:
          'border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
        // Variante secondaire (bouton gris ou secondaire)
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        // Variante ghost (bouton transparent)
        ghost:
          'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
        // Variante lien (texte souligné, style link)
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        // Taille par défaut
        default: 'h-9 px-4 py-2 has-[>svg]:px-3',
        // Petite taille
        sm: 'h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5',
        // Grande taille
        lg: 'h-10 rounded-md px-6 has-[>svg]:px-4',
        // Bouton icône carré
        icon: 'size-9',
        // Petite icône
        'icon-sm': 'size-8',
        // Grande icône
        'icon-lg': 'size-10',
      },
    },
    // Valeurs par défaut si props non fournies
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

/* Composant Button
   - Représente un bouton réutilisable avec plusieurs variantes
   - Peut rendre un enfant personnalisé à la place d'un <button> via asChild */
function Button({
  className, // Classes supplémentaires
  variant,   // Variante de style (default, destructive, outline…)
  size,      // Taille du bouton
  asChild = false, // Si true, remplace le bouton par un enfant
  ...props   // Toutes les autres props HTML du bouton
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  
  // Choix du composant à rendre : soit le Slot (enfant), soit un <button>
  const Comp = asChild ? Slot : 'button'

  return (
    <Comp
      data-slot="button" // Slot pour identifier le bouton
      className={cn(buttonVariants({ variant, size, className }))} // Combine les classes dynamiques et personnalisées
      {...props} // Passe toutes les autres props
    />
  )
}

// Export du composant Button et des variantes pour utilisation dans d'autres fichiers
export { Button, buttonVariants }
