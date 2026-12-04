import { SIGNES } from '../ui/LogoDessine'

/**
 * ════════════════════════════════════════════════════════════════════════
 *  LE RIDEAU D'OUVERTURE — on entre par la marque.
 * ════════════════════════════════════════════════════════════════════════
 *
 * ─── CE QUE FAIT LA RÉFÉRENCE, ET POURQUOI ON NE LE REFAIT PAS ──────────
 *
 * Relevé chez elle : un aplat brun plein écran, et une BARRE DE PROGRESSION
 * ivoire qui se remplit. C'est le rideau de chargement standard, celui de
 * mille sites depuis quinze ans. Il a un défaut de fond : il montre
 * l'attente. Une barre qui avance dit « patientez », et on ne fait pas
 * patienter quelqu'un devant une marque, on la lui montre.
 *
 * Ici il n'y a ni barre, ni pourcentage, ni roue qui tourne. Rien ne dit
 * qu'on attend quelque chose. Il se passe quelque chose, c'est tout.
 *
 * ─── LES TROIS TEMPS ────────────────────────────────────────────────────
 *
 * 1. LA MARQUE S'INSCRIT (0 → 1,16 s). Les sept signes se tracent l'un
 *    après l'autre sur le noir, décalés de 90 ms. Ce sont EXACTEMENT les
 *    chemins du logo du pied de page — `SIGNES` est importé de
 *    `LogoDessine`, pas recopié.
 *
 * 2. UN BATTEMENT (1,16 → 1,4 s). La marque entière, immobile. Sans ce
 *    silence, le tracé et la traversée se lisent comme un seul geste
 *    confus ; avec lui, on a le temps de reconnaître le mot avant qu'il
 *    parte.
 *
 * 3. LA TRAVERSÉE (1,4 → 2,24 s). La marque fonce vers vous — facteur 34,
 *    en ACCÉLÉRANT — et se dissout dans le flou. L'origine de l'échelle
 *    est le centre du « O » : c'est par là qu'on passe.
 *
 *    Puis, au moment où la vitesse est maximale, le rideau TOMBE D'UN COUP,
 *    en 140 ms.
 *
 * ─── POURQUOI UNE COUPE ET PAS UN IRIS ──────────────────────────────────
 *
 * L'ouverture en diaphragme — un disque qui s'agrandit depuis le « O » —
 * était le geste évident. Deux raisons de ne pas le faire.
 *
 * La première est technique : « tout sauf un disque » n'est pas une forme
 * que `clip-path` sait décrire simplement, et les contournements — masque
 * en dégradé radial animé, chemin en règle paire-impaire — repeignent le
 * plein écran à chaque image au lieu de se composer sur le processeur
 * graphique. Payer ça au chargement, c'est-à-dire au moment où la machine
 * décode déjà une vidéo et monte l'application, c'est acheter une saccade.
 *
 * La seconde est de langage : le diaphragme est un procédé des années
 * vingt. La coupe franche, elle, est ce que fait le cinéma moderne — on ne
 * fond pas, on coupe. Et c'est la coupe, pas la transition, qui donne le
 * sentiment d'avoir été projeté quelque part.
 *
 * ─── ET ON ATTERRIT EN MOUVEMENT ────────────────────────────────────────
 *
 * Au moment de la coupe, le plan est déjà éclairé et déjà en train de
 * reculer dans son cadre : on ne tombe pas sur une image fixe, on tombe
 * DANS un mouvement commencé. C'est ce qui fait que la coupe se lit comme
 * une arrivée et non comme un clignement.
 *
 * L'interface, elle, dérive déjà derrière le rideau depuis 1,9 s. Quand il
 * tombe, la barre est à mi-course. Rien ne démarre après la coupe — tout
 * était en route, on nous a seulement ouvert les yeux dessus.
 *
 * ─── IL N'A AUCUN ÉTAT ──────────────────────────────────────────────────
 *
 * Pas de minuteur, pas de `useState`, pas de montage conditionnel. Tout est
 * piloté par `data-intro` sur <html>, comme le reste de l'arrivée : sans
 * l'attribut, la règle `display: none` s'applique et il n'existe pas. Le
 * crochet `useArrivee` retire l'attribut au bout de la séquence OU au
 * premier geste, et le rideau disparaît avec — y compris en pleine
 * traversée, ce qui est exactement le contrat de sortie voulu.
 *
 * Conséquence directe : les animations réduites et les visites de retour ne
 * le voient jamais, sans qu'une seule ligne de JavaScript ait à le savoir.
 *
 * ─── IL NE BLOQUE RIEN ──────────────────────────────────────────────────
 *
 * `pointer-events: none` et `aria-hidden`. La page entière est dans le
 * document et lisible par une synthèse vocale pendant tout le rideau : ce
 * n'est pas un écran de chargement qui retient le contenu, c'est une image
 * posée par-dessus. Quelqu'un qui navigue au clavier atteint la barre dès
 * la première tabulation — et ce geste met fin à la séquence.
 */

/** Le centre du « O » dans le repère du logo (520 × 84), en pour cent. */
const OEIL_X = (280 / 520) * 100
const OEIL_Y = (40.5 / 84) * 100

export function Ouverture() {
  return (
    <div className="ouverture" aria-hidden="true">
      {/* L'aplat. Il ne bouge pas, il ne s'ouvre pas : il tombe. */}
      <div className="ouverture-rideau" />

      <svg
        className="ouverture-marque"
        viewBox="0 0 520 84"
        // L'échelle part du centre du « O », pas du centre de la marque :
        // c'est la différence entre un logo qui grossit et un passage.
        style={{ transformOrigin: `${OEIL_X}% ${OEIL_Y}%` }}
        focusable="false"
      >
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
