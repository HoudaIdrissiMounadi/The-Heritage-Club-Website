// Directive Next.js : ce composant s'exécute côté client (nécessaire pour l'interactivité)
'use client'

// Import de React pour utiliser les types et fonctionnalités
import * as React from 'react'
// Import de la bibliothèque cmdk (Command Menu) - composant de palette de commandes
import { Command as CommandPrimitive } from 'cmdk'
// Import de l'icône de recherche depuis lucide-react
import { SearchIcon } from 'lucide-react'

// Import de la fonction utilitaire cn pour fusionner les classes CSS conditionnellement
import { cn } from '@/lib/utils'
// Import des composants Dialog (modal) depuis le fichier dialog.tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

// ========== Composant Command (conteneur principal) ==========
function Command({
  // Récupère la prop className séparément
  className,
  // Récupère toutes les autres props
  ...props
// Type : accepte toutes les props du CommandPrimitive de cmdk
}: React.ComponentProps<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      // Attribut pour identifier ce slot
      data-slot="command"
      // Fusionne les classes par défaut avec className personnalisée
      // Classes : fond popover, texte, flex vertical, hauteur/largeur 100%, arrondi
      className={cn(
        'bg-popover text-popover-foreground flex h-full w-full flex-col overflow-hidden rounded-md',
        className,
      )}
      // Transmet toutes les autres props
      {...props}
    />
  )
}

// ========== Composant CommandDialog (palette de commandes dans un modal) ==========
function CommandDialog({
  // Titre par défaut du modal
  title = 'Command Palette',
  // Description par défaut
  description = 'Search for a command to run...',
  // Contenu enfant du dialog
  children,
  // Classe CSS personnalisée
  className,
  // Option pour afficher/masquer le bouton de fermeture (par défaut true)
  showCloseButton = true,
  // Toutes les autres props
  ...props
// Type : accepte les props de Dialog + des props personnalisées (title, description, etc.)
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    // Composant Dialog (modal) qui reçoit toutes les props (open, onOpenChange, etc.)
    <Dialog {...props}>
      {/* En-tête du dialog avec la classe sr-only (caché visuellement, accessible aux lecteurs d'écran) */}
      <DialogHeader className="sr-only">
        {/* Titre du dialog (pour accessibilité) */}
        <DialogTitle>{title}</DialogTitle>
        {/* Description du dialog (pour accessibilité) */}
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      {/* Contenu du dialog */}
      <DialogContent
        // Fusionne : pas de débordement visible, padding 0, + classes personnalisées
        className={cn('overflow-hidden p-0', className)}
        // Contrôle l'affichage du bouton X de fermeture
        showCloseButton={showCloseButton}
      >
        {/* Composant Command avec des styles complexes via des sélecteurs CSS avancés */}
        {/* [&_selector] = cible les descendants avec ce sélecteur */}
        <Command className="[&_[cmdk-group-heading]]:text-muted-foreground **:data-[slot=command-input-wrapper]:h-12 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group]]:px-2 [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5">
          {/* Affiche le contenu enfant passé au CommandDialog */}
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  )
}

// ========== Composant CommandInput (champ de recherche) ==========
function CommandInput({
  className,
  ...props
// Type : accepte les props de CommandPrimitive.Input
}: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    // Div wrapper contenant l'icône et l'input
    <div
      data-slot="command-input-wrapper"
      // Classes : flex horizontal, hauteur 9, alignement centré, espacement 2, bordure en bas, padding horizontal
      className="flex h-9 items-center gap-2 border-b px-3"
    >
      {/* Icône de recherche : taille 4, ne rétrécit pas, opacité 50% */}
      <SearchIcon className="size-4 shrink-0 opacity-50" />
      {/* Input de commande de cmdk */}
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          // Classes : placeholder gris, flex, hauteur 10, largeur 100%, arrondi,
          // fond transparent, padding vertical, texte petit, pas de bordure (outline-hidden),
          // curseur et opacité quand désactivé
          'placeholder:text-muted-foreground flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    </div>
  )
}

// ========== Composant CommandList (liste scrollable des résultats) ==========
function CommandList({
  className,
  ...props
// Type : accepte les props de CommandPrimitive.List
}: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn(
        // Hauteur max 300px, padding de scroll, débordement X caché, débordement Y avec scroll
        'max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant CommandEmpty (message quand aucun résultat) ==========
function CommandEmpty({
  ...props
// Type : accepte les props de CommandPrimitive.Empty
}: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      // Padding vertical 6, texte centré, texte petit
      className="py-6 text-center text-sm"
      {...props}
    />
  )
}

// ========== Composant CommandGroup (groupe d'éléments de commande) ==========
function CommandGroup({
  className,
  ...props
// Type : accepte les props de CommandPrimitive.Group
}: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        // Classes : couleur texte, débordement caché, padding 1
        // Styles pour les en-têtes de groupe : couleur grisée, padding, texte très petit, police moyenne
        'text-foreground [&_[cmdk-group-heading]]:text-muted-foreground overflow-hidden p-1 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant CommandSeparator (ligne de séparation) ==========
function CommandSeparator({
  className,
  ...props
// Type : accepte les props de CommandPrimitive.Separator
}: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      // Classes : couleur bordure, marge négative horizontale -1, hauteur 1px
      className={cn('bg-border -mx-1 h-px', className)}
      {...props}
    />
  )
}

// ========== Composant CommandItem (élément sélectionnable) ==========
function CommandItem({
  className,
  ...props
// Type : accepte les props de CommandPrimitive.Item
}: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        // Classes complexes :
        // - data-[selected=true] : fond accent quand sélectionné
        // - Styles des SVG : couleur grisée pour les icônes
        // - Position relative, flex, curseur par défaut, alignement, espacement, arrondi
        // - Texte petit, pas de bordure, non sélectionnable
        // - data-[disabled=true] : pas d'événements pointeur et opacité réduite
        // - Styles SVG : pas d'événements pointeur, ne rétrécit pas, taille 4
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant CommandShortcut (affichage du raccourci clavier) ==========
function CommandShortcut({
  className,
  ...props
// Type : accepte les props d'un élément span HTML standard
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn(
        // Classes : couleur grisée, marge gauche auto (pousse à droite),
        // texte très petit, espacement des lettres large
        'text-muted-foreground ml-auto text-xs tracking-widest',
        className,
      )}
      {...props}
    />
  )
}

// Export de tous les composants pour utilisation externe
export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}