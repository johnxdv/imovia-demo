/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // LE THÈME CLAIR/SOMBRE PASSE PAR DES VARIABLES, PAS PAR `dark:`.
  //
  // Le site compte environ sept cents occurrences de `bg-ink`, `text-stone`,
  // `text-ink`… Doubler chacune d'une variante `dark:` aurait été sept cents
  // occasions d'en oublier une, et autant de contrastes à vérifier un par un.
  //
  // À la place, les JETONS CHANGENT DE VALEUR et les classes ne bougent pas :
  // `bg-ink` veut dire « le fond de la page », `text-ink` « l'encre du texte »,
  // et les deux basculent ensemble quand `data-theme` change (voir les
  // variables dans `src/index.css`). Une seule règle à tenir, et le mode nuit
  // couvre tout le site du premier coup — y compris les pages qu'on n'a pas
  // rouvertes.
  //
  // Les variables portent des CANAUX (« 248 243 234 ») et non des
  // hexadécimaux : c'est ce qui permet à Tailwind d'y injecter son alpha, et
  // donc à `bg-ink/95` ou `text-ink/70` de continuer à fonctionner.
  darkMode: ['class', '[data-theme="nuit"]'],
  theme: {
    extend: {
      colors: {
        /* ---- Jetons sémantiques, pilotés par le thème ------------------ */
        fond: 'rgb(var(--c-fond) / <alpha-value>)',
        'fond-2': 'rgb(var(--c-fond-2) / <alpha-value>)',
        surface: 'rgb(var(--c-surface) / <alpha-value>)',
        encre: 'rgb(var(--c-encre) / <alpha-value>)',
        or: 'rgb(var(--c-or) / <alpha-value>)',
        'or-fond': 'rgb(var(--c-or-fond) / <alpha-value>)',
        // Encre posée SUR un aplat d'or. Presque noire dans les deux modes :
        // l'or est clair de jour comme de nuit, et une encre qui basculerait
        // avec le thème deviendrait illisible la nuit (ivoire sur or).
        'sur-or': 'rgb(var(--c-sur-or) / <alpha-value>)',
        ligne: 'rgb(var(--c-ligne) / <alpha-value>)',

        /* ---- Palette littérale, conservée ------------------------------ */
        //
        // Elle ne pilote plus le fond ni le texte — les surcharges par
        // propriété, plus bas, s'en chargent — mais elle reste la source des
        // DÉGRADÉS (`from-ink`), des anneaux et des remplissages SVG, où une
        // valeur fixe est ce qu'on veut : le voile posé sur une photo doit
        // être sombre de jour comme de nuit.
        ink: '#10141C',
        stone: '#EDEAE3',
        brass: '#B08D57',
        'brass-sombre': '#84683E',
        bottle: '#1F3B2E',
        // Laiton du parcours d'estimation — voir `.panneau-verre`.
        laiton: '#C9A16B',
        'laiton-texte': '#8A6224',
      },

      /* ---- Les classes existantes, réinterprétées -------------------- */
      //
      // Même nom, deux sens selon la propriété : `bg-ink` est le FOND de la
      // page, `text-ink` son ENCRE. C'est déjà ainsi que le site les employait
      // — `bg-ink text-stone` sur les sections sombres, `bg-white text-ink`
      // sur les panneaux clairs — et c'est ce qui rend la bascule possible
      // sans toucher au balisage.
      backgroundColor: {
        ink: 'rgb(var(--c-fond) / <alpha-value>)',
        stone: 'rgb(var(--c-fond-2) / <alpha-value>)',
        white: 'rgb(var(--c-surface) / <alpha-value>)',
        brass: 'rgb(var(--c-or-fond) / <alpha-value>)',
        'brass-sombre': 'rgb(var(--c-or) / <alpha-value>)',
      },
      textColor: {
        ink: 'rgb(var(--c-encre) / <alpha-value>)',
        stone: 'rgb(var(--c-encre) / <alpha-value>)',
        brass: 'rgb(var(--c-or) / <alpha-value>)',
        'brass-sombre': 'rgb(var(--c-or) / <alpha-value>)',
      },
      borderColor: {
        ink: 'rgb(var(--c-encre) / <alpha-value>)',
        stone: 'rgb(var(--c-ligne) / <alpha-value>)',
        white: 'rgb(var(--c-ligne) / <alpha-value>)',
        brass: 'rgb(var(--c-or) / <alpha-value>)',
      },
      divideColor: {
        ink: 'rgb(var(--c-ligne) / <alpha-value>)',
        white: 'rgb(var(--c-ligne) / <alpha-value>)',
      },
      ringColor: {
        brass: 'rgb(var(--c-or) / <alpha-value>)',
      },

      fontFamily: {
        // Deux familles principales + une utilitaire monospace.
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        // Sans-serif du seul parcours d'estimation (texte courant et libellés
        // de son panneau) — voir `.tunnel-estimation` dans `src/index.css`.
        grotesk: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Échelle éditoriale généreuse.
        // L'ÉCHELLE EST RELEVÉE SUR MESURE.
        //
        // Les titres de section de la référence font 64 px, interligne 73,6 px
        // (1,15) et interlettrage −3,2 px — soit −0,05 em —, et ses grands
        // titres montent à 96 px. L'échelle d'ici plafonnait à 44 px : à cette
        // taille, une serif ne porte pas une page, elle la légende.
        //
        // Les trois crans suivent donc les mesures relevées, et l'interlettrage
        // négatif de −0,05 em est repris tel quel : c'est lui qui fait tenir
        // une serif de grande taille au lieu de la laisser s'étaler.
        'display-xl': ['clamp(3rem, 7.4vw, 6rem)', { lineHeight: '1.08', letterSpacing: '-0.05em' }],
        'display-lg': ['clamp(2.5rem, 5.4vw, 4.5rem)', { lineHeight: '1.12', letterSpacing: '-0.05em' }],
        'display-md': ['clamp(2.1rem, 4.2vw, 4rem)', { lineHeight: '1.15', letterSpacing: '-0.05em' }],
        'display-sm': ['clamp(1.6rem, 2.6vw, 2.25rem)', { lineHeight: '1.18', letterSpacing: '-0.04em' }],
      },
      letterSpacing: {
        micro: '0.18em',
      },
      maxWidth: {
        // Largeur des sections « pleine page » — carrousels, grille des villes,
        // bandes photographiques. La référence n'a pas de largeur maximale :
        // elle laisse 3,2 rem de marge de chaque côté et prend tout le reste.
        // On en garde l'esprit, avec un plafond pour les très grands écrans,
        // où une bande de deux mètres de large cesse d'être lisible.
        large: '1800px',
        // Largeur de tout le site sur grand écran.
        //
        // Valeur d'origine, retrouvée après deux allers-retours : élargie à
        // 1848 px (+40 %), la bande occupait tout le 27 pouces et se lisait
        // trop large ; resserrée à 1109 px (−40 %), le site paraissait trop
        // fin sur toutes les pages. Les 1320 px d'origine sont le bon
        // réglage — ne pas y retoucher sans une raison mesurée.
        //
        // Les écrans du parcours d'estimation avaient porté leurs propres
        // largeurs pendant ces deux passes ; ils sont eux aussi revenus à
        // leurs valeurs de base, sans surcharge par point de rupture.
        content: '1320px',
      },
      transitionTimingFunction: {
        plan: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        // Respiration du halo derrière le CTA d'estimation — opacité seule.
        'cta-breath': {
          '0%, 100%': { opacity: '0.25' },
          '50%': { opacity: '0.65' },
        },
        // Scintillement de l'étincelle, désynchronisé du halo.
        'sparkle-shimmer': {
          '0%, 100%': { opacity: '0.72' },
          '50%': { opacity: '1' },
        },
        // Liseré Brass qui tourne autour du CTA (arc conique en rotation).
        'border-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        // Reflet diagonal : un seul passage, puis pause sur le reste du cycle.
        shine: {
          '0%, 62%': { transform: 'translateX(-160%) skewX(-14deg)' },
          '100%': { transform: 'translateX(360%) skewX(-14deg)' },
        },
        // Chiffre en cours de formation : les blocs floutés respirent en opacité
        // et s'étirent à peine. `scaleX` plutôt qu'une largeur animée — composite
        // GPU, aucun recalcul de mise en page à chaque image.
        'figure-forming': {
          '0%, 100%': { opacity: '0.5', transform: 'scaleX(0.97)' },
          '50%': { opacity: '0.92', transform: 'scaleX(1.03)' },
        },
        // Étincelles qui s'allument autour du chiffre, une à une.
        'spark-twinkle': {
          '0%, 100%': { opacity: '0', transform: 'scale(0.55)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        // Arrivée du CTA final : léger rebond, joué une seule fois.
        'cta-pop': {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '60%': { opacity: '1', transform: 'scale(1.02)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        // Halo d'appel de la bascule jour/nuit : trois respirations, et
        // c'est le composant qui retire l'élément au bout de 4,8 s — l'arrêt
        // n'est pas écrit ici, parce qu'une animation « 3 fois » laissée en
        // place continue de se composer après son dernier tour.
        appel: {
          '0%, 100%': { opacity: '0', transform: 'scale(0.9)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        // Pastille « ouvert maintenant » : une respiration lente, pas un
        // clignotement. Un point qui s'éteint franchement attire l'œil comme
        // une alarme ; celui-ci signale une présence.
        pouls: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.45', transform: 'scale(0.82)' },
        },
        // Curseur de saisie du champ de recherche d'accueil. `step-end` dans
        // l'animation, et non une courbe : un curseur de terminal ne s'estompe
        // pas, il est allumé ou éteint. La durée de 1,1 s est celle relevée sur
        // la référence.
        caret: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        // Clignotement du bâtiment armé sur la carte, en attente du second
        // geste de confirmation — opacité seule, appliquée au `<path>` SVG.
        'building-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both',
        'cta-breath': 'cta-breath 2.8s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'sparkle-shimmer': 'sparkle-shimmer 2.8s cubic-bezier(0.4, 0, 0.6, 1) 0.7s infinite',
        'border-spin': 'border-spin 4s linear infinite',
        shine: 'shine 3.8s cubic-bezier(0.4, 0, 0.2, 1) infinite',
        // Tour plus lent pour les grands cadres (carte) : à surface égale, une
        // même vitesse angulaire y paraîtrait bien plus agitée que sur un bouton.
        'border-spin-slow': 'border-spin 6s linear infinite',
        'cta-pop': 'cta-pop 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both',
        // Décor d'anticipation de la fenêtre de confirmation. Les durées sont
        // premières entre elles : les blocs et les étincelles ne retombent
        // jamais en phase, le motif ne se laisse pas mémoriser.
        'figure-forming': 'figure-forming 2.3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spark-twinkle': 'spark-twinkle 3.1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        caret: 'caret 1.1s step-end infinite',
        pouls: 'pouls 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        appel: 'appel 1.6s cubic-bezier(0.4, 0, 0.6, 1) 3',
        'building-blink': 'building-blink 0.9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
