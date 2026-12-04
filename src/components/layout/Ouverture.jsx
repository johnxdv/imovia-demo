import { SIGNES } from '../ui/LogoDessine'

/**
 * ════════════════════════════════════════════════════════════════════════
 *  LE RIDEAU D'OUVERTURE — la structure de la référence, en verre.
 * ════════════════════════════════════════════════════════════════════════
 *
 * ─── CE QUI A ÉTÉ RELEVÉ CHEZ ELLE ──────────────────────────────────────
 *
 * Trois éléments, pas un de plus, mesurés dans une fenêtre de 1 440 × 900 :
 *
 *   • un aplat plein écran, brun (#140605) ;
 *   • au centre exact, un monogramme carré de 96 px, ivoire, posé en
 *     rotation — la matrice relevée vaut 74,2° ;
 *   • tout en haut, collée au bord, une barre de 4 px de haut en ivoire
 *     (#F9F2E9), en `scaleX` depuis son bord gauche : la progression.
 *
 * C'est la structure reprise ici. Deux écarts, et ils sont voulus.
 *
 * ─── PREMIER ÉCART : LE FOND EST DU VERRE, PAS UN APLAT ─────────────────
 *
 * Un aplat opaque coupe la page du monde pendant trois secondes : il n'y a
 * rien derrière, et on attend devant une porte fermée. Ici le rideau est
 * une plaque de verre dépoli posée SUR le plan, qui tourne déjà derrière.
 * On voit bouger — les masses du château, la lumière du parc, les ombres
 * qui glissent — sans rien distinguer. On attend devant quelque chose.
 *
 * Et la sortie en découle : le verre ne se lève pas, il se DÉGIVRE. Le flou
 * tombe à zéro, la teinte se retire, et l'image qu'on devinait depuis le
 * début se révèle être celle sur laquelle on arrive. Rien n'apparaît, tout
 * était là.
 *
 * ─── SECOND ÉCART : LA MARQUE NE TOURNE PAS ─────────────────────────────
 *
 * Leur monogramme est un CARRÉ : il tourne bien parce qu'il a quatre côtés
 * égaux et aucun sens de lecture. IMMOVIA est un mot de sept lettres et de
 * 520 unités de large. Le faire tourner serait illisible pendant toute la
 * rotation, et un logo illisible ne sert à rien d'autre qu'à faire tourner
 * quelque chose.
 *
 * Il s'inscrit donc, trait par trait, ce que fait déjà le logo du pied de
 * page. Les chemins sont IMPORTÉS de `LogoDessine` et non recopiés : deux
 * relevés du même dessin auraient divergé à la première retouche, et une
 * marque qui n'a pas tout à fait la même forme à l'ouverture et au pied de
 * page est le genre de défaut qu'on ne voit pas et qu'on sent.
 *
 * ─── CE QUE MESURE LA BARRE ─────────────────────────────────────────────
 *
 * Elle court sur un temps fixe, pas sur un pourcentage d'octets reçus — et
 * elle ne ment pas pour autant, parce qu'elle arrive au bout au moment
 * précis où le verre se dégivre. Ce qu'elle annonce arrive vraiment.
 *
 * Une vraie jauge d'octets aurait été pire : elle saute, elle stagne, elle
 * finit d'un coup. On la regarde au lieu de regarder la marque.
 *
 * ─── IL N'A AUCUN ÉTAT ──────────────────────────────────────────────────
 *
 * Pas de minuteur, pas de `useState`, pas de montage conditionnel. Tout est
 * piloté par `data-intro` sur <html>, comme le reste de l'arrivée : sans
 * l'attribut, la règle `display: none` s'applique et il n'existe pas. Le
 * crochet `useArrivee` retire l'attribut au bout de la séquence OU au
 * premier geste, et le rideau disparaît avec.
 *
 * Conséquence directe : les animations réduites et les visites de retour ne
 * le voient jamais, sans qu'une seule ligne de JavaScript ait à le savoir.
 *
 * ─── IL NE BLOQUE RIEN ──────────────────────────────────────────────────
 *
 * `pointer-events: none` et `aria-hidden`. La page entière est dans le
 * document et lisible par une synthèse vocale pendant tout le rideau : ce
 * n'est pas un écran de chargement qui retient le contenu, c'est une plaque
 * posée par-dessus. Quelqu'un qui navigue au clavier atteint la barre de
 * navigation dès la première tabulation — et ce geste met fin à la
 * séquence.
 */
export function Ouverture() {
  return (
    <div className="ouverture" aria-hidden="true">
      {/* La plaque. Le plan tourne derrière, flouté. */}
      <div className="ouverture-verre" />

      {/* La progression, collée au bord haut — 4 px, comme chez eux. */}
      <span className="ouverture-jauge" />

      <svg className="ouverture-marque" viewBox="0 0 520 84" focusable="false">
        <defs>
          {/*
            L'identifiant diffère de celui de `LogoDessine` À DESSEIN. Les
            deux marques coexistent dans le document pendant l'ouverture, et
            deux `<linearGradient>` de même identifiant, c'est un document
            invalide dont le rendu dépend du navigateur.
          */}
          <linearGradient id="or-ouverture" gradientUnits="userSpaceOnUse" x1="331" y1="0" x2="511" y2="0">
            <stop offset="0" stopColor="#FFC132" />
            <stop offset="0.48" stopColor="#FED66E" />
            <stop offset="1" stopColor="#FDF0BC" />
          </linearGradient>
        </defs>

        <g fill="none" strokeWidth="8" strokeLinecap="butt" strokeLinejoin="miter" strokeMiterlimit="10">
          {SIGNES.map((signe, i) => (
            <path
              key={signe.d}
              className="ouverture-trait"
              d={signe.d}
              // `pathLength` renormalise le chemin à 1, quelle que soit sa
              // longueur réelle : un seul jeu de valeurs suffit pour les
              // sept, et rien n'est à recalculer si un tracé est retouché.
              pathLength="1"
              stroke={signe.or ? 'url(#or-ouverture)' : '#FFFFFF'}
              style={{ '--rang': i }}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
