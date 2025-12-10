// Directive Next.js : ce composant s'exécute côté client
'use client'

// Import de React pour les types
import * as React from 'react'
// Import de la bibliothèque Vaul (Drawer/tiroir glissant)
// Vaul crée des tiroirs qui glissent depuis les bords de l'écran
import { Drawer as DrawerPrimitive } from 'vaul'

// Import de la fonction utilitaire pour fusionner les classes CSS
import { cn } from '@/lib/utils'

// ========== Composant Drawer (conteneur racine du tiroir) ==========
function Drawer({
  // Récupère toutes les props
  ...props
// Type : accepte les props de DrawerPrimitive.Root
}: React.ComponentProps<typeof DrawerPrimitive.Root>) {
  // Retourne le composant Root de Vaul
  // Gère l'état ouvert/fermé du tiroir
  return <DrawerPrimitive.Root data-slot="drawer" {...props} />
}

// ========== Composant DrawerTrigger (bouton qui ouvre le tiroir) ==========
function DrawerTrigger({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
  // Élément qui déclenche l'ouverture du tiroir au clic
  return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />
}

// ========== Composant DrawerPortal (portail de rendu) ==========
function DrawerPortal({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
  // Rend le drawer en dehors de la hiérarchie DOM normale
  // Généralement à la racine du body pour éviter les problèmes de z-index
  return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />
}

// ========== Composant DrawerClose (bouton de fermeture) ==========
function DrawerClose({
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>) {
  // Élément qui ferme le tiroir au clic
  return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />
}

// ========== Composant DrawerOverlay (fond semi-transparent derrière le tiroir) ==========
function DrawerOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
  return (
    <DrawerPrimitive.Overlay
      data-slot="drawer-overlay"
      className={cn(
        // Classes :
        // - Animations d'apparition/disparition (fade in/out)
        // - fixed inset-0 : positionné fixe, couvre tout l'écran
        // - z-50 : z-index élevé pour être au-dessus du contenu
        // - bg-black/50 : fond noir avec 50% d'opacité
        'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant DrawerContent (contenu du tiroir) ==========
function DrawerContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
  return (
    // Enveloppe dans un Portal pour le rendu hors DOM
    <DrawerPortal data-slot="drawer-portal">
      {/* Overlay : fond semi-transparent */}
      <DrawerOverlay />
      {/* Contenu principal du tiroir */}
      <DrawerPrimitive.Content
        data-slot="drawer-content"
        className={cn(
          // Classes de base :
          // - group/drawer-content : définit un groupe pour cibler les enfants avec CSS
          // - bg-background : fond blanc/noir selon le thème
          // - fixed : position fixe
          // - z-50 : au-dessus de l'overlay
          // - flex h-auto flex-col : disposition verticale, hauteur automatique
          'group/drawer-content bg-background fixed z-50 flex h-auto flex-col',
          
          // Classes pour tiroir venant du HAUT (top) :
          // - inset-x-0 : largeur 100% horizontalement
          // - top-0 : collé en haut
          // - mb-24 : marge bas de 6rem
          // - max-h-[80vh] : hauteur max 80% de la fenêtre
          // - rounded-b-lg : coins arrondis en bas
          // - border-b : bordure en bas
          'data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-lg data-[vaul-drawer-direction=top]:border-b',
          
          // Classes pour tiroir venant du BAS (bottom) - par défaut :
          // - inset-x-0 : largeur 100% horizontalement
          // - bottom-0 : collé en bas
          // - mt-24 : marge haut de 6rem
          // - max-h-[80vh] : hauteur max 80% de la fenêtre
          // - rounded-t-lg : coins arrondis en haut
          // - border-t : bordure en haut
          'data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-lg data-[vaul-drawer-direction=bottom]:border-t',
          
          // Classes pour tiroir venant de la DROITE (right) :
          // - inset-y-0 : hauteur 100% verticalement
          // - right-0 : collé à droite
          // - w-3/4 : largeur 75%
          // - border-l : bordure à gauche
          // - sm:max-w-sm : sur écran moyen+, largeur max 24rem
          'data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=right]:sm:max-w-sm',
          
          // Classes pour tiroir venant de la GAUCHE (left) :
          // - inset-y-0 : hauteur 100% verticalement
          // - left-0 : collé à gauche
          // - w-3/4 : largeur 75%
          // - border-r : bordure à droite
          // - sm:max-w-sm : sur écran moyen+, largeur max 24rem
          'data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=left]:sm:max-w-sm',
          
          className,
        )}
        {...props}
      >
        {/* Barre de glissement (handle) - visible UNIQUEMENT pour tiroir du bas */}
        {/* C'est la petite barre horizontale qu'on peut tirer pour fermer le drawer */}
        <div className="bg-muted mx-auto mt-4 hidden h-2 w-[100px] shrink-0 rounded-full group-data-[vaul-drawer-direction=bottom]/drawer-content:block" 
        // Classes de la barre :
        // - bg-muted : fond gris clair
        // - mx-auto : centré horizontalement
        // - mt-4 : marge haut de 1rem
        // - hidden : caché par défaut
        // - h-2 : hauteur de 0.5rem
        // - w-[100px] : largeur de 100px
        // - shrink-0 : ne rétrécit pas
        // - rounded-full : complètement arrondi (pilule)
        // - group-data-[vaul-drawer-direction=bottom]: affiché seulement si direction=bottom
        />
        {/* Contenu enfant du tiroir */}
        {children}
      </DrawerPrimitive.Content>
    </DrawerPortal>
  )
}

// ========== Composant DrawerHeader (en-tête du tiroir) ==========
function DrawerHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-header"
      className={cn(
        // Classes :
        // - flex flex-col : disposition verticale
        // - gap-0.5 : espacement de 0.125rem entre les enfants
        // - p-4 : padding de 1rem
        // - group-data-[vaul-drawer-direction=bottom]: texte centré si drawer du bas
        // - group-data-[vaul-drawer-direction=top]: texte centré si drawer du haut
        // - md:gap-1.5 : espacement de 0.375rem sur écran moyen+
        // - md:text-left : texte aligné à gauche sur écran moyen+
        'flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-1.5 md:text-left',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant DrawerFooter (pied de page du tiroir) ==========
function DrawerFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn(
        // Classes :
        // - mt-auto : marge haut automatique (pousse vers le bas)
        // - flex flex-col : disposition verticale
        // - gap-2 : espacement de 0.5rem entre les enfants
        // - p-4 : padding de 1rem
        'mt-auto flex flex-col gap-2 p-4',
        className
      )}
      {...props}
    />
  )
}

// ========== Composant DrawerTitle (titre du tiroir) ==========
function DrawerTitle({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>) {
  return (
    <DrawerPrimitive.Title
      data-slot="drawer-title"
      className={cn(
        // Classes :
        // - text-foreground : couleur de texte principale
        // - font-semibold : police semi-grasse
        'text-foreground font-semibold',
        className
      )}
      {...props}
    />
  )
}

// ========== Composant DrawerDescription (description du tiroir) ==========
function DrawerDescription({
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>) {
  return (
    <DrawerPrimitive.Description
      data-slot="drawer-description"
      className={cn(
        // Classes :
        // - text-muted-foreground : couleur de texte grisée/atténuée
        // - text-sm : texte petit (0.875rem)
        'text-muted-foreground text-sm',
        className
      )}
      {...props}
    />
  )
}

// Export de tous les composants
export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}