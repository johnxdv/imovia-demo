/**
 * LES ORBES — trois halos d'or qui flottent derrière le bleu nuit.
 *
 * ─── CE QUE ÇA RÉPARE ───────────────────────────────────────────────────
 *
 * Les trois blocs `fond-nuit` de l'accueil portent déjà deux dégradés figés,
 * l'un en haut à gauche, l'autre en bas à droite. C'est une teinte, pas une
 * matière : une fois la page lue, les trois aplats se ressemblent au point
 * qu'on ne sait plus lequel on regarde. Trois disques qui dérivent lentement
 * donnent au bleu une profondeur et un mouvement propre, sans rien ajouter
 * qu'on ait à lire.
 *
 * ─── UN DÉGRADÉ RADIAL, ET SURTOUT PAS UN FLOU ──────────────────────────
 *
 * `filter: blur()` sur un disque de quarante rem demande au navigateur de
 * peindre la surface, puis de la convoluer, à chaque image d'animation. Sur
 * un téléphone, c'est le genre de détail décoratif qui fait chuter la
 * fluidité de toute la page.
 *
 * Un dégradé radial donne exactement la même image — un bord qui s'évanouit —
 * et ne coûte rien : il est peint une fois, puis simplement déplacé par le
 * processeur graphique. Le flou n'était jamais le but ; le bord doux l'était.
 *
 * ─── OÙ ELLES SONT, ET POURQUOI ELLES DÉBORDENT ─────────────────────────
 *
 * Les trois positions sortent du cadre, et c'est le point : une orbe
 * entièrement visible se lit comme une forme, donc comme un élément de la
 * page. Coupée par le bord du bloc, elle se lit comme une lumière qui vient
 * d'ailleurs. Le bloc parent a déjà `overflow-hidden`, qui fait la coupe.
 *
 * ─── CE QUI EST GARANTI ─────────────────────────────────────────────────
 *
 * Le calque est en `-z-10` dans un parent `isolate` : au-dessus du fond, sous
 * tout le contenu, sans toucher à un seul `z-index` existant. Il est
 * `aria-hidden` et ne reçoit aucun clic. Les textes gardent leur contraste —
 * l'or le plus dense monte à 42 % d'opacité sur un bleu très sombre, ce qui
 * éclaircit le fond de quelques pour cent, loin de ce qui compte pour la
 * lisibilité d'une encre ivoire.
 *
 * Immobiles sous `prefers-reduced-motion` : elles restent, elles ne dérivent
 * plus. Voir `.orbe` dans `src/index.css`.
 */
export function OrbesDorees() {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 block">
      <span className="orbe orbe-1" />
      <span className="orbe orbe-2" />
      <span className="orbe orbe-3" />
    </span>
  )
}
