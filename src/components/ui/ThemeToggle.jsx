import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { JOUR, NUIT, appliquerTheme, themeApplique, themeSysteme } from '../../lib/theme'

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

  useEffect(() => {
    setTheme(themeApplique())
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
  }

  const versLaNuit = theme !== NUIT

  return (
    <button
      type="button"
      onClick={basculer}
      aria-label={versLaNuit ? 'Passer en mode nuit' : 'Passer en mode jour'}
      title={versLaNuit ? 'Mode nuit' : 'Mode jour'}
      className={[
        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
        surPhoto ? 'border border-[#F2EBDF]/25 text-[#F2EBDF]/85' : 'border border-ink/15 text-ink/70',
        'transition-colors duration-300 ease-plan hover:border-brass hover:text-brass',
        className,
      ].join(' ')}
    >
      {versLaNuit ? (
        <Moon className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Sun className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.5} aria-hidden="true" />
      )}
    </button>
  )
}
