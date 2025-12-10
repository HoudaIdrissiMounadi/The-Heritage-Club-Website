'use client'

import * as React from 'react'
// Embla Carousel pour créer des carrousels performants
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
// Icônes pour les flèches
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

/* ---------------------- Types pour le Carousel ---------------------- */

// Type pour l'API de contrôle du carousel (scroll, sélection, etc.)
type CarouselApi = UseEmblaCarouselType[1]

// Types pour les paramètres et plugins d'Embla
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

// Props principales du Carousel
type CarouselProps = {
  opts?: CarouselOptions           // Options pour Embla
  plugins?: CarouselPlugin         // Plugins optionnels
  orientation?: 'horizontal' | 'vertical'  // Orientation du carousel
  setApi?: (api: CarouselApi) => void      // Permet de récupérer l'API Embla
}

// Context pour partager le carousel avec ses sous-composants
type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0]  // Référence au conteneur du carousel
  api: ReturnType<typeof useEmblaCarousel>[1]          // API Embla pour manipuler le carousel
  scrollPrev: () => void                               // Fonction pour défiler vers le précédent
  scrollNext: () => void                               // Fonction pour défiler vers le suivant
  canScrollPrev: boolean                               // Indique si on peut défiler vers le précédent
  canScrollNext: boolean                               // Indique si on peut défiler vers le suivant
} & CarouselProps

/* ---------------------- Context du Carousel ---------------------- */
const CarouselContext = React.createContext<CarouselContextProps | null>(null)

// Hook pour accéder au CarouselContext depuis les sous-composants
function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) {
    throw new Error('useCarousel must be used within a <Carousel />')
  }
  return context
}

/* ---------------------- Composant principal Carousel ---------------------- */
function Carousel({
  orientation = 'horizontal',
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<'div'> & CarouselProps) {
  // Initialisation de Embla Carousel avec les options et plugins
  const [carouselRef, api] = useEmblaCarousel(
    {
      ...opts,
      axis: orientation === 'horizontal' ? 'x' : 'y',
    },
    plugins,
  )

  // État pour activer/désactiver les flèches
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  // Callback exécuté à chaque sélection ou reInit pour mettre à jour les flèches
  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  // Fonctions pour défiler vers le précédent et le suivant
  const scrollPrev = React.useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = React.useCallback(() => api?.scrollNext(), [api])

  // Gestion du clavier pour navigation avec flèches
  const handleKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        scrollPrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        scrollNext()
      }
    },
    [scrollPrev, scrollNext],
  )

  // Fournir l'API Embla à l'extérieur si nécessaire
  React.useEffect(() => {
    if (!api || !setApi) return
    setApi(api)
  }, [api, setApi])

  // Mise à jour des états flèches lors des événements Embla
  React.useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on('reInit', onSelect)
    api.on('select', onSelect)
    return () => {
      api?.off('select', onSelect)
    }
  }, [api, onSelect])

  // Fournir le context aux sous-composants
  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
        api: api,
        opts,
        orientation: orientation || (opts?.axis === 'y' ? 'vertical' : 'horizontal'),
        scrollPrev,
        scrollNext,
        canScrollPrev,
        canScrollNext,
      }}
    >
      <div
        onKeyDownCapture={handleKeyDown} // navigation clavier
        className={cn('relative', className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

/* ---------------------- Composant CarouselContent ---------------------- */
function CarouselContent({ className, ...props }: React.ComponentProps<'div'>) {
  const { carouselRef, orientation } = useCarousel()

  return (
    <div ref={carouselRef} className="overflow-hidden" data-slot="carousel-content">
      <div
        className={cn(
          'flex',
          orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col',
          className,
        )}
        {...props}
      />
    </div>
  )
}

/* ---------------------- Composant CarouselItem ---------------------- */
function CarouselItem({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = useCarousel()

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(
        'min-w-0 shrink-0 grow-0 basis-full',
        orientation === 'horizontal' ? 'pl-4' : 'pt-4',
        className,
      )}
      {...props}
    />
  )
}

/* ---------------------- Bouton Précédent ---------------------- */
function CarouselPrevious({
  className,
  variant = 'outline',
  size = 'icon',
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollPrev, canScrollPrev } = useCarousel()

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn(
        'absolute size-8 rounded-full',
        orientation === 'horizontal'
          ? 'top-1/2 -left-12 -translate-y-1/2'
          : '-top-12 left-1/2 -translate-x-1/2 rotate-90',
        className,
      )}
      disabled={!canScrollPrev}
      onClick={scrollPrev}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

/* ---------------------- Bouton Suivant ---------------------- */
function CarouselNext({
  className,
  variant = 'outline',
  size = 'icon',
  ...props
}: React.ComponentProps<typeof Button>) {
  const { orientation, scrollNext, canScrollNext } = useCarousel()

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn(
        'absolute size-8 rounded-full',
        orientation === 'horizontal'
          ? 'top-1/2 -right-12 -translate-y-1/2'
          : '-bottom-12 left-1/2 -translate-x-1/2 rotate-90',
        className,
      )}
      disabled={!canScrollNext}
      onClick={scrollNext}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}

/* ---------------------- Exports ---------------------- */
export {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
}
