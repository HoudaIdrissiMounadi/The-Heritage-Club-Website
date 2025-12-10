'use client'
// ↑ Ce composant doit être exécuté côté client (dans le navigateur) car Radix UI utilise des interactions JS.

import * as React from 'react'
// ↑ Importation de React pour utiliser les types et JSX.

import * as AvatarPrimitive from '@radix-ui/react-avatar'
// ↑ Importation du composant Avatar de Radix UI sous forme de namespace.
//   Cela permet d’utiliser : AvatarPrimitive.Root, .Image, .Fallback.

import { cn } from '@/lib/utils'
// ↑ Fonction utilitaire permettant de fusionner plusieurs classes Tailwind proprement.

// --------------------------------------------------------
// 🟦 1) Composant Avatar (le conteneur principal)
// --------------------------------------------------------

function Avatar({
  className, // Classe supplémentaire donnée par l’utilisateur
  ...props   // Autres propriétés envoyées au composant
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar" // ↓ Utilisé par shadcn/ui pour une structure propre
      className={cn(     // Fusion des classes par défaut + celles de l’utilisateur
        'relative flex size-8 shrink-0 overflow-hidden rounded-full',
        // relative → nécessaire pour positionner l’image
        // flex → pour centrer le contenu
        // size-8 → taille fixe de l’avatar (32px)
        // shrink-0 → ne pas rétrécir dans un flex
        // overflow-hidden → coupe ce qui dépasse (image ronde)
        // rounded-full → rend le conteneur complètement circulaire
        className,
      )}
      {...props} // On transmet toutes les props
    />
  )
}

// --------------------------------------------------------
// 🟩 2) Composant AvatarImage (l’image affichée)
// --------------------------------------------------------

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        'aspect-square size-full',
        // aspect-square → garantit un format carré
        // size-full → occupe toute la taille du conteneur
        className,
      )}
      {...props}
    />
  )
}

// --------------------------------------------------------
// 🟧 3) Composant AvatarFallback (affiché si l’image ne charge pas)
// --------------------------------------------------------

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        'bg-muted flex size-full items-center justify-center rounded-full',
        // bg-muted → background gris doux (défini dans ton thème)
        // flex + items-center + justify-center → centre le contenu (initiales, icône…)
        // size-full → prend toute la taille du conteneur
        // rounded-full → forme circulaire
        className,
      )}
      {...props}
    />
  )
}

// Exportation des 3 parties du composant Avatar
export { Avatar, AvatarImage, AvatarFallback }
