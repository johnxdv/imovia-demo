import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/motion'
import { useLangue } from '../../lib/langue'
import { RechercheHero } from './RechercheHero'

/**
 * LA VIDÉO D'ACCUEIL — un seul fichier, à remplacer tel quel.
 *
 * C'est le plan qui porte toute la page : un survol en drone, 7,6 secondes,
 * en boucle et sans son. Déposer un autre fichier à la même adresse suffit à
 * changer l'accueil du site.
 *
 * ─── CE QU'IL A FALLU EN FAIRE ──────────────────────────────────────────
 *
 * La source était en HEVC avec une piste audio, 1080p, 9,7 Mo. Le HEVC est
 * lu par Safari mais PAS par Chrome ni Firefox sur la plupart des systèmes :
 * servi tel quel, l'accueil aurait été noir pour la majorité des visiteurs.
 * Elle est donc transcodée en H.264, qui se lit partout.
 *
 * ─── L'AFFICHE N'EST PAS UN DÉTAIL ──────────────────────────────────────
 *
 * `poster` est la PREMIÈRE IMAGE de cette vidéo, extraite d'elle. Elle
 * s'affiche instantanément pendant que les six méga-octets arrivent, et elle
 * se raccorde donc au plan sans rupture — une autre photographie aurait fait
 * un saut au démarrage. C'est aussi elle que voit quelqu'un dont le
 * navigateur refuse la lecture automatique, ou qui a coupé les vidéos.
 *
 * ─── L'ARRIVÉE N'ATTEND PAS LA VIDÉO ────────────────────────────────────
 *
 * La séquence d'arrivée se déroule sur un minuteur, pas sur le chargement du
 * fichier. C'est délibéré : la faire attendre aurait transformé une
 * connexion lente en écran figé. L'affiche couvre l'écran dès le premier
 * instant, la page se pose dessus, et la vidéo prend le relais quand elle
 * est prête — sans que personne n'ait attendu.
 */
const VIDEO = '/videos/accueil-drone.mp4'
const VIDEO_LEGERE = '/videos/accueil-drone-540.mp4'
const AFFICHE = '/videos/accueil-drone-poster.jpg'

/**
 * DEUX ENCODAGES, ET LE CHOIX SE FAIT AU MONTAGE.
 *
 * 6,4 Mo en 720p, 4,1 Mo en 540p. Sur un téléphone en données cellulaires,
 * deux mégaoctets de différence pour une image qui sera de toute façon
 * réduite à la largeur d'une paume, c'est le genre d'arbitrage qui ne se
 * discute pas.
 *
 * Le choix est fait UNE FOIS, au montage, et non à chaque redimensionnement :
 * changer la source d'une vidéo en cours de lecture la fait repartir de zéro,
 * et personne ne veut voir le plan redémarrer parce qu'il a tourné son
 * téléphone.
 *
 * `<source media>` aurait été plus déclaratif, mais les navigateurs ne
 * réévaluent pas ces conditions de façon fiable — c'est une mécanique prévue
 * pour les images, pas pour les vidéos.
 */
function sourceAdaptee() {
  if (typeof window === 'undefined') return VIDEO
  return window.innerWidth < 768 ? VIDEO_LEGERE : VIDEO
}

/**
 * Hero de la page d'accueil.
 *
 * CE QUI A ÉTÉ RETIRÉ, ET POURQUOI C'EST UN GAIN
 *
 * Le hero jouait une séquence de 240 images — on entrait dans la maison, on
 * traversait le couloir, on montait l'escalier — pilotée au défilement sur
 * trois hauteurs d'écran, puis fondue vers une boucle vidéo. C'était 10,8 Mo
 * d'images et 1,4 Mo de vidéo avant le premier mot lu, trois hauteurs de
 * défilement avant d'atteindre le contenu, et un accueil qui ne montrait le
 * bien qu'au bout du voyage.
 *
 * À la place : une photographie, et rien d'autre. C'est le parti des agences
 * de prestige — la photo porte le design, le texte est court et posé dessus —
 * et c'est aussi la page la plus rapide qu'on puisse servir.
 *
 * LA COMPOSITION est celle d'une couverture : l'accroche en bas à gauche,
 * grande, en serif, avec son emphase en italique ; la ligne de situation en
 * bas à droite ; le module de recherche en pleine largeur sous les deux. Rien
 * au centre — c'est la photo qui l'occupe.
 *
 * LE TEXTE POSÉ SUR LA PHOTO NE SUIT PAS LE THÈME. La photo est sombre dans
 * les deux modes, son encre reste donc ivoire : un titre qui basculerait au
 * noir en mode jour deviendrait illisible sur l'image.
 */
export function Hero() {
  const reduce = useReducedMotion()
  const { t } = useLangue()
  const [source] = useState(sourceAdaptee)

  const apparait = (delai = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EASE, delay: reduce ? 0 : delai },
  })

  return (
    <section
      id="hero"
      // La photographie est sombre dans les deux thèmes : l'encre de la barre
      // doit y rester claire, quel que soit le mode.
      data-entete="sombre"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink"
    >
      {/* La photographie. `fetchPriority` haute et chargement immédiat : c'est
          le plus grand élément de l'écran, donc celui qui décide du temps
          d'affichage perçu. */}
      <video
        src={source}
        poster={AFFICHE}
        autoPlay
        muted
        loop
        playsInline
        // `none` plutôt que `auto` : l'affiche tient l'écran, et rien dans la
        // première seconde ne dépend de la vidéo. La laisser se précipiter sur
        // le réseau l'aurait mise en concurrence avec la police et le CSS, qui
        // eux décident de ce que le visiteur voit.
        preload="none"
        aria-hidden="true"
        // `intro-plan` : l'image monte en exposition et recule dans son cadre
        // pendant que l'interface se pose dedans. Voir `index.css`.
        className="intro-plan absolute inset-0 -z-10 h-full w-full object-cover"
      />

      {/* ════════════════════════════════════════════════════════════════
          LE CLAIR DE LUNE, QUI SE RETIRE.

          Le plan est un château à l'heure dorée. Il ne commence pas là :
          ce voile le tient en bleu de nuit pendant les deux premières
          secondes et demie, et la couleur revient pendant que l'interface
          dérive. C'est un lever de soleil, et c'est le seul moment du site
          où l'image ment — le temps de la faire arriver.

          `mix-blend-mode: color` et pas une opacité : la fusion prend la
          TEINTE du voile et garde la LUMINANCE de l'image dessous, donc
          les hautes lumières restent hautes et les ombres restent des
          ombres. Un aplat bleu en transparence aurait simplement posé un
          film gris uniforme sur la photographie.

          Il est placé ICI, entre la vidéo et les voiles sombres : à
          `-z-10` comme eux, l'ordre de peinture est l'ordre du document.
          Plus bas, il passerait sous l'image ; plus haut, il virerait
          aussi les voiles.

          La section porte `isolate` — sans quoi la fusion irait chercher
          le fond de page comme arrière-plan et déborderait du hero.
          ════════════════════════════════════════════════════════════════ */}
      <div
        aria-hidden="true"
        className="intro-lune pointer-events-none absolute inset-0 -z-10 bg-[#4C6FA8]"
      />

      {/* Les deux voiles. Celui du haut dégage la barre de navigation, celui du
          bas tient l'accroche et le module de recherche. Ils sont écrits en
          valeurs fixes, et non en jetons de thème : ils assombrissent une
          photographie, et une photographie ne s'éclaircit pas parce qu'on est
          passé en mode jour. */}
      <div
        aria-hidden="true"
        className="intro-voile pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-black/55 to-transparent"
      />
      {/* Le voile du bas est dense, et c'est mesuré : la photographie est
          claire dans sa moitié basse — façade blanche, ciel, eau — et l'accroche
          ivoire y disparaissait. Il couvre les deux tiers inférieurs, là où
          vient le texte, et laisse le haut de l'image intact. */}
      <div
        aria-hidden="true"
        className="intro-voile pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[72%] bg-gradient-to-t from-black/90 via-black/65 to-transparent"
      />

      {/*
        LA COMPOSITION EST CELLE DE LA RÉFÉRENCE, RELEVÉE À 1440 PX.

        Le slogan est en bas à gauche, aligné sur la marge de 32 px, en
        64 px / 73,6 px d'interligne / −3,2 px d'interlettrage — soit −0,05 em,
        repris tel quel : c'est lui qui fait tenir une serif de cette taille au
        lieu de la laisser s'étaler. La ligne descriptive est à droite, en
        sans-serif 20 px. Le bloc de recherche est AU CENTRE, et non en pleine
        largeur : deux onglets, puis un champ de 474 px dont le milieu tombe à
        celui de l'écran.

        LE TITRE DE NIVEAU 1 EST LA LIGNE DE DROITE, PAS LE SLOGAN — et c'est
        aussi ce que fait la référence. « L'immobilier, avec exigence et
        proximité » ne dit ni le métier, ni le lieu ; « Vente, location et
        estimation… à Diebling et dans toute la Moselle » dit les deux. Le
        slogan reste le plus gros élément à l'écran, mais en `<p>` : la taille
        est une affaire de composition, le niveau de titre une affaire de sens.
      */}
      {/* L'accroche descend : `pb` réduit, donc tout le bloc du bas glisse
          vers le bas de l'écran. La vidéo gagne en respiration au-dessus, et
          la phrase se pose plus près du module de recherche qu'elle annonce. */}
      <div className="container-large flex flex-1 flex-col justify-end pb-6 pt-32 sm:pb-9">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <motion.p
            {...apparait(0.05)}
            style={{ '--rang': 0 }}
            className="intro-trace-bas font-display text-[length:clamp(2.4rem,4.45vw,4rem)] font-normal leading-[1.15] tracking-[-0.05em] text-[#F2EBDF]"
          >
            <span className="block">{t('accueil.accrocheA')}</span>
            <span className="block">{t('accueil.accrocheB')}</span>
          </motion.p>

          {/* ════════════════════════════════════════════════════════
              LE TITRE DE NIVEAU 1 RESTE, MAIS NE SE VOIT PLUS.

              « Vente, location et estimation de biens d'exception, à
              Diebling et dans toute la Moselle » occupait le bas droit de
              la vidéo. Retirée à l'écran, la phrase ne pouvait pas
              disparaître pour autant : c'est le SEUL `<h1>` de la page
              d'accueil, et c'est la seule ligne du site qui nomme à la fois
              le métier et le lieu. La supprimer, c'est livrer la page
              d'accueil sans titre à un moteur de recherche, et sans point
              d'entrée à un lecteur d'écran qui navigue par titres.

              Elle passe donc en `sr-only` : lue, indexée, invisible.
              L'accroche reste un `<p>` — la taille est une affaire de
              composition, le niveau de titre une affaire de sens, et ce
              n'est pas parce qu'on cache le titre qu'un slogan en devient
              un.

              La place qu'elle libère revient au bouton d'estimation.
              ════════════════════════════════════════════════════════ */}
          <h1 className="sr-only">
            {t('accueil.sousTitreA')}
            {t('accueil.sousTitreEm')}
            {t('accueil.sousTitreB')}
          </h1>

          {/* ════════════════════════════════════════════════════════
              « ESTIMER MON BIEN », EN BAS À DROITE ET À LA FORME DES ONGLETS.

              Il était sous l'accroche, en pilule. Deux formes de verre
              différentes dans le même écran — une pilule et deux onglets à
              angles doux — faisaient deux familles là où il n'en faut
              qu'une. Il reprend donc exactement la géométrie des onglets
              « Acheter » / « Louer » : 47 px de haut, rayon 10, même
              rembourrage. Seule la teinte le distingue, et c'est assez.

              Il tient maintenant le bas droit, à la place de la phrase
              retirée. La composition reste une couverture : l'accroche à
              gauche, l'action à droite, la recherche sous les deux.
              ════════════════════════════════════════════════════════ */}
          <motion.div
            {...apparait(0.18)}
            style={{ '--rang': 1 }}
            className="intro-trace-bas shrink-0 lg:mb-2"
          >
            <Link
              to="/estimer"
              className="verre-liquide verre-liquide-or lueur-appel group/est inline-flex h-[47px] items-center gap-2.5 rounded-[10px] px-6 text-[1rem] text-[#F9F2E9] transition-colors duration-300 ease-plan"
            >
              {t('entete.estimerMonBien')}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/est:translate-x-1"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>

        <motion.div {...apparait(0.3)} className="mt-10 sm:mt-14">
          <RechercheHero />
        </motion.div>
      </div>
    </section>
  )
}
