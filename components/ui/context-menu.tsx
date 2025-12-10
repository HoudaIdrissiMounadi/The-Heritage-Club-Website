// Directive Next.js : ce composant s'exécute côté client
'use client'

// Import de React pour les types
import * as React from 'react'
// Import de tous les composants de Radix UI Context Menu (menu contextuel au clic droit)
import * as ContextMenuPrimitive from '@radix-ui/react-context-menu'
// Import des icônes : coche, flèche droite, cercle
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react'

// Import de la fonction utilitaire pour fusionner les classes CSS
import { cn } from '@/lib/utils'

// ========== Composant ContextMenu (conteneur racine) ==========
function ContextMenu({
  // Récupère toutes les props
  ...props
// Type : accepte les props de ContextMenuPrimitive.Root
}: React.ComponentProps<typeof ContextMenuPrimitive.Root>) {
  // Retourne le composant Root de Radix UI avec attribut data-slot
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />
}

// ========== Composant ContextMenuTrigger (élément qui déclenche le menu au clic droit) ==========
function ContextMenuTrigger({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Trigger>) {
  return (
    // Enveloppe l'élément qui ouvrira le menu contextuel
    <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />
  )
}

// ========== Composant ContextMenuGroup (groupe d'éléments de menu) ==========
function ContextMenuGroup({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Group>) {
  return (
    // Permet de grouper plusieurs items ensemble
    <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
  )
}

// ========== Composant ContextMenuPortal (portail pour le rendu) ==========
function ContextMenuPortal({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Portal>) {
  return (
    // Rend le menu dans un portail React (généralement à la racine du DOM)
    // Utile pour éviter les problèmes de z-index et overflow
    <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />
  )
}

// ========== Composant ContextMenuSub (sous-menu) ==========
function ContextMenuSub({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Sub>) {
  // Conteneur pour créer un sous-menu imbriqué
  return <ContextMenuPrimitive.Sub data-slot="context-menu-sub" {...props} />
}

// ========== Composant ContextMenuRadioGroup (groupe de boutons radio) ==========
function ContextMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>) {
  return (
    // Permet de créer un groupe d'options mutuellement exclusives
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  )
}

// ========== Composant ContextMenuSubTrigger (déclencheur de sous-menu) ==========
function ContextMenuSubTrigger({
  className,
  // Prop personnalisée : décale le contenu vers la droite si true
  inset,
  children,
  ...props
// Type : accepte les props de SubTrigger + prop inset personnalisée
}: React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.SubTrigger
      data-slot="context-menu-sub-trigger"
      // Attribut data pour gérer le style avec inset
      data-inset={inset}
      className={cn(
        // Classes :
        // - focus: fond et texte accent
        // - data-[state=open]: styles quand le sous-menu est ouvert
        // - SVG : couleur grisée
        // - flex, curseur par défaut, arrondi, padding, texte petit
        // - data-[inset]: padding-left 8 si inset=true
        // - SVG : pas d'événements, ne rétrécit pas, taille 4
        "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {/* Contenu de l'élément */}
      {children}
      {/* Icône flèche droite à droite (indique qu'il y a un sous-menu) */}
      <ChevronRightIcon className="ml-auto" />
    </ContextMenuPrimitive.SubTrigger>
  )
}

// ========== Composant ContextMenuSubContent (contenu du sous-menu) ==========
function ContextMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubContent>) {
  return (
    <ContextMenuPrimitive.SubContent
      data-slot="context-menu-sub-content"
      className={cn(
        // Classes :
        // - Fond et texte popover
        // - Animations d'entrée/sortie (fade, zoom, slide selon la position)
        // - z-index 50, largeur min 8rem
        // - origin-(--radix...): utilise la variable CSS de Radix pour l'origine de la transformation
        // - Débordement caché, arrondi, bordure, padding, ombre
        'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant ContextMenuContent (contenu principal du menu) ==========
function ContextMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Content>) {
  return (
    // Utilise Portal pour rendre le menu en dehors de la hiérarchie DOM normale
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        className={cn(
          // Classes similaires à SubContent :
          // - Animations d'entrée/sortie
          // - max-h: utilise la variable CSS de Radix pour la hauteur disponible
          // - Débordement X caché, Y avec scroll
          // - Styles de base : arrondi, bordure, padding, ombre
          'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-context-menu-content-available-height) min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md',
          className,
        )}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  )
}

// ========== Composant ContextMenuItem (élément cliquable du menu) ==========
function ContextMenuItem({
  className,
  // Décalage vers la droite
  inset,
  // Variant : par défaut ou destructif (rouge, pour actions dangereuses)
  variant = 'default',
  ...props
// Type : accepte les props de Item + inset et variant personnalisés
}: React.ComponentProps<typeof ContextMenuPrimitive.Item> & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        // Classes :
        // - focus: fond et texte accent
        // - data-[variant=destructive]: couleur destructive (rouge)
        //   - focus: fond destructif semi-transparent
        //   - SVG forcés en couleur destructive
        // - SVG : couleur grisée par défaut
        // - Position relative, flex, curseur, alignement, espacement
        // - data-[disabled]: pas d'événements, opacité réduite
        // - data-[inset]: padding-left 8
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant ContextMenuCheckboxItem (case à cocher) ==========
function ContextMenuCheckboxItem({
  className,
  children,
  // État coché/non coché
  checked,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      data-slot="context-menu-checkbox-item"
      className={cn(
        // Classes similaires à ContextMenuItem
        // padding-left 8 pour laisser de la place à l'icône de coche
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      checked={checked}
      {...props}
    >
      {/* Conteneur pour l'icône de coche, positionné absolument à gauche */}
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        {/* ItemIndicator : s'affiche uniquement quand checked=true */}
        <ContextMenuPrimitive.ItemIndicator>
          {/* Icône de coche */}
          <CheckIcon className="size-4" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {/* Contenu de l'élément */}
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  )
}

// ========== Composant ContextMenuRadioItem (bouton radio) ==========
function ContextMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioItem>) {
  return (
    <ContextMenuPrimitive.RadioItem
      data-slot="context-menu-radio-item"
      className={cn(
        // Classes identiques à CheckboxItem
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {/* Conteneur pour l'icône de sélection */}
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        {/* ItemIndicator : s'affiche uniquement quand l'option est sélectionnée */}
        <ContextMenuPrimitive.ItemIndicator>
          {/* Icône cercle rempli (au lieu d'une coche) */}
          <CircleIcon className="size-2 fill-current" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  )
}

// ========== Composant ContextMenuLabel (étiquette non cliquable) ==========
function ContextMenuLabel({
  className,
  inset,
  ...props
// Type : accepte les props de Label + inset personnalisé
}: React.ComponentProps<typeof ContextMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <ContextMenuPrimitive.Label
      data-slot="context-menu-label"
      data-inset={inset}
      className={cn(
        // Classes : couleur texte principale, padding, texte petit, police moyenne
        // data-[inset]: padding-left 8 si inset=true
        'text-foreground px-2 py-1.5 text-sm font-medium data-[inset]:pl-8',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant ContextMenuSeparator (ligne de séparation) ==========
function ContextMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Separator>) {
  return (
    <ContextMenuPrimitive.Separator
      data-slot="context-menu-separator"
      // Classes : couleur bordure, marge négative horizontale, marge verticale, hauteur 1px
      className={cn('bg-border -mx-1 my-1 h-px', className)}
      {...props}
    />
  )
}

// ========== Composant ContextMenuShortcut (raccourci clavier) ==========
function ContextMenuShortcut({
  className,
  ...props
// Type : accepte les props d'un span HTML standard
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="context-menu-shortcut"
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

// Export de tous les composants
export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
}