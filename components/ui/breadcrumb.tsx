import * as React from 'react'
// ↑ Importation de React pour JSX et types.

import { Slot } from '@radix-ui/react-slot'
// ↑ Slot permet de remplacer le composant parent par un autre (utile pour `asChild`).

import { ChevronRight, MoreHorizontal } from 'lucide-react'
// ↑ Import des icônes utilisées pour les séparateurs et l’ellipse (…).

import { cn } from '@/lib/utils'
// ↑ Fonction utilitaire pour fusionner proprement plusieurs classes Tailwind.

// -------------------------------------------------------------
// 🟦 Composant principal <Breadcrumb>
// -------------------------------------------------------------
function Breadcrumb({ ...props }: React.ComponentProps<'nav'>) {
  return (
    // <nav> avec aria-label pour l’accessibilité
    <nav aria-label="breadcrumb" data-slot="breadcrumb" {...props} />
  )
}

// -------------------------------------------------------------
// 🟩 Liste de breadcrumbs (<ol>)
// -------------------------------------------------------------
function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        'text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5',
        // text-muted-foreground → couleur douce pour les textes non actifs
        // flex + flex-wrap → organise les items en ligne et passe à la ligne si nécessaire
        // items-center → centre verticalement
        // gap-1.5 → espace horizontal entre les items
        // text-sm → taille de texte
        // break-words → autorise le retour à la ligne si texte trop long
        // sm:gap-2.5 → espace plus grand sur écrans ≥ sm
        className
      )}
      {...props}
    />
  )
}

// -------------------------------------------------------------
// 🟧 Item de breadcrumb (<li>)
// -------------------------------------------------------------
function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn('inline-flex items-center gap-1.5', className)}
      // inline-flex → aligne horizontalement l’item et son séparateur
      // items-center → centre verticalement
      // gap-1.5 → espace entre l’item et le séparateur
      {...props}
    />
  )
}

// -------------------------------------------------------------
// 🟪 Lien de breadcrumb (<a>)
// -------------------------------------------------------------
function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<'a'> & { asChild?: boolean }) {
  // Si asChild = true, on remplace <a> par le composant passé en enfant
  const Comp = asChild ? Slot : 'a'

  return (
    <Comp
      data-slot="breadcrumb-link"
      className={cn('hover:text-foreground transition-colors', className)}
      // hover:text-foreground → change la couleur au survol
      // transition-colors → effet de transition fluide
      {...props}
    />
  )
}

// -------------------------------------------------------------
// 🟫 Page courante (non cliquable) (<span>)
// -------------------------------------------------------------
function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link" // rôle lien pour l’accessibilité
      aria-disabled="true" // indique qu’il n’est pas cliquable
      aria-current="page" // indique que c’est la page actuelle
      className={cn('text-foreground font-normal', className)}
      {...props}
    />
  )
}

// -------------------------------------------------------------
// 🔹 Séparateur (flèche ou autre icône) (<li>)
// -------------------------------------------------------------
function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<'li'>) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation" // rôle purement visuel
      aria-hidden="true"  // ignoré par les lecteurs d’écran
      className={cn('[&>svg]:size-3.5', className)}
      {...props}
    >
      {children ?? <ChevronRight />}
      {/* Si aucun enfant, on met par défaut une flèche */}
    </li>
  )
}

// -------------------------------------------------------------
// 🔹 Ellipsis (… pour raccourcir le breadcrumb) (<span>)
// -------------------------------------------------------------
function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation" // uniquement décoratif
      aria-hidden="true"  // ignoré par les lecteurs d’écran
      className={cn('flex size-9 items-center justify-center', className)}
      {...props}
    >
      <MoreHorizontal className="size-4" />
      <span className="sr-only">More</span>
      {/* sr-only → texte accessible uniquement aux lecteurs d’écran */}
    </span>
  )
}

// -------------------------------------------------------------
// 🔹 Exportation de tous les composants Breadcrumb
// -------------------------------------------------------------
export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
