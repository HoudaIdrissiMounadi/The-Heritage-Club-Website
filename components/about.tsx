// ========== Composant About (Section "À propos") ==========
export function About() {
  return (
    // Section principale avec ID pour la navigation par ancre
    <section 
      id="about" 
      // Classes :
      // - py-24 : padding vertical de 6rem (96px) sur mobile
      // - lg:py-32 : padding vertical de 8rem (128px) sur grand écran
      // - bg-card : couleur de fond carte (selon le thème)
      className="py-24 lg:py-32 bg-card"
    >
      {/* Conteneur principal avec largeur max et centrage */}
      <div 
        // Classes :
        // - max-w-7xl : largeur maximale de 80rem (1280px)
        // - mx-auto : centrage horizontal automatique
        // - px-6 : padding horizontal de 1.5rem (24px) sur mobile
        // - lg:px-8 : padding horizontal de 2rem (32px) sur grand écran
        className="max-w-7xl mx-auto px-6 lg:px-8"
      >
        
        {/* ========== En-tête de la section ========== */}
        <div 
          // Classes :
          // - text-center : texte centré
          // - mb-16 : marge bas de 4rem (64px)
          className="text-center mb-16"
        >
          {/* Surtitre/tag */}
          <p 
            // Classes :
            // - text-primary : couleur primaire
            // - tracking-[0.3em] : espacement des lettres de 0.3em (très espacé)
            // - uppercase : texte en majuscules
            // - text-sm : texte petit (0.875rem)
            // - mb-4 : marge bas de 1rem (16px)
            className="text-primary tracking-[0.3em] uppercase text-sm mb-4"
          >
            Notre Histoire
          </p>
          
          {/* Titre principal */}
          <h2 
            // Classes :
            // - font-serif : police serif (élégante)
            // - text-4xl : texte de 2.25rem (36px) sur mobile
            // - md:text-5xl : texte de 3rem (48px) sur écran moyen
            // - lg:text-6xl : texte de 3.75rem (60px) sur grand écran
            // - text-foreground : couleur de texte principale
            // - mb-6 : marge bas de 1.5rem (24px)
            className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6"
          >
            {/* &apos; = apostrophe encodée pour JSX */}
            L&apos;Art de l&apos;Excellence
          </h2>
          
          {/* Ligne décorative sous le titre */}
          <div 
            // Classes :
            // - w-16 : largeur de 4rem (64px)
            // - h-px : hauteur de 1px (ligne fine)
            // - bg-primary : couleur de fond primaire
            // - mx-auto : centrage horizontal
            className="w-16 h-px bg-primary mx-auto" 
          />
        </div>

        {/* ========== Grille principale (image + contenu) ========== */}
        <div 
          // Classes :
          // - grid : disposition en grille
          // - lg:grid-cols-2 : 2 colonnes sur grand écran (1 colonne sur mobile)
          // - gap-16 : espacement de 4rem (64px) entre les colonnes
          // - items-center : alignement vertical centré
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          
          {/* ========== Colonne gauche : Image ========== */}
          <div 
            // Classes :
            // - relative : positionnement relatif (pour l'élément décoratif absolu)
            className="relative"
          >
            {/* Image principale */}
            <img
              src="/elegant-vintage-bentley-car-in-front-of-french-cha.jpg"
              alt="Automobile de collection devant un château"
              // Classes :
              // - w-full : largeur 100%
              // - h-[500px] : hauteur fixe de 500px
              // - object-cover : recadrage de l'image pour remplir le conteneur
              className="w-full h-[500px] object-cover"
            />
            
            {/* Cadre décoratif (bordure en bas à droite de l'image) */}
            <div 
              // Classes :
              // - absolute : positionnement absolu
              // - -bottom-6 : décalage de -1.5rem en bas (sort du conteneur)
              // - -right-6 : décalage de -1.5rem à droite (sort du conteneur)
              // - w-48 : largeur de 12rem (192px)
              // - h-48 : hauteur de 12rem (192px)
              // - border-2 : bordure de 2px
              // - border-primary : couleur de bordure primaire
              // - -z-10 : z-index négatif (derrière l'image)
              className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-primary -z-10" 
            />
          </div>

          {/* ========== Colonne droite : Contenu ========== */}
          <div 
            // Classes :
            // - space-y-6 : espacement vertical de 1.5rem (24px) entre les enfants
            className="space-y-6"
          >
            {/* Premier paragraphe */}
            <p 
              // Classes :
              // - text-lg : texte large (1.125rem)
              // - text-muted-foreground : couleur grisée
              // - leading-relaxed : line-height détendu (1.625)
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Fondé en 1924, The Heritage Club réunit les passionnés les plus distingués autour d&apos;une vision
              commune : préserver et célébrer l&apos;héritage des plus belles automobiles et des lignées équestres les
              plus prestigieuses.
            </p>
            
            {/* Deuxième paragraphe */}
            <p 
              // Classes identiques au premier paragraphe
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Notre société offre un cadre exclusif où se rencontrent collectionneurs d&apos;automobiles classiques et
              propriétaires de chevaux de race, unis par leur amour du raffinement et de l&apos;excellence.
            </p>
            
            {/* ========== Statistiques (3 colonnes) ========== */}
            <div 
              // Classes :
              // - grid : disposition en grille
              // - grid-cols-3 : 3 colonnes égales
              // - gap-8 : espacement de 2rem (32px) entre les colonnes
              // - pt-8 : padding haut de 2rem (32px)
              className="grid grid-cols-3 gap-8 pt-8"
            >
              
              {/* ========== Statistique 1 : Années d'histoire ========== */}
              <div 
                // Classes :
                // - text-center : texte centré
                className="text-center"
              >
                {/* Chiffre */}
                <p 
                  // Classes :
                  // - font-serif : police serif
                  // - text-4xl : texte de 2.25rem (36px)
                  // - text-primary : couleur primaire
                  // - mb-2 : marge bas de 0.5rem (8px)
                  className="font-serif text-4xl text-primary mb-2"
                >
                  100
                </p>
                {/* Label */}
                <p 
                  // Classes :
                  // - text-sm : texte petit
                  // - text-muted-foreground : couleur grisée
                  // - tracking-wider : espacement des lettres large (0.05em)
                  // - uppercase : texte en majuscules
                  className="text-sm text-muted-foreground tracking-wider uppercase"
                >
                  Ans d&apos;Histoire
                </p>
              </div>
              
              {/* ========== Statistique 2 : Membres ========== */}
              <div className="text-center">
                {/* Chiffre */}
                <p className="font-serif text-4xl text-primary mb-2">
                  250+
                </p>
                {/* Label */}
                <p className="text-sm text-muted-foreground tracking-wider uppercase">
                  Membres
                </p>
              </div>
              
              {/* ========== Statistique 3 : Événements par an ========== */}
              <div className="text-center">
                {/* Chiffre */}
                <p className="font-serif text-4xl text-primary mb-2">
                  50+
                </p>
                {/* Label */}
                <p className="text-sm text-muted-foreground tracking-wider uppercase">
                  Événements/An
                </p>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
