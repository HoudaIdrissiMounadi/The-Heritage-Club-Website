// Directive Next.js : ce composant s'exécute côté client
'use client'

// Import de React pour les types
import * as React from 'react'
// Import de tous les composants de Radix UI Dialog (fenêtre modale)
import * as DialogPrimitive from '@radix-ui/react-dialog'
// Import de l'icône X (croix de fermeture)
import { XIcon } from 'lucide-react'

// Import de la fonction utilitaire pour fusionner les classes CSS
import { cn } from '@/lib/utils'

// ========== Composant Dialog (conteneur racine de la modale) ==========
function Dialog({
  // Récupère toutes les props
  ...props
// Type : accepte les props de DialogPrimitive.Root
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
  // Retourne le composant Root de Radix UI
  // Gère l'état ouvert/fermé de la modale
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}

// ========== Composant DialogTrigger (bouton qui ouvre la modale) ==========
function DialogTrigger({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  // Élément qui déclenche l'ouverture de la modale au clic
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}

// ========== Composant DialogPortal (portail de rendu) ==========
function DialogPortal({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  // Rend le dialog en dehors de la hiérarchie DOM normale
  // Généralement à la racine du body pour éviter les problèmes de z-index
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}

// ========== Composant DialogClose (bouton de fermeture) ==========
function DialogClose({
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
  // Élément qui ferme la modale au clic
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}

// ========== Composant DialogOverlay (fond semi-transparent derrière la modale) ==========
function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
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

// ========== Composant DialogContent (contenu de la modale) ==========
function DialogContent({
  className,
  children,
  // Option pour afficher/masquer le bouton X de fermeture (par défaut true)
  showCloseButton = true,
  ...props
// Type : accepte les props de Content + showCloseButton personnalisé
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}) {
  return (
    // Enveloppe dans un Portal pour le rendu hors DOM
    <DialogPortal data-slot="dialog-portal">
      {/* Overlay : fond semi-transparent */}
      <DialogOverlay />
      {/* Contenu principal de la modale */}
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          // Classes :
          // - bg-background : fond blanc/noir selon le thème
          // - Animations : fade in/out + zoom in/out
          // - fixed : position fixe
          // - top/left [50%] : centré au milieu de l'écran
          // - z-50 : au-dessus de l'overlay
          // - grid : layout en grille
          // - w-full : largeur 100%
          // - max-w-[calc(100%-2rem)] : largeur max = 100% - 2rem de marge
          // - translate-x/y-[-50%] : ajustement pour centrage parfait
          // - gap-4 : espacement entre les enfants
          // - rounded-lg : coins arrondis
          // - border : bordure
          // - p-6 : padding de 1.5rem
          // - shadow-lg : grande ombre portée
          // - duration-200 : durée de transition de 200ms
          // - sm:max-w-lg : sur écran moyen+, largeur max 32rem
          'bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg',
          className,
        )}
        {...props}
      >
        {/* Contenu enfant de la modale */}
        {children}
        {/* Affiche le bouton X de fermeture si showCloseButton est true */}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
            // Classes du bouton X :
            // - ring-offset-background : décalage de l'anneau de focus
            // - focus:ring-ring : anneau coloré au focus
            // - data-[state=open]: styles quand ouvert
            // - absolute top-4 right-4 : positionné en haut à droite
            // - rounded-xs : très légèrement arrondi
            // - opacity-70 : 70% d'opacité par défaut
            // - hover:opacity-100 : 100% d'opacité au survol
            // - focus:ring-2 : anneau de focus de 2px
            // - focus:ring-offset-2 : décalage de l'anneau de 2px
            // - focus:outline-hidden : cache l'outline par défaut
            // - disabled: styles quand désactivé
            // - SVG : pas d'événements, ne rétrécit pas, taille 4
          >
            {/* Icône X (croix) */}
            <XIcon />
            {/* Texte caché visuellement mais accessible aux lecteurs d'écran */}
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  )
}

// ========== Composant DialogHeader (en-tête de la modale) ==========
function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        // Classes :
        // - flex flex-col : disposition verticale
        // - gap-2 : espacement de 0.5rem entre les enfants
        // - text-center : texte centré par défaut
        // - sm:text-left : texte aligné à gauche sur écran moyen+
        'flex flex-col gap-2 text-center sm:text-left',
        className
      )}
      {...props}
    />
  )
}

// ========== Composant DialogFooter (pied de page de la modale) ==========
function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        // Classes :
        // - flex flex-col-reverse : disposition verticale inversée (mobile)
        // - gap-2 : espacement entre les enfants
        // - sm:flex-row : disposition horizontale sur écran moyen+
        // - sm:justify-end : alignement à droite sur écran moyen+
        'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
        className,
      )}
      {...props}
    />
  )
}

// ========== Composant DialogTitle (titre de la modale) ==========
function DialogTitle({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(
        // Classes :
        // - text-lg : texte large (1.125rem)
        // - leading-none : hauteur de ligne minimale
        // - font-semibold : police semi-grasse
        'text-lg leading-none font-semibold',
        className
      )}
      {...props}
    />
  )
}

// ========== Composant DialogDescription (description de la modale) ==========
function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
}