// Directive Next.js : ce composant s'exécute côté client
'use client'

// Import de useMemo pour mémoriser des calculs coûteux
import { useMemo } from 'react'
// Import de cva (Class Variance Authority) pour gérer les variants de classes CSS
import { cva, type VariantProps } from 'class-variance-authority'

// Import de la fonction utilitaire pour fusionner les classes CSS
import { cn } from '@/lib/utils'
// Import du composant Label (étiquette de formulaire)
import { Label } from '@/components/ui/label'
// Import du composant Separator (ligne de séparation)
import { Separator } from '@/components/ui/separator'

// ========== Composant FieldSet (ensemble de champs de formulaire) ==========
function FieldSet({ className, ...props }: React.ComponentProps<'fieldset'>) {
  return (
    <fieldset
      // Attribut data pour identifier ce slot
      data-slot="field-set"
      className={cn(
        // Classes de base :
        // - flex flex-col : disposition verticale
        // - gap-6 : espacement de 1.5rem entre les enfants
        'flex flex-col gap-6',
        // Sélecteurs :has() - CSS moderne pour cibler le parent basé sur ses enfants :
        // - has-[>[data-slot=checkbox-group]]:gap-3 : si contient un checkbox-group, espacement réduit à 0.75rem
        // - has-[>[data-slot=radio-group]]:gap-3 : si contient un radio-group, espacement réduit à 0.75rem
        'has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant FieldLegend (légende du fieldset) ==========
function FieldLegend({
  className,
  // Variant par défaut : 'legend' (peut être 'legend' ou 'label')
  variant = 'legend',
  ...props
// Type : accepte les props de legend + variant personnalisé
}: React.ComponentProps<'legend'> & { variant?: 'legend' | 'label' }) {
  return (
    <legend
      data-slot="field-legend"
      // Attribut data pour identifier le variant utilisé
      data-variant={variant}
      className={cn(
        // Classes de base :
        // - mb-3 : marge bas de 0.75rem
        // - font-medium : police moyennement grasse
        'mb-3 font-medium',
        // Styles conditionnels selon le variant :
        // - data-[variant=legend]:text-base : texte base (1rem) si variant='legend'
        'data-[variant=legend]:text-base',
        // - data-[variant=label]:text-sm : texte petit (0.875rem) si variant='label'
        'data-[variant=label]:text-sm',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant FieldGroup (groupe de champs) ==========
function FieldGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-group"
      className={cn(
        // Classes :
        // - group/field-group : définit un groupe nommé pour cibler avec CSS
        // - @container/field-group : définit un container query nommé
        // - flex w-full flex-col : disposition verticale, largeur 100%
        // - gap-7 : espacement de 1.75rem par défaut
        // - data-[slot=checkbox-group]:gap-3 : espacement réduit si c'est un checkbox-group
        // - [&>[data-slot=field-group]]:gap-4 : enfants field-group ont un espacement de 1rem
        'group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4',
        className,
      )}
      {...props}
    />
  )
}

// ========== Variants pour Field (orientation du champ) ==========
const fieldVariants = cva(
  // Classes de base (toujours appliquées) :
  // - group/field : définit un groupe nommé
  // - flex w-full : disposition flex, largeur 100%
  // - gap-3 : espacement de 0.75rem
  // - data-[invalid=true]:text-destructive : texte rouge si invalide
  'group/field flex w-full gap-3 data-[invalid=true]:text-destructive',
  {
    // Définition des variants d'orientation
    variants: {
      orientation: {
        // Orientation VERTICALE (par défaut) :
        vertical: [
          // - flex-col : disposition verticale
          'flex-col',
          // - [&>*]:w-full : tous les enfants prennent 100% de largeur
          '[&>*]:w-full',
          // - [&>.sr-only]:w-auto : sauf les éléments sr-only (screen reader only)
          '[&>.sr-only]:w-auto'
        ],
        
        // Orientation HORIZONTALE :
        horizontal: [
          // - flex-row : disposition horizontale
          // - items-center : alignement vertical centré
          'flex-row items-center',
          // - [&>[data-slot=field-label]]:flex-auto : label prend l'espace flexible
          '[&>[data-slot=field-label]]:flex-auto',
          // - has-[>[data-slot=field-content]]:items-start : si contient field-content, alignement en haut
          'has-[>[data-slot=field-content]]:items-start',
          // - Ajustement vertical pour checkbox/radio quand field-content présent
          'has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
        ],
        
        // Orientation RESPONSIVE (vertical sur mobile, horizontal sur écran moyen+) :
        responsive: [
          // Classes mobile (identiques à vertical) :
          'flex-col [&>*]:w-full [&>.sr-only]:w-auto',
          // Classes pour écran moyen+ (avec @md/field-group - container query) :
          // - @md/field-group:flex-row : horizontal sur écran moyen+
          '@md/field-group:flex-row',
          // - @md/field-group:items-center : alignement centré
          '@md/field-group:items-center',
          // - @md/field-group:[&>*]:w-auto : largeur auto pour les enfants
          '@md/field-group:[&>*]:w-auto',
          // - Label flexible sur écran moyen+
          '@md/field-group:[&>[data-slot=field-label]]:flex-auto',
          // - Alignement en haut si field-content présent
          '@md/field-group:has-[>[data-slot=field-content]]:items-start',
          // - Ajustement vertical pour checkbox/radio
          '@md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
        ],
      },
    },
    // Variant par défaut si non spécifié
    defaultVariants: {
      orientation: 'vertical',
    },
  },
)

// ========== Composant Field (champ de formulaire individuel) ==========
function Field({
  className,
  // Orientation par défaut : verticale
  orientation = 'vertical',
  ...props
// Type : accepte les props de div + variants de fieldVariants
}: React.ComponentProps<'div'> & VariantProps<typeof fieldVariants>) {
  return (
    <div
      // role="group" : indique aux lecteurs d'écran que c'est un groupe
      role="group"
      data-slot="field"
      // Attribut data pour identifier l'orientation
      data-orientation={orientation}
      // Applique les classes du variant sélectionné
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  )
}

// ========== Composant FieldContent (contenu du champ) ==========
function FieldContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-content"
      className={cn(
        // Classes :
        // - group/field-content : définit un groupe nommé
        // - flex flex-1 flex-col : disposition verticale, prend l'espace flexible
        // - gap-1.5 : espacement de 0.375rem
        // - leading-snug : line-height serré (1.375)
        'group/field-content flex flex-1 flex-col gap-1.5 leading-snug',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant FieldLabel (étiquette du champ) ==========
function FieldLabel({
  className,
  ...props
// Type : accepte les props du composant Label
}: React.ComponentProps<typeof Label>) {
  return (
    <Label
      data-slot="field-label"
      className={cn(
        // Classes de base :
        // - group/field-label : définit un groupe nommé
        // - peer/field-label : définit un peer pour le ciblage CSS sibling
        // - flex w-fit gap-2 : disposition flex, largeur ajustée, espacement 0.5rem
        // - leading-snug : line-height serré
        // - group-data-[disabled=true]/field:opacity-50 : opacité réduite si field désactivé
        'group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50',
        
        // Styles spéciaux si contient un Field enfant (pour créer des "card labels") :
        // - has-[>[data-slot=field]]:w-full : largeur 100%
        'has-[>[data-slot=field]]:w-full',
        // - has-[>[data-slot=field]]:flex-col : disposition verticale
        'has-[>[data-slot=field]]:flex-col',
        // - has-[>[data-slot=field]]:rounded-md : coins arrondis
        'has-[>[data-slot=field]]:rounded-md',
        // - has-[>[data-slot=field]]:border : bordure
        'has-[>[data-slot=field]]:border',
        // - [&>*]:data-[slot=field]:p-4 : padding pour les fields enfants
        '[&>*]:data-[slot=field]:p-4',
        
        // Styles pour état coché (checkbox/radio) :
        // - has-data-[state=checked]:bg-primary/5 : fond primaire semi-transparent
        'has-data-[state=checked]:bg-primary/5',
        // - has-data-[state=checked]:border-primary : bordure primaire
        'has-data-[state=checked]:border-primary',
        // - dark:has-data-[state=checked]:bg-primary/10 : fond plus opaque en mode sombre
        'dark:has-data-[state=checked]:bg-primary/10',
        
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant FieldTitle (titre du champ - alternative à FieldLabel) ==========
function FieldTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="field-label"
      className={cn(
        // Classes :
        // - flex w-fit items-center : disposition flex, largeur ajustée, alignement centré
        // - gap-2 : espacement de 0.5rem
        // - text-sm : texte petit
        // - leading-snug : line-height serré
        // - font-medium : police moyennement grasse
        // - group-data-[disabled=true]/field:opacity-50 : opacité réduite si désactivé
        'flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant FieldDescription (description/aide du champ) ==========
function FieldDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        // Classes de base :
        // - text-muted-foreground : couleur grisée
        // - text-sm : texte petit
        // - leading-normal : line-height normal (1.5)
        // - font-normal : poids de police normal
        // - group-has-[[data-orientation=horizontal]]/field:text-balance : 
        //   équilibre le texte si le field parent est horizontal
        'text-muted-foreground text-sm leading-normal font-normal group-has-[[data-orientation=horizontal]]/field:text-balance',
        
        // Ajustements de marges complexes :
        // - last:mt-0 : pas de marge haut si dernier élément
        'last:mt-0',
        // - nth-last-2:-mt-1 : marge négative si avant-dernier élément
        'nth-last-2:-mt-1',
        // - [[data-variant=legend]+&]:-mt-1.5 : marge négative si après une legend
        '[[data-variant=legend]+&]:-mt-1.5',
        
        // Styles pour les liens :
        // - [&>a:hover]:text-primary : couleur primaire au survol
        '[&>a:hover]:text-primary',
        // - [&>a]:underline : liens soulignés
        '[&>a]:underline',
        // - [&>a]:underline-offset-4 : décalage du soulignement
        '[&>a]:underline-offset-4',
        
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant FieldSeparator (séparateur entre champs) ==========
function FieldSeparator({
  children,
  className,
  ...props
// Type : accepte les props de div + children optionnels
}: React.ComponentProps<'div'> & {
  children?: React.ReactNode
}) {
  return (
    <div
      data-slot="field-separator"
      // Attribut data indiquant si le séparateur a du contenu (texte)
      data-content={!!children}
      className={cn(
        // Classes :
        // - relative : positionnement relatif pour le contenu absolu
        // - -my-2 : marges verticales négatives de -0.5rem
        // - h-5 : hauteur de 1.25rem
        // - text-sm : texte petit
        // - group-data-[variant=outline]/field-group:-mb-2 : 
        //   ajustement marge si field-group variant outline
        'relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2',
        className,
      )}
      {...props}
    >
      {/* Ligne de séparation (composant Separator) positionnée au centre vertical */}
      <Separator className="absolute inset-0 top-1/2" />
      
      {/* Si children existe, affiche le texte centré sur la ligne */}
      {children && (
        <span
          // Classes :
          // - bg-background : fond de la page (cache la ligne derrière)
          // - text-muted-foreground : couleur grisée
          // - relative : positionnement relatif (au-dessus de la ligne)
          // - mx-auto : centré horizontalement
          // - block w-fit : block avec largeur ajustée
          // - px-2 : padding horizontal de 0.5rem
          className="bg-background text-muted-foreground relative mx-auto block w-fit px-2"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  )
}

// ========== Composant FieldError (affichage des erreurs de validation) ==========
function FieldError({
  className,
  children,
  // Tableau d'erreurs (format react-hook-form ou similaire)
  errors,
  ...props
// Type : accepte les props de div + errors personnalisé
}: React.ComponentProps<'div'> & {
  errors?: Array<{ message?: string } | undefined>
}) {
  // useMemo : mémorise le contenu pour éviter les recalculs inutiles
  const content = useMemo(() => {
    // Si children fourni, l'utiliser en priorité
    if (children) {
      return children
    }

    // Si pas d'erreurs, ne rien afficher
    if (!errors) {
      return null
    }

    // Si une seule erreur avec message, l'afficher directement
    if (errors.length === 1 && errors[0]?.message) {
      return errors[0].message
    }

    // Si plusieurs erreurs, les afficher dans une liste <ul>
    return (
      <ul className="ml-4 flex list-disc flex-col gap-1">
        {/* Map sur toutes les erreurs */}
        {errors.map(
          (error, index) =>
            // Affiche seulement si l'erreur a un message
            error?.message && <li key={index}>{error.message}</li>,
        )}
      </ul>
    )
  }, [children, errors]) // Recalculer seulement si children ou errors changent

  // Si pas de contenu, ne rien rendre
  if (!content) {
    return null
  }

  return (
    <div
      // role="alert" : indique aux lecteurs d'écran que c'est une alerte
      role="alert"
      data-slot="field-error"
      className={cn(
        // Classes :
        // - text-destructive : couleur rouge/destructive
        // - text-sm : texte petit
        // - font-normal : poids de police normal
        'text-destructive text-sm font-normal',
        className
      )}
      {...props}
    >
      {content}
    </div>
  )
}

// Export de tous les composants
export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
}