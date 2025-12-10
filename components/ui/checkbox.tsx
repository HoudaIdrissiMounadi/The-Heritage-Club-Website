'use client' 
// Cette directive indique que ce composant doit être rendu côté client dans Next.js.
// Nécessaire car on utilise un composant interactif Radix + React hooks potentiels.

import * as React from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
// Radix UI fournit une Checkbox accessible et entièrement contrôlable.

import { CheckIcon } from 'lucide-react'
// Icône de validation qui s'affiche lorsque la checkbox est cochée.

import { cn } from '@/lib/utils'
// Fonction utilitaire qui permet de fusionner proprement des classes CSS (className).

/**
 * Composant Checkbox
 * - Wrapper autour de la checkbox Radix UI
 * - Applique le design système Shadcn/UI
 * - Totalement accessible (via Radix)
 * - Supporte les états : checked, unchecked, disabled, invalid...
 */
function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox" 
      // Identifie ce composant pour potentiellement appliquer des styles globaux du design system
      
      className={cn(
        `
        /* ------------------ STYLES DE BASE ------------------ */
        peer                                  /* Permet d’être utilisé comme "peer" pour d’autres éléments */
        border-input                           /* Utilise la couleur standard des bordures du thème */
        dark:bg-input/30                       /* Fond plus sombre en mode dark */
        
        /* ----------- ÉTAT COCHÉ (Radix génère data-state="checked") ----------- */
        data-[state=checked]:bg-primary        /* La checkbox devient de couleur "primary" */
        data-[state=checked]:text-primary-foreground /* Couleur du check : contrastée */
        dark:data-[state=checked]:bg-primary   /* Même chose en dark */

        /* ----------- RÉACTIONS AU FOCUS (accessibilité clavier) ----------- */
        focus-visible:border-ring              /* BORDURE de focus */
        focus-visible:ring-ring/50             /* Effet ring autour */
        focus-visible:ring-[3px]               /* Taille du ring */

        /* ------------------ ERREURS ------------------ */
        aria-invalid:ring-destructive/20        /* Anneau rouge léger si invalide */
        dark:aria-invalid:ring-destructive/40   /* Version dark */
        aria-invalid:border-destructive         /* Bordure rouge si erreur */

        /* ------------------ DIMENSIONS ------------------ */
        size-4        /* Taille 16px */
        shrink-0      /* Empêche la checkbox de rétrécir */

        /* ------------------ STYLES DIVERS ------------------ */
        rounded-[4px]    /* Coins légèrement arrondis */
        border           /* Bordure */
        shadow-xs        /* Petite ombre subtile */
        transition-shadow /* Belle transition sur le focus */
        outline-none      /* Pas de contour par défaut */

        /* ------------------ ÉTAT DISABLED ------------------ */
        disabled:cursor-not-allowed  
        disabled:opacity-50
        `,
        className,
      )}
      {...props}
    >

      {/* INDICATEUR QUI S’AFFICHE UNIQUEMENT QUAND LA CHECKBOX EST COCHÉE */}
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="
          flex items-center justify-center  /* Centre parfaitement l’icône */
          text-current                      /* Utilise la couleur du parent */
          transition-none                   /* Pas de transition inutile */
        "
      >
        {/* Icône affichée lorsqu'on coche */}
        <CheckIcon className="size-3.5" /> 
        {/* taille = 14px */}
      </CheckboxPrimitive.Indicator>

    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
