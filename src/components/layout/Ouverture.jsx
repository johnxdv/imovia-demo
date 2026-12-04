/**
 * ════════════════════════════════════════════════════════════════════════
 *  LE RIDEAU D'OUVERTURE — le mécanisme de la référence, en verre.
 * ════════════════════════════════════════════════════════════════════════
 *
 * ─── CE QUI A ÉTÉ RELEVÉ CHEZ ELLE, RÈGLE PAR RÈGLE ─────────────────────
 *
 * Trois éléments, pas un de plus :
 *
 *   • un aplat plein écran en `position: fixed; inset: 0`, brun ;
 *   • au centre exact, une marque CARRÉE de 9,6 rem, en aplat ivoire
 *     DÉCOUPÉ PAR UN MASQUE à la forme de leur logo ;
 *   • collée au bord haut, une barre de 4 px, ivoire, en
 *     `transform-origin: 0 center` et `scaleX(0)` : la progression.
 *
 * Et le mouvement, qui est tout le sujet :
 *
 *     animation: 0.84s cubic-bezier(0.65, 0, 0.35, 1) infinite loaderSpin
 *     @keyframes loaderSpin { 100% { transform: rotate(90deg) } }
 *
 * UN QUART DE TOUR, RÉPÉTÉ. Pas une rotation continue : la marque part de
 * zéro, tourne de 90°, et le cycle recommence. Avec cette courbe — lente
 * aux deux bouts, rapide au milieu — chaque quart de tour est un geste
 * net qui s'arrête, et c'est ce tictac qu'on remarque.
 *
 * ─── POURQUOI LA REPRISE À ZÉRO NE SE VOIT PAS ──────────────────────────
 *
 * Parce que la marque est à SYMÉTRIE D'ORDRE QUATRE : tournée d'un quart
 * de tour, elle se superpose exactement à elle-même. Le retour de 90° à 0°
 * entre deux cycles est donc invisible, alors même qu'on voit parfaitement
 * la rotation aux angles intermédiaires — un carré à 45° est un losange.
 *
 * C'EST LA CONDITION DE TOUT LE GESTE, et c'est elle qui décide de la
 * marque employée ici.
 *
 * ─── CE QUE J'AI ESSAYÉ AVANT, ET POURQUOI C'ÉTAIT FAUX ─────────────────
 *
 * J'avais mis le mot IMMOVIA qui s'inscrit trait par trait. C'était un
 * autre geste : une signature qu'on pose, pas un mécanisme qui tourne. La
 * différence n'est pas une nuance de goût — un tracé a un début et une
 * fin, donc il DIT quelque chose et se termine ; une rotation ne dit rien
 * et ne finit pas, elle occupe le temps. C'est exactement ce qu'on attend
 * d'un rideau de chargement, et c'est pour ça que le leur fonctionne.
 *
 * Et le mot ne pouvait pas tourner : sept lettres de 520 unités de large
 * sont illisibles à tout angle qui n'est pas zéro.
 *
 * ─── LA MARQUE CARRÉE D'IMMOVIA EXISTE DÉJÀ ─────────────────────────────
 *
 * C'est `public/favicon.svg` : quatre équerres aux angles et une croix de
 * visée au centre. Elle est à symétrie d'ordre quatre — la condition est
 * remplie —, elle appartient à la maison depuis le premier jour, et elle
 * dit le métier : on cadre, on vise, on repère. Rien n'a été inventé pour
 * ce rideau.
 *
 * DEUX ÉCARTS avec le fichier d'icône, et ils tiennent à la taille :
 *
 *   • la croix y est dessinée avec une branche à 50 % d'opacité, un truc
 *     de lisibilité à 32 px. À 96 px il ne sert plus à rien, et surtout il
 *     CASSERAIT la symétrie d'ordre quatre : la branche faible passerait
 *     d'horizontale à verticale, et le retour à zéro deviendrait un
 *     à-coup visible à chaque cycle. Les deux branches sont donc égales ;
 *   • la graisse passe de 1,6 à 1,25 unité. Une icône est dessinée grasse
 *     pour survivre à 16 px ; agrandie trois fois telle quelle, elle
 *     devient lourde.
 *
 * ─── LE FOND EST DU VERRE, ET C'EST LE SEUL VRAI ÉCART ──────────────────
 *
 * Un aplat opaque coupe la page du monde : il n'y a rien derrière, on
 * attend devant une porte fermée. Ici le rideau est une plaque dépolie
 * posée SUR le plan, qui tourne déjà. On voit bouger les masses du château
 * et la lumière du parc sans rien distinguer.
 *
 * La sortie en découle : le verre ne se lève pas, il se DÉGIVRE. L'image
 * qu'on devinait depuis le début se révèle être celle sur laquelle on
 * arrive. Rien n'apparaît, tout était là.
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

/**
 * LA MARQUE CARRÉE, reprise de `public/favicon.svg`.
 *
 * Les quatre équerres se déduisent l'une de l'autre par quart de tour,
 * et la croix est symétrique : l'ensemble se superpose à lui-même tous
 * les 90°. Toute retouche doit préserver cette propriété, sans quoi le
 * tictac se met à sauter à chaque cycle.
 */
const EQUERRES = ['M7 11 V7 H11', 'M25 11 V7 H21', 'M7 21 V25 H11', 'M25 21 V25 H21']
const CROIX = ['M16 10 V22', 'M10 16 H22']

export function Ouverture() {
  return (
    <div className="ouverture" aria-hidden="true">
      {/* La plaque. Le plan tourne derrière, flouté. */}
      <div className="ouverture-verre" />

      {/* La progression, collée au bord haut — 4 px, comme chez eux. */}
      <span className="ouverture-jauge" />

      {/*
        DEUX ÉLÉMENTS IMBRIQUÉS, ET C'EST OBLIGATOIRE.

        Le tictac écrit `transform: rotate()` en boucle ; la sortie écrit
        `transform: scale()` une fois. Deux animations ne peuvent pas se
        partager la même propriété sur le même élément — la seconde
        déclarée écrase la première. L'enveloppe porte donc la sortie, et
        le dessin porte la rotation.
      */}
      <div className="ouverture-marque">
        <svg className="ouverture-tic" viewBox="0 0 32 32" focusable="false">
          <g fill="none" strokeWidth="1.25" strokeLinecap="square">
            {EQUERRES.map((d) => (
              <path key={d} d={d} stroke="#F9F2E9" />
            ))}
            {/* La croix de visée en or : c'est la seule couleur de
                l'ouverture, et elle annonce celle de la marque. */}
            {CROIX.map((d) => (
              <path key={d} d={d} stroke="#C9A66B" />
            ))}
          </g>
        </svg>
      </div>
    </div>
  )
}
