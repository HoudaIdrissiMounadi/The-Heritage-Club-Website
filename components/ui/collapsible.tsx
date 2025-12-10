// Directive Next.js indiquant que ce composant s'exécute côté client (navigateur)
// Nécessaire car il contient de l'interactivité (événements, états, etc.)
'use client'

// Import de tous les composants de Radix UI Collapsible
// Radix UI est une bibliothèque de composants accessibles et non stylisés
import * as CollapsiblePrimitive from '@radix-ui/react-collapsible'

// Fonction composant principal "Collapsible" (conteneur repliable)
function Collapsible({
  // Syntaxe de destructuration : récupère toutes les props passées au composant
  ...props
// Type TypeScript : ce composant accepte les mêmes props que CollapsiblePrimitive.Root
}: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
  // Retourne le composant Root de Radix UI
  // data-slot="collapsible" : attribut personnalisé pour le ciblage CSS ou les tests
  // {...props} : transmet toutes les props reçues au composant Radix
  return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />
}

// Fonction composant "CollapsibleTrigger" (bouton qui déclenche l'ouverture/fermeture)
function CollapsibleTrigger({
  // Récupère toutes les props
  ...props
// Type : accepte les props du CollapsibleTrigger de Radix
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) {
  // Retourne le composant Trigger de Radix UI
  return (
    <CollapsiblePrimitive.CollapsibleTrigger
      // Attribut pour identifier ce slot dans le DOM
      data-slot="collapsible-trigger"
      // Transmet toutes les props (onClick, className, etc.)
      {...props}
    />
  )
}

// Fonction composant "CollapsibleContent" (contenu qui se replie/déplie)
function CollapsibleContent({
  // Récupère toutes les props
  ...props
// Type : accepte les props du CollapsibleContent de Radix
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
  // Retourne le composant Content de Radix UI
  return (
    <CollapsiblePrimitive.CollapsibleContent
      // Attribut pour identifier ce contenu
      data-slot="collapsible-content"
      // Transmet toutes les props (children, className, etc.)
      {...props}
    />
  )
}

// Export des trois composants pour les utiliser ailleurs dans l'application
export { Collapsible, CollapsibleTrigger, CollapsibleContent }