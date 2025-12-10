import * as React from 'react'

// Import d'une fonction utilitaire pour combiner dynamiquement des classes CSS
import { cn } from '@/lib/utils'

/* ----------------------------- Composant Card ----------------------------- */
/* 
  Composant principal représentant une "carte" (container visuel).
  - Utilisé pour afficher un contenu structuré avec header, footer, etc.
  - Possède des classes par défaut pour style, shadow, border, padding.
*/
function Card({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card" // Slot pour l'identification dans le DOM (facile à styliser)
      className={cn(
        'bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm', // Styles par défaut
        className, // Classes supplémentaires passées en props
      )}
      {...props} // Props additionnelles (ex: onClick, id, etc.)
    />
  )
}

/* --------------------------- Composant CardHeader ------------------------- */
/* 
  Header de la carte, généralement pour le titre et éventuellement un bouton/action
  - Utilise un grid pour organiser automatiquement les éléments
*/
function CardHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        '@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6',
        className,
      )}
      {...props}
    />
  )
}

/* --------------------------- Composant CardTitle -------------------------- */
/* 
  Titre principal de la carte
  - Texte en gras, sans ligne superflue
*/
function CardTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      className={cn('leading-none font-semibold', className)}
      {...props}
    />
  )
}

/* ----------------------- Composant CardDescription ----------------------- */
/* 
  Description ou sous-titre de la carte
  - Texte plus petit, couleur atténuée
*/
function CardDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      className={cn('text-muted-foreground text-sm', className)}
      {...props}
    />
  )
}

/* --------------------------- Composant CardAction ------------------------ */
/* 
  Zone pour les actions de la carte (ex: boutons)
  - Placé à droite et en haut grâce au grid
*/
function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
        className,
      )}
      {...props}
    />
  )
}

/* -------------------------- Composant CardContent ------------------------ */
/* 
  Contenu principal de la carte
  - Padding intérieur pour aérer le contenu
*/
function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      className={cn('px-6', className)}
      {...props}
    />
  )
}

/* --------------------------- Composant CardFooter ------------------------ */
/* 
  Footer de la carte
  - Généralement pour des boutons, liens, ou informations complémentaires
  - Padding et bordure top si nécessaire
*/
function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn('flex items-center px-6 [.border-t]:pt-6', className)}
      {...props}
    />
  )
}

/* ----------------------------- Exports ----------------------------------- */
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
