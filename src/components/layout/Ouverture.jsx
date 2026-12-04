import { SIGNES } from '../ui/LogoDessine'

/**
 * ════════════════════════════════════════════════════════════════════════
 *  LE RIDEAU D'OUVERTURE.
 * ════════════════════════════════════════════════════════════════════════
 *
 * ─── CE QUI A ÉTÉ RELEVÉ CHEZ LA RÉFÉRENCE ──────────────────────────────
 *
 * Son rideau de chargement ne contient que trois choses, vérifiées règle
 * par règle en rouvrant la couche après coup :
 *
 *   • un aplat plein écran en `position: fixed; inset: 0`, brun ;
 *   • au centre EXACT (672 ; 402 dans une fenêtre de 1 440 × 900), une
 *     marque carrée de 96 px — un aplat ivoire découpé par un masque à la
 *     forme de leur logo ;
 *   • collée au bord haut, une barre de 4 px, ivoire, en
 *     `transform-origin: 0 center` et `scaleX(0)` : la progression.
 *
 * Rien d'autre. Pas de texte, rien sur les côtés.
 *
 * ─── CE QUI EST REPRIS ICI ──────────────────────────────────────────────
 *
 * La structure : plein écran, marque au centre, barre de 4 px en haut.
 *
 * ─── ET CE QUI EN DIFFÈRE, VOLONTAIREMENT ───────────────────────────────
 *
 * LE FOND EST LE BLEU NUIT DE LA MAISON (#0c1420), en plaque de verre et
 * non en aplat. Un aplat opaque coupe la page du monde : il n'y a rien
 * derrière, et on attend devant une porte fermée. Ici le plan tourne déjà
 * derrière le dépoli — on voit bouger les masses du château et la lumière
 * du parc sans rien distinguer. On attend devant quelque chose.
 *
 * La sortie en découle : le verre ne se lève pas, il se DÉGIVRE. L'image
 * qu'on devinait depuis le début se révèle être celle sur laquelle on
 * arrive. Rien n'apparaît, tout était là.
 *
 * LA MARQUE EST LE MOT, PAS UN CARRÉ. Leur monogramme est carré, donc il
 * tourne d'un quart de tour sans qu'on voie la reprise. IMMOVIA est un mot
 * de sept lettres et de 520 unités de large : illisible à tout angle qui
 * n'est pas zéro. Il s'inscrit donc, trait par trait.
 *
 * ELLE EST ENTIÈREMENT BLANCHE. Le logo du site passe le « VIA » à l'or,
 * et c'est juste là-bas : il est posé sur de l'ivoire ou sur une
 * photographie, où l'or a de quoi briller. Ici il est seul au milieu d'un
 * écran bleu nuit, et une seule couleur suffit à faire un signal. L'or
 * revient avec la page, où il a un contexte.
 *
 * Les chemins sont IMPORTÉS de `LogoDessine` et non recopiés : deux
 * relevés du même dessin auraient divergé à la première retouche.
 *
 * ─── CE QUE MESURE LA BARRE ─────────────────────────────────────────────
 *
 * Elle court sur un temps fixe, pas sur un pourcentage d'octets reçus — et
 * elle ne ment pas pour autant, parce qu'elle arrive au bout au moment
 * précis où le verre se dégivre. Ce qu'elle annonce arrive vraiment.
 *
 * ─── IL N'A AUCUN ÉTAT ──────────────────────────────────────────────────
 *
 * Pas de minuteur, pas de `useState`, pas de montage conditionnel. Tout
 * est piloté par `data-intro` sur <html> : sans l'attribut, la règle
 * `display: none` s'applique et le rideau n'existe pas. `useArrivee`
 * retire l'attribut au bout de la séquence OU au premier geste.
 *
 * Conséquence directe : les animations réduites et les visites de retour
 * ne le voient jamais, sans qu'une ligne de JavaScript ait à le savoir.
 *
 * ─── IL NE BLOQUE RIEN ──────────────────────────────────────────────────
 *
 * `pointer-events: none` et `aria-hidden`. La page entière est dans le
 * document et lisible par une synthèse vocale pendant tout le rideau : ce
 * n'est pas un écran de chargement qui retient le contenu, c'est une
 * plaque posée par-dessus.
 */
export function Ouverture() {
  return (
    <div className="ouverture" aria-hidden="true">
      {/* La plaque, teintée au bleu nuit du site. Le plan tourne derrière. */}
      <div className="ouverture-verre" />

      {/* La progression, collée au bord haut — 4 px, comme chez eux. */}
      <span className="ouverture-jauge" />

      <svg className="ouverture-marque" viewBox="0 0 520 84" focusable="false">
        <g
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
          strokeMiterlimit="10"
        >
          {SIGNES.map((signe, i) => (
            <path
              key={signe.d}
              className="ouverture-trait"
              d={signe.d}
              // `pathLength` renormalise le chemin à 1, quelle que soit sa
              // longueur réelle : un seul jeu de valeurs suffit pour les
              // sept, et rien n'est à recalculer si un tracé est retouché.
              pathLength="1"
              style={{ '--rang': i }}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
