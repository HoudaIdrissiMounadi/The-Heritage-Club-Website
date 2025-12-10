// On importe React (nécessaire quand on utilise JSX)
import * as React from 'react'

// On importe cva = "class variance authority"
// → permet de créer des variantes de classes (ex : default / destructive)
import { cva, type VariantProps } from 'class-variance-authority'

// Fonction utilitaire "cn" pour fusionner des classes Tailwind proprement
import { cn } from '@/lib/utils'


/* -------------------------------------------------------
   🎨 Définition des variantes de style pour le composant Alert
   ------------------------------------------------------- */

const alertVariants = cva(
  // Classes appliquées par défaut au composant Alert :
  // - relative → position relative
  // - w-full → largeur totale
  // - rounded-lg → coins arrondis
  // - border → bordure
  // - px-4 py-3 → padding interne
  // - text-sm → petite taille de texte
  // - grid → grille CSS (2 colonnes si une icône est présente)
  // - has-[>svg] → si un SVG (icône) est présent → active une structure spécifique
  'relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current',
  {
    // Définition des types de variantes
    variants: {
      variant: {
        // Variante normale → style neutre
        default: 'bg-card text-card-foreground',

        // Variante destructive (erreur, danger)
        // - text-destructive → texte rouge
        // - bg-card → fond de carte
        // - *:data-[slot=alert-description] → si description, texte légèrement atténué
        destructive:
          'text-destructive bg-card [&>svg]:text-current *:data-[slot=alert-description]:text-destructive/90',
      },
    },

    // Variante utilisée si rien n'est précisé
    defaultVariants: {
      variant: 'default',
    },
  },
)


/* -------------------------------------------------------
   🟦 Composant principal <Alert>
   ------------------------------------------------------- */

function Alert({
  className, // classes personnalisées ajoutées par l’utilisateur
  variant,   // variante choisie ("default" ou "destructive")
  ...props   // autres propriétés HTML
}: React.ComponentProps<'div'> & VariantProps<typeof alertVariants>) {

  return (
    <div
      data-slot="alert"       // attribut interne utilisé par shadcn/ui
      role="alert"            // accessibilité → indique qu’il s’agit d’une alerte
      className={cn(          // fonction cn → fusionne proprement les classes
        alertVariants({ variant }), // applique le style selon la variante
        className              // ajoute les classes personnalisées
      )}
      {...props}              // applique les props HTML supplémentaires
    />
  )
}


/* -------------------------------------------------------
   🟨 <AlertTitle> — Le titre de l’alerte
   ------------------------------------------------------- */

function AlertTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        // col-start-2 → commence dans la 2ᵉ colonne (car 1ʳᵉ colonne réservée à l’icône)
        // line-clamp-1 → titre sur 1 seule ligne
        // min-h-4 → hauteur minimale
        // font-medium → poids moyen
        // tracking-tight → lettres rapprochées
        'col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight',
        className
      )}
      {...props}
    />
  )
}


/* -------------------------------------------------------
   🟩 <AlertDescription> — Le texte descriptif de l’alerte
   ------------------------------------------------------- */

function AlertDescription({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        // text-muted-foreground → texte légèrement grisé
        // col-start-2 → dans la 2ᵉ colonne
        // grid → permet l’empilement d’éléments
        // gap-1 → espace vertical entre les lignes
        // text-sm → petit texte
        // [&_p]:leading-relaxed → les <p> ont un espacement confortable
        'text-muted-foreground col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed',
        className
      )}
      {...props}
    />
  )
}


/* -------------------------------------------------------
   Export des composants
   ------------------------------------------------------- */
export { Alert, AlertTitle, AlertDescription }
