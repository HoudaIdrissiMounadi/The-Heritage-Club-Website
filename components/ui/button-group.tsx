// Indique que ce fichier est un composant React côté client (Next.js 13+)
'use client'

// Import de Slot pour gérer l'utilisation de composants enfants dynamiques
import { Slot } from '@radix-ui/react-slot'

// Import de cva pour gérer les variantes CSS et VariantProps pour typer les props
import { cva, type VariantProps } from 'class-variance-authority'

// Import d'une fonction utilitaire pour combiner les classes dynamiquement
import { cn } from '@/lib/utils'

// Import du composant Separator personnalisé (ligne ou séparation)
import { Separator } from '@/components/ui/separator'

/* Définition des variantes du ButtonGroup avec cva
   - On définit le style de base des groupes de boutons
   - On ajoute des classes conditionnelles selon l'orientation (horizontal ou vertical)
   - Cela permet de réutiliser facilement le composant avec différentes options */
const buttonGroupVariants = cva(
  "flex w-fit items-stretch [&>*]:focus-visible:z-10 [&>*]:focus-visible:relative [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1 has-[select[aria-hidden=true]:last-child]:[&>[data-slot=select-trigger]:last-of-type]:rounded-r-md has-[>[data-slot=button-group]]:gap-2",
  {
    variants: {
      orientation: {
        // Style si les boutons sont alignés horizontalement
        horizontal:
          '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none',
        // Style si les boutons sont alignés verticalement
        vertical:
          'flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none',
      },
    },
    defaultVariants: {
      orientation: 'horizontal', // Valeur par défaut
    },
  },
)

/* Composant ButtonGroup
   - Représente un groupe de boutons
   - Prend une orientation (horizontal ou vertical)
   - Applique les classes dynamiquement selon la variante */
function ButtonGroup({
  className,
  orientation,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof buttonGroupVariants>) {
  return (
    <div
      role="group" // Accessibilité : indique que ce div est un groupe de boutons
      data-slot="button-group" // Slot pour repérer le composant
      data-orientation={orientation} // Stocke l'orientation en data-attribute
      className={cn(buttonGroupVariants({ orientation }), className)} // Combine classes dynamiques et personnalisées
      {...props} // Passe les autres props HTML
    />
  )
}

/* Composant ButtonGroupText
   - Sert pour afficher du texte ou des éléments dans le groupe de boutons
   - Peut utiliser un composant enfant dynamique via asChild */
function ButtonGroupText({
  className,
  asChild = false, // Si true, le composant enfant est rendu à la place du div
  ...props
}: React.ComponentProps<'div'> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'div' // Choix du composant à rendre

  return (
    <Comp
      className={cn(
        "bg-muted flex items-center gap-2 rounded-md border px-4 text-sm font-medium shadow-xs [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props} // Passe toutes les props supplémentaires
    />
  )
}

/* Composant ButtonGroupSeparator
   - Ajoute une ligne de séparation entre les boutons
   - Peut être vertical ou horizontal selon l'orientation */
function ButtonGroupSeparator({
  className,
  orientation = 'vertical', // Par défaut vertical
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="button-group-separator" // Slot pour identifier le séparateur
      orientation={orientation} // Orientation du séparateur
      className={cn(
        'bg-input relative !m-0 self-stretch data-[orientation=vertical]:h-auto', // Classes CSS pour style et adaptation
        className
      )}
      {...props} // Passe les autres props
    />
  )
}

/* Export des composants et des variantes pour les utiliser ailleurs */
export {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupVariants,
}
