// Directive Next.js : ce composant s'exécute côté client
'use client'

// Import de React pour les types
import * as React from 'react'
// Import de tous les composants de Radix UI Hover Card
// HoverCard = carte qui apparaît au survol (comme un tooltip enrichi)
import * as HoverCardPrimitive from '@radix-ui/react-hover-card'

// Import de la fonction utilitaire pour fusionner les classes CSS
import { cn } from '@/lib/utils'

// ========== Composant HoverCard (conteneur racine) ==========
function HoverCard({
  // Récupère toutes les props
  ...props
// Type : accepte les props de HoverCardPrimitive.Root
}: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  // Retourne le composant Root de Radix UI
  // Gère l'état ouvert/fermé de la carte au survol
  // Props communes : open, onOpenChange, openDelay, closeDelay
  return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />
}

// ========== Composant HoverCardTrigger (élément déclencheur) ==========
function HoverCardTrigger({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return (
    // Élément sur lequel on survole pour déclencher l'affichage de la carte
    // Généralement un lien, un bouton, ou un élément de texte
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  )
}

// ========== Composant HoverCardContent (contenu de la carte) ==========
function HoverCardContent({
  className,
  // Alignement horizontal par défaut : centré
  align = 'center',
  // Décalage par défaut : 4px entre le trigger et la carte
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
  return (
    // Portal : rend la carte en dehors de la hiérarchie DOM normale
    // Évite les problèmes de z-index et overflow
    <HoverCardPrimitive.Portal data-slot="hover-card-portal">
      <HoverCardPrimitive.Content
        data-slot="hover-card-content"
        // Alignement horizontal : 'start' | 'center' | 'end'
        align={align}
        // Distance entre le trigger et la carte en pixels
        sideOffset={sideOffset}
        className={cn(
          // Classes de base :
          // - bg-popover text-popover-foreground : fond et texte selon le thème
          'bg-popover text-popover-foreground',
          
          // Animations d'entrée et de sortie :
          // - data-[state=open]:animate-in : animation d'entrée quand ouvert
          'data-[state=open]:animate-in',
          // - data-[state=closed]:animate-out : animation de sortie quand fermé
          'data-[state=closed]:animate-out',
          
          // Animations de fade (opacité) :
          // - fade-out-0 : opacité de 1 à 0 (disparition)
          'data-[state=closed]:fade-out-0',
          // - fade-in-0 : opacité de 0 à 1 (apparition)
          'data-[state=open]:fade-in-0',
          
          // Animations de zoom :
          // - zoom-out-95 : réduction à 95% lors de la fermeture
          'data-[state=closed]:zoom-out-95',
          // - zoom-in-95 : expansion depuis 95% lors de l'ouverture
          'data-[state=open]:zoom-in-95',
          
          // Animations de glissement selon la position :
          // Si la carte apparaît EN BAS du trigger :
          // - slide-in-from-top-2 : glisse depuis le haut (8px)
          'data-[side=bottom]:slide-in-from-top-2',
          // Si la carte apparaît À GAUCHE du trigger :
          // - slide-in-from-right-2 : glisse depuis la droite (8px)
          'data-[side=left]:slide-in-from-right-2',
          // Si la carte apparaît À DROITE du trigger :
          // - slide-in-from-left-2 : glisse depuis la gauche (8px)
          'data-[side=right]:slide-in-from-left-2',
          // Si la carte apparaît EN HAUT du trigger :
          // - slide-in-from-bottom-2 : glisse depuis le bas (8px)
          'data-[side=top]:slide-in-from-bottom-2',
          
          // Styles de positionnement et apparence :
          // - z-50 : z-index élevé pour être au-dessus du contenu
          'z-50',
          // - w-64 : largeur fixe de 16rem (256px)
          'w-64',
          // - origin-(--radix-hover-card-content-transform-origin) :
          //   utilise la variable CSS de Radix pour l'origine de la transformation
          //   (permet à la carte de s'animer depuis le bon point)
          'origin-(--radix-hover-card-content-transform-origin)',
          // - rounded-md : coins arrondis moyens
          'rounded-md',
          // - border : bordure
          'border',
          // - p-4 : padding de 1rem (16px)
          'p-4',
          // - shadow-md : ombre moyenne
          'shadow-md',
          // - outline-hidden : cache l'outline par défaut
          'outline-hidden',
          
          className,
        )}
        {...props}
      />
    </HoverCardPrimitive.Portal>
  )
}

// Export de tous les composants
export { HoverCard, HoverCardTrigger, HoverCardContent }