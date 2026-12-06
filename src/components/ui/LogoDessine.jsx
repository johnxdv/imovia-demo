import { useRevele } from '../../lib/useRevele'

/**
 * ════════════════════════════════════════════════════════════════════════
 *  LE LOGO IMMOVIA, REDESSINÉ AU TRAIT — ET QUI SE DESSINE.
 * ════════════════════════════════════════════════════════════════════════
 *
 * ─── POURQUOI IL A FALLU LE REFAIRE ─────────────────────────────────────
 *
 * `logo.png` fait 520 × 84 pixels. C'est largement assez pour les 20 px de
 * haut de la barre de navigation, et très insuffisant pour les 222 px du
 * pied de page : on y voyait la pixellisation sur les diagonales, et un
 * logo flou en 222 px est pire qu'un logo absent — il dit que le reste a
 * été fait avec le même soin.
 *
 * Celui-ci est en SVG. Il est net à n'importe quelle taille, il pèse deux
 * kilo-octets, et il n'y a plus de fichier à recharger.
 *
 * ─── IL N'A PAS ÉTÉ REDESSINÉ À L'ŒIL ───────────────────────────────────
 *
 * Toutes les coordonnées ci-dessous sont MESURÉES sur le PNG d'origine,
 * colonne par colonne, en lisant son canal alpha. Le repère est celui du
 * fichier : 520 × 84, hauteur de capitale 74 (de y = 4 à y = 77), graisse
 * de trait 8 — la largeur exacte du « I ».
 *
 * Les sept signes, avec leurs bornes relevées :
 *
 *   I   x 9 → 16      axe 12,5
 *   M   x 43 → 119    montants 47 et 115, sommet du V à y = 68
 *   M   x 145 → 222   montants 149 et 218
 *   O   x 241 → 319   ellipse, centre (280 ; 40,5), rayons 35,5 et 34
 *   V   x 327 → 399   pointe à x 363
 *   I   x 414 → 421   axe 417,5
 *   A   x 436 → 511   pointe à x 474, SANS BARRE — c'est un lambda
 *
 * Le « A » sans barre n'est pas un oubli : la vérification colonne par
 * colonne ne rend qu'un seul segment à mi-hauteur, là où une barre en
 * aurait rendu deux. C'est un parti du dessinateur, et il est repris tel
 * quel.
 *
 * L'« O » déborde d'un pixel en haut et en bas (y 3 → 78 contre 4 → 77) :
 * c'est le débord optique classique d'une forme ronde, sans lequel elle
 * paraîtrait plus petite que les lettres droites. Il est conservé.
 *
 * ─── CHAQUE LETTRE EST UN SEUL TRAIT DE STYLO ───────────────────────────
 *
 * Le « M » ne se dessine pas en quatre morceaux : on monte le montant
 * gauche, on redescend jusqu'au creux, on remonte, on redescend le montant
 * droit. C'est le geste qu'on ferait à la main, et c'est ce qui fait que
 * l'animation ressemble à une écriture plutôt qu'à un assemblage.
 *
 * ─── COMMENT LE TRAIT SE TRACE ──────────────────────────────────────────
 *
 * `pathLength="1"` renormalise chaque chemin : quelle que soit sa longueur
 * réelle, il mesure 1. On peut donc écrire `stroke-dasharray: 1` et
 * `stroke-dashoffset: 1` — un tiret aussi long que le chemin, décalé d'une
 * longueur entière, donc invisible — et l'amener à 0 pour le faire
 * apparaître de son début vers sa fin.
 *
 * Sans `pathLength`, il aurait fallu mesurer les sept chemins à l'exécution
 * et écrire sept longueurs en dur, qu'il aurait fallu recalculer à la
 * moindre retouche.
 *
 * ─── L'OR EST UN DÉGRADÉ, PAS UNE COULEUR ───────────────────────────────
 *
 * Relevé au pixel sur le PNG : #FFC132 au pied du « V », #FFEBAD dans le
 * « A », #FDF0BC à sa pointe droite. L'or s'éclaircit vers la droite. Le
 * peindre d'un ton plat aurait éteint la moitié de la marque.
 *
 * Le dégradé est en `userSpaceOnUse` et borné aux abscisses réelles du
 * « VIA » (331 → 511). En `objectBoundingBox`, chaque lettre aurait reçu
 * le dégradé ENTIER sur sa propre largeur : trois petits dégradés au lieu
 * d'un grand.
 *
 * ─── ACCESSIBILITÉ ──────────────────────────────────────────────────────
 *
 * `role="img"` et un `<title>` : un lecteur d'écran annonce « IMMOVIA » et
 * non sept chemins. Quand le logo est décoratif — le nom est déjà écrit à
 * côté —, passer `decoratif` le sort de l'arbre d'accessibilité.
 */

/**
 * Les sept chemins, dans l'ordre d'écriture. `or` dit qui passe à l'or.
 *
 * EXPORTÉ parce que le rideau d'ouverture trace la même marque. Deux
 * relevés du même PNG auraient divergé à la première retouche, et une
 * marque qui n'a pas tout à fait la même forme à l'ouverture et au pied
 * de page est le genre de défaut qu'on ne voit pas et qu'on sent.
 */
export const SIGNES = [
  { d: 'M12.5 4V77', or: false },
  { d: 'M47 77V4L81 68L115 4V77', or: false },
  { d: 'M149 77V4L183.5 68L218 4V77', or: false },
  // L'ellipse part du sommet et tourne dans le sens horaire, en deux arcs :
  // un arc unique dont le point d'arrivée est le point de départ serait
  // dégénéré, et le navigateur ne tracerait rien.
  { d: 'M280 6.5A35.5 34 0 1 1 280 74.5A35.5 34 0 1 1 280 6.5', or: false },
  { d: 'M331 4L363 77L395 4', or: true },
  { d: 'M417.5 4V77', or: true },
  { d: 'M440 77L474 4L508 77', or: true },
]

/** Le temps que met une lettre à se tracer, et le décalage d'une à l'autre. */
const DUREE = 820
const DECALAGE = 150

export function LogoDessine({ className = '', decoratif = false, titre = 'IMMOVIA' }) {
  const ref = useRevele('0px 0px -8% 0px')

  return (
    <svg
      ref={ref}
      viewBox="0 0 520 84"
      className={`logo-dessine ${className}`}
      role={decoratif ? undefined : 'img'}
      aria-hidden={decoratif || undefined}
      aria-label={decoratif ? undefined : titre}
      focusable="false"
    >
      {!decoratif ? <title>{titre}</title> : null}

      <defs>
        <linearGradient id="or-immovia" gradientUnits="userSpaceOnUse" x1="331" y1="0" x2="511" y2="0">
          <stop offset="0" stopColor="#FFC132" />
          <stop offset="0.48" stopColor="#FED66E" />
          <stop offset="1" stopColor="#FDF0BC" />
        </linearGradient>
      </defs>

      <g
        fill="none"
        strokeWidth="8"
        strokeLinecap="butt"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
      >
        {SIGNES.map((signe, i) => (
          <path
            key={signe.d}
            d={signe.d}
            pathLength="1"
            stroke={signe.or ? 'url(#or-immovia)' : '#FFFFFF'}
            style={{
              transitionDuration: `${DUREE}ms`,
              transitionDelay: `${i * DECALAGE}ms`,
            }}
          />
        ))}
      </g>
    </svg>
  )
}
