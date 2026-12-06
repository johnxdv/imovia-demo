import { DE, FR, useLangue } from '../../lib/langue'

/**
 * FR / DE — deux boutons, pas un menu déroulant.
 *
 * À deux langues, un menu demande deux gestes (ouvrir, choisir) pour obtenir
 * ce qu'un couple de boutons donne en un seul, et il cache la langue
 * disponible derrière un libellé. Ici les deux sont visibles, et celle qui est
 * active se lit sans l'ouvrir.
 *
 * `aria-pressed` plutôt que `aria-current` : ce ne sont pas des liens de
 * navigation vers deux adresses, ce sont deux états d'un même réglage.
 */
export function SelecteurLangue({ className = '', surPhoto = false }) {
  const { langue, changer } = useLangue()

  // Sur une photo, le texte doit rester clair quel que soit le thème : le fond
  // est l'image, pas la page.
  const inactif = surPhoto ? 'text-white/55 hover:text-white' : 'text-ink/45 hover:text-ink'
  const actif = surPhoto ? 'text-white' : 'text-ink'

  return (
    <div
      className={`flex items-center font-mono text-[0.68rem] uppercase tracking-[0.08em] ${className}`}
      role="group"
      aria-label="Langue du site — Sprache"
    >
      {[FR, DE].map((code, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className={surPhoto ? 'px-1 text-white/30' : 'px-1 text-ink/25'}>
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => changer(code)}
            aria-pressed={langue === code}
            // Les attributs `lang` sont posés sur les libellés eux-mêmes :
            // « Deutsch » doit être prononcé en allemand par un lecteur
            // d'écran, même au milieu d'une page française.
            lang={code}
            className={`-my-2 py-2 transition-colors duration-200 ease-plan ${
              langue === code ? actif : inactif
            }`}
          >
            {code === FR ? 'FR' : 'DE'}
          </button>
        </span>
      ))}
    </div>
  )
}
