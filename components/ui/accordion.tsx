'use client'

// -----------------------------------------------------
// Importation des dépendances
// -----------------------------------------------------
import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'   // Accordéon Radix UI
import { ChevronDownIcon } from 'lucide-react'                    // Icône flèche
import { cn } from '@/lib/utils'                                  // Fonction utilitaire pour fusionner les classes CSS


// -----------------------------------------------------
// Composant principal Accordion (wrapper du Root Radix)
// -----------------------------------------------------
function Accordion({
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
  return <AccordionPrimitive.Root data-slot="accordion" {...props} />
}


// -----------------------------------------------------
// Élément d’accordéon (un item)
// Ajoute une bordure entre les éléments
// -----------------------------------------------------
function AccordionItem({
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn(
        'border-b last:border-b-0', // Bordure sauf sur le dernier élément
        className,
      )}
      {...props}
    />
  )
}


// -----------------------------------------------------
// Bouton qui ouvre/ferme l’item (le trigger)
// Contient le titre + icône flèche
// -----------------------------------------------------
function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          'focus-visible:border-ring flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180',
          // ↑ Styles :
          // • hover: underline
          // • focus-visible: anneau violet
          // • rotation automatique de la flèche quand ouvert
          className,
        )}
        {...props}
      >
        {children}

        {/* Icône flèche animée */}
        <ChevronDownIcon className="text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200" />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}


// -----------------------------------------------------
// Contenu de l’accordéon (partie visible quand ouvert)
// -----------------------------------------------------
function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm"
      // ↑ Animation selon l’état (ouvert / fermé)
      {...props}
    >
      {/* Conteneur interne avec padding */}
      <div className={cn('pt-0 pb-4', className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
}


// -----------------------------------------------------
// Exportation de tous les sous-composants
// -----------------------------------------------------
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
