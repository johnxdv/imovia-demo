import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import {
  JOUR,
  NUIT,
  appliquerTheme,
  themeApplique,
  themeMemorise,
  themeSysteme,
} from '../../lib/theme'

/**
 * L'interrupteur jour / nuit de l'en-tête.
 *
 * UN SEUL BOUTON, DEUX ÉTATS. Pas de menu à trois entrées « clair / sombre /
 * système » : le réglage système est déjà respecté par défaut (voir
 * `src/lib/theme.js`), et l'immense majorité des visiteurs qui touchent à ce
 * bouton veulent l'autre thème tout de suite, pas une préférence à arbitrer.
 *
 * L'ICÔNE MONTRE OÙ L'ON VA, pas où l'on est — une lune quand on est en jour,
 * un soleil quand on est en nuit. C'est la convention la plus répandue, et le
 * libellé accessible lève l'ambiguïté pour ceux qui ne voient pas l'icône.
 *
 * LE PREMIER RENDU NE DEVINE RIEN. Le thème est lu dans l'effet, pas à
 * l'initialisation : au premier passage, le composant ne sait pas encore ce
 * que le script d'`index.html` a posé sur la racine, et une supposition
 * afficherait brièvement la mauvaise icône.
 */
export function ThemeToggle({ className = '', surPhoto = false }) {
  const [theme, setTheme] = useState(JOUR)
  const [appel, setAppel] = useState(false)

  useEffect(() => {
    setTheme(themeApplique())
  }, [])

  /**
   * LE HALO NE SONNE QU'UNE FOIS, ET PAS POUR TOUT LE MONDE.
   *
   * Trois respirations de 1,6 s, soit 4,8 s, puis l'élément disparaît du DOM —
   * pas seulement de l'écran : une animation laissée à tourner sous une
   * opacité nulle continue de coûter des images à composer.
   *
   * Il ne se déclenche pas si le visiteur a déjà choisi un thème : il sait
   * alors que ce bouton existe, le lui signaler reviendrait à le prendre pour
   * un nouveau à chaque visite. Ni, bien sûr, si le système demande à réduire
   * les animations.
   */
  useEffect(() => {
    const dejaChoisi = Boolean(themeMemorise())
    const reduit = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (dejaChoisi || reduit) return undefined
    setAppel(true)
    const id = setTimeout(() => setAppel(false), 4800)
    return () => clearTimeout(id)
  }, [])

  // Le système change d'avis en cours de visite — coucher de soleil, bascule
  // manuelle de macOS — et le site suit, tant que le visiteur n'a rien choisi.
  useEffect(() => {
    const requete = window.matchMedia('(prefers-color-scheme: dark)')
    const suivre = () => {
      if (!document.documentElement.hasAttribute('data-theme')) setTheme(themeSysteme())
    }
    requete.addEventListener('change', suivre)
    return () => requete.removeEventListener('change', suivre)
  }, [])

  const basculer = () => {
    const suivant = theme === NUIT ? JOUR : NUIT
    appliquerTheme(suivant)
    setTheme(suivant)
    setAppel(false)
  }

  const versLaNuit = theme !== NUIT

  return (
    /*
      UNE PASTILLE À DEUX POSITIONS, PAS UNE ICÔNE SEULE.
      La référence pose à cet endroit un galet d'une soixantaine de pixels
      portant deux pastilles — soleil et lune — dont l'active est remplie.
      C'est deux fois plus large qu'une icône unique, et surtout ÇA SE LIT
      COMME UN INTERRUPTEUR : on voit qu'il y a deux états et lequel est en
      cours, sans avoir à survoler ni à deviner ce que fait la lune.

      C'est la réponse au « on le voit un peu plus ». Un clignotement
      permanent aurait été l'autre réponse, et une mauvaise : un élément qui
      clignote sans fin accroche l'œil à chaque fois qu'on essaie de lire
      autre chose, et le critère 2.2.2 des règles d'accessibilité demande
      qu'un contenu qui clignote plus de cinq secondes puisse être arrêté.
      Le halo ci-dessous respire donc TROIS FOIS à l'arrivée, puis se tait —
      il signale, il ne harcèle pas.
    */
    <span className={`relative inline-flex shrink-0 ${className}`}>
      {/* Le halo d'appel, trois respirations puis plus rien. */}
      {appel ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 animate-appel rounded-full bg-brass/35 blur-[6px]"
        />
      ) : null}

      <button
        type="button"
        onClick={basculer}
        aria-label={versLaNuit ? 'Passer en mode nuit' : 'Passer en mode jour'}
        title={versLaNuit ? 'Mode nuit' : 'Mode jour'}
        className={[
          'relative inline-flex h-8 items-center gap-0.5 rounded-full p-1',
          'transition-colors duration-300 ease-plan',
          surPhoto
            ? 'border border-[#F2EBDF]/30 hover:border-[#F2EBDF]/60'
            : 'border border-ink/20 hover:border-brass',
        ].join(' ')}
      >
        {/* Soleil : actif quand on est EN mode jour, c'est-à-dire quand le
            clic mènerait vers la nuit. */}
        <span
          className={[
            'inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-300 ease-plan',
            versLaNuit
              ? surPhoto
                ? 'bg-[#F2EBDF] text-[#1A1613]'
                : 'bg-brass text-sur-or'
              : surPhoto
                ? 'text-[#F2EBDF]/55'
                : 'text-ink/40',
          ].join(' ')}
        >
          <Sun className="h-[0.9rem] w-[0.9rem]" strokeWidth={1.7} aria-hidden="true" />
        </span>

        <span
          className={[
            'inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-300 ease-plan',
            !versLaNuit
              ? surPhoto
                ? 'bg-[#F2EBDF] text-[#1A1613]'
                : 'bg-brass text-sur-or'
              : surPhoto
                ? 'text-[#F2EBDF]/55'
                : 'text-ink/40',
          ].join(' ')}
        >
          <Moon className="h-[0.9rem] w-[0.9rem]" strokeWidth={1.7} aria-hidden="true" />
        </span>
      </button>
    </span>
  )
}
