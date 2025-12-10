// Import de cva (Class Variance Authority) - bibliothèque pour gérer les variants de classes CSS
// Import du type VariantProps pour typer les variants
import { cva, type VariantProps } from 'class-variance-authority'

// Import de la fonction utilitaire pour fusionner les classes CSS
import { cn } from '@/lib/utils'

// ========== Composant Empty (conteneur principal de l'état vide) ==========
function Empty({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty"
      className={cn(
        // Classes :
        // - flex : disposition flexible
        // - min-w-0 : largeur minimum 0 (permet le shrinking)
        // - flex-1 : prend tout l'espace disponible
        // - flex-col : disposition verticale
        // - items-center : centre horizontalement
        // - justify-center : centre verticalement
        // - gap-6 : espacement de 1.5rem entre les enfants
        // - rounded-lg : coins arrondis larges
        // - border-dashed : bordure en pointillés
        // - p-6 : padding de 1.5rem
        // - text-center : texte centré
        // - text-balance : équilibre les lignes de texte (CSS moderne)
        // - md:p-12 : padding de 3rem sur écran moyen+
        'flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border-dashed p-6 text-center text-balance md:p-12',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant EmptyHeader (en-tête de l'état vide) ==========
function EmptyHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        // Classes :
        // - flex : disposition flexible
        // - max-w-sm : largeur max de 24rem
        // - flex-col : disposition verticale
        // - items-center : centre horizontalement
        // - gap-2 : espacement de 0.5rem entre les enfants
        // - text-center : texte centré
        'flex max-w-sm flex-col items-center gap-2 text-center',
        className,
      )}
      {...props}
    />
  )
}

// ========== Variants pour EmptyMedia (icône/média) ==========
// cva définit les variants possibles pour le composant EmptyMedia
const emptyMediaVariants = cva(
  // Classes de base (toujours appliquées) :
  // - flex : disposition flexible
  // - shrink-0 : ne rétrécit pas
  // - items-center justify-center : centre le contenu
  // - mb-2 : marge bas de 0.5rem
  // - [&_svg]: sélecteur CSS pour cibler tous les SVG enfants
  //   - pointer-events-none : les SVG n'interceptent pas les événements souris
  //   - shrink-0 : les SVG ne rétrécissent pas
  'flex shrink-0 items-center justify-center mb-2 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    // Définition des variants possibles
    variants: {
      variant: {
        // Variant 'default' : transparent, pas de fond
        default: 'bg-transparent',
        
        // Variant 'icon' : style avec fond coloré et taille fixe
        icon: 
          // Classes pour variant 'icon' :
          // - bg-muted : fond gris clair
          // - text-foreground : couleur de texte principale
          // - flex size-10 : taille 2.5rem (40px) carrée
          // - shrink-0 : ne rétrécit pas
          // - items-center justify-center : centre le contenu
          // - rounded-lg : coins arrondis larges
          // - [&_svg:not([class*='size-'])]: sélecteur pour SVG sans classe de taille
          //   - size-6 : taille 1.5rem (24px)
          "bg-muted text-foreground flex size-10 shrink-0 items-center justify-center rounded-lg [&_svg:not([class*='size-'])]:size-6",
      },
    },
    // Variant appliqué par défaut si non spécifié
    defaultVariants: {
      variant: 'default',
    },
  },
)

// ========== Composant EmptyMedia (icône ou média visuel) ==========
function EmptyMedia({
  className,
  // Variant par défaut : 'default'
  variant = 'default',
  ...props
// Type : accepte les props de div + les variants définis dans emptyMediaVariants
}: React.ComponentProps<'div'> & VariantProps<typeof emptyMediaVariants>) {
  return (
    <div
      data-slot="empty-icon"
      // Attribut data pour identifier le variant utilisé
      data-variant={variant}
      // Applique les classes du variant sélectionné + classes personnalisées
      className={cn(emptyMediaVariants({ variant, className }))}
      {...props}
    />
  )
}

// ========== Composant EmptyTitle (titre de l'état vide) ==========
function EmptyTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-title"
      className={cn(
        // Classes :
        // - text-lg : texte large (1.125rem)
        // - font-medium : police moyennement grasse
        // - tracking-tight : espacement des lettres serré
        'text-lg font-medium tracking-tight',
        className
      )}
      {...props}
    />
  )
}

// ========== Composant EmptyDescription (description de l'état vide) ==========
function EmptyDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <div
      data-slot="empty-description"
      className={cn(
        // Classes :
        // - text-muted-foreground : couleur de texte grisée
        // - [&>a:hover]:text-primary : liens au survol = couleur primaire
        // - text-sm/relaxed : texte petit avec line-height relaxed (1.625)
        // - [&>a]:underline : liens soulignés
        // - [&>a]:underline-offset-4 : décalage du soulignement de 4px
        'text-muted-foreground [&>a:hover]:text-primary text-sm/relaxed [&>a]:underline [&>a]:underline-offset-4',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant EmptyContent (contenu additionnel de l'état vide) ==========
function EmptyContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        // Classes :
        // - flex : disposition flexible
        // - w-full : largeur 100%
        // - max-w-sm : largeur max de 24rem
        // - min-w-0 : largeur minimum 0 (permet le shrinking)
        // - flex-col : disposition verticale
        // - items-center : centre horizontalement
        // - gap-4 : espacement de 1rem entre les enfants
        // - text-sm : texte petit
        // - text-balance : équilibre les lignes de texte
        'flex w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm text-balance',
        className,
      )}
      {...props}
    />
  )
}

// Export de tous les composants
export {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  EmptyMedia,
}