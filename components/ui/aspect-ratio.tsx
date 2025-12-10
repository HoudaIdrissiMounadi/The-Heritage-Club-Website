'use client'
// ↑ Indique à Next.js que ce fichier est un composant "client" (s’exécute côté navigateur)

import * as AspectRatioPrimitive from '@radix-ui/react-aspect-ratio'
// ↑ On importe le composant "AspectRatio" depuis Radix UI sous forme de namespace
//   Cela permet d'utiliser AspectRatioPrimitive.Root

// Définition du composant AspectRatio
function AspectRatio({
  ...props // On récupère toutes les props envoyées par l’utilisateur
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  return (
    // On retourne simplement le composant Radix UI avec une propriété supplémentaire :
    // data-slot="aspect-ratio" → utilisé par shadcn/ui pour la structure interne
    <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />
  )
}

// On exporte le composant pour qu’il puisse être utilisé partout
export { AspectRatio }
