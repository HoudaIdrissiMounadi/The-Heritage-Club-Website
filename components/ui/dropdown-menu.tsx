// Directive Next.js : ce composant s'exécute côté client
'use client'

// Import de React pour les types
import * as React from 'react'
// Import de tous les composants de Radix UI Dropdown Menu (menu déroulant)
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu'
// Import des icônes : coche, flèche droite, cercle
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react'

// Import de la fonction utilitaire pour fusionner les classes CSS
import { cn } from '@/lib/utils'

// ========== Composant DropdownMenu (conteneur racine) ==========
function DropdownMenu({
  // Récupère toutes les props
  ...props
// Type : accepte les props de DropdownMenuPrimitive.Root
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  // Retourne le composant Root de Radix UI
  // Gère l'état ouvert/fermé du menu déroulant
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

// ========== Composant DropdownMenuPortal (portail de rendu) ==========
function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    // Rend le menu dans un portail React (généralement à la racine du DOM)
    // Utile pour éviter les problèmes de z-index et overflow
    <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
  )
}

// ========== Composant DropdownMenuTrigger (bouton qui ouvre le menu) ==========
function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return (
    // Élément qui déclenche l'ouverture du menu au clic
    <DropdownMenuPrimitive.Trigger
      data-slot="dropdown-menu-trigger"
      {...props}
    />
  )
}

// ========== Composant DropdownMenuContent (contenu du menu déroulant) ==========
function DropdownMenuContent({
  className,
  // Décalage par défaut de 4px entre le trigger et le menu
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    // Utilise Portal pour rendre le menu en dehors de la hiérarchie DOM normale
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        // Distance entre le bouton et le menu
        sideOffset={sideOffset}
        className={cn(
          // Classes :
          // - bg-popover text-popover-foreground : fond et texte popover
          // - Animations d'entrée/sortie (fade, zoom, slide selon la position)
          // - z-50 : z-index élevé
          // - max-h: utilise la variable CSS de Radix pour la hauteur disponible
          // - min-w-[8rem] : largeur minimum de 8rem
          // - origin: utilise la variable CSS de Radix pour l'origine de la transformation
          // - overflow-x-hidden : débordement X caché
          // - overflow-y-auto : scroll vertical si nécessaire
          // - rounded-md : coins arrondis moyens
          // - border : bordure
          // - p-1 : padding de 0.25rem
          // - shadow-md : ombre moyenne
          'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md',
          className,
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

// ========== Composant DropdownMenuGroup (groupe d'éléments) ==========
function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    // Permet de grouper plusieurs items ensemble logiquement
    <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
  )
}

// ========== Composant DropdownMenuItem (élément cliquable du menu) ==========
function DropdownMenuItem({
  className,
  // Décalage vers la droite pour aligner avec items qui ont des icônes
  inset,
  // Variant : par défaut ou destructif (rouge, pour actions dangereuses)
  variant = 'default',
  ...props
// Type : accepte les props de Item + inset et variant personnalisés
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: 'default' | 'destructive'
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset}
      data-variant={variant}
      className={cn(
        // Classes :
        // - focus: fond et texte accent quand survolé/focus
        // - data-[variant=destructive]: couleur destructive (rouge)
        //   - focus: fond destructif semi-transparent (10% en mode clair, 20% en dark)
        //   - SVG forcés en couleur destructive avec !important
        // - SVG sans classe de couleur : couleur grisée par défaut
        // - Position relative, flex, curseur par défaut, alignement, espacement
        // - px-2 py-1.5 : padding horizontal 0.5rem, vertical 0.375rem
        // - text-sm : texte petit
        // - outline-hidden : pas de bordure de focus visible
        // - select-none : texte non sélectionnable
        // - data-[disabled]: pas d'événements pointeur et opacité réduite
        // - data-[inset]: padding-left 8 (2rem) si inset=true
        // - SVG : pas d'événements pointeur, ne rétrécit pas, taille 4
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant DropdownMenuCheckboxItem (case à cocher) ==========
function DropdownMenuCheckboxItem({
  className,
  children,
  // État coché/non coché
  checked,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        // Classes similaires à DropdownMenuItem
        // pl-8 : padding-left 8 pour laisser de la place à l'icône de coche
        "focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      checked={checked}
      {...props}
    >
      {/* Conteneur pour l'icône de coche, positionné absolument à gauche */}
      <span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
        {/* ItemIndicator : s'affiche uniquement quand checked=true */}
        <DropdownMenuPrimitive.ItemIndicator>
          {/* Icône de coche (✓) */}
          <CheckIcon className="size-4" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {/* Contenu de l'élément */}
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

// ========== Composant DropdownMenuRadioGroup (groupe de boutons radio) ==========
function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    // Permet de créer un groupe d'options mutuellement exclusives
    <DropdownMenuPrimitive.RadioGroup
      data-slot="dropdown-menu-radio-group"
      {...props}
    />
  )
}

// ========== Composant DropdownMenuRadioItem (bouton radio) ==========
function DropdownMenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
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
        <DropdownMenuPrimitive.ItemIndicator>
          {/* Icône cercle rempli (●) au lieu d'une coche */}
          <CircleIcon className="size-2 fill-current" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}

// ========== Composant DropdownMenuLabel (étiquette non cliquable) ==========
function DropdownMenuLabel({
  className,
  inset,
  ...props
// Type : accepte les props de Label + inset personnalisé
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset}
      className={cn(
        // Classes :
        // - px-2 py-1.5 : padding horizontal et vertical
        // - text-sm : texte petit
        // - font-medium : police moyennement grasse
        // - data-[inset]: padding-left 8 si inset=true
        'px-2 py-1.5 text-sm font-medium data-[inset]:pl-8',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant DropdownMenuSeparator (ligne de séparation) ==========
function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      // Classes :
      // - bg-border : couleur de bordure
      // - -mx-1 : marge négative horizontale pour étendre la ligne
      // - my-1 : marge verticale de 0.25rem
      // - h-px : hauteur de 1px
      className={cn('bg-border -mx-1 my-1 h-px', className)}
      {...props}
    />
  )
}

// ========== Composant DropdownMenuShortcut (raccourci clavier) ==========
function DropdownMenuShortcut({
  className,
  ...props
// Type : accepte les props d'un span HTML standard
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        // Classes :
        // - text-muted-foreground : couleur grisée
        // - ml-auto : marge gauche auto (pousse à droite)
        // - text-xs : texte très petit
        // - tracking-widest : espacement des lettres le plus large
        'text-muted-foreground ml-auto text-xs tracking-widest',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant DropdownMenuSub (sous-menu) ==========
function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  // Conteneur pour créer un sous-menu imbriqué
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

// ========== Composant DropdownMenuSubTrigger (déclencheur de sous-menu) ==========
function DropdownMenuSubTrigger({
  className,
  // Décalage vers la droite
  inset,
  children,
  ...props
// Type : accepte les props de SubTrigger + inset personnalisé
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset}
      className={cn(
        // Classes :
        // - focus: fond et texte accent
        // - data-[state=open]: styles quand le sous-menu est ouvert
        // - SVG sans classe de couleur : couleur grisée
        // - flex, curseur, alignement, espacement, arrondi, padding
        // - outline-hidden : pas de bordure de focus
        // - select-none : texte non sélectionnable
        // - data-[inset]: padding-left 8 si inset=true
        // - SVG : pas d'événements, ne rétrécit pas, taille 4
        "focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {/* Contenu de l'élément */}
      {children}
      {/* Icône flèche droite (→) poussée à droite, indique qu'il y a un sous-menu */}
      <ChevronRightIcon className="ml-auto size-4" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

// ========== Composant DropdownMenuSubContent (contenu du sous-menu) ==========
function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot="dropdown-menu-sub-content"
      className={cn(
        // Classes :
        // - bg-popover text-popover-foreground : fond et texte
        // - Animations d'entrée/sortie (fade, zoom, slide selon la position)
        // - z-50 : z-index élevé
        // - min-w-[8rem] : largeur minimum
        // - origin: utilise la variable CSS de Radix pour l'origine
        // - overflow-hidden : débordement caché
        // - rounded-md : coins arrondis
        // - border : bordure
        // - p-1 : padding
        // - shadow-lg : grande ombre portée
        'bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-hidden rounded-md border p-1 shadow-lg',
        className,
      )}
      {...props}
    />
  )
}

// Export de tous les composants
export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
}