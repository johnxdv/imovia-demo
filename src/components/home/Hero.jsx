import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/motion'
import { useLangue } from '../../lib/langue'
import { RechercheHero } from './RechercheHero'

/**
 * LA PHOTO D'ACCUEIL — un seul fichier, à remplacer tel quel.
 *
 * C'est le visuel qui porte toute la page : il n'est ni découpé, ni décliné,
 * ni recomposé ailleurs. Déposer une autre image à la même adresse suffit à
 * changer l'accueil du site, sans toucher à une ligne de code.
 *
 * Format attendu : paysage, 2 000 px de large au moins, sujet dans la moitié
 * haute — le bas de l'image est couvert par l'accroche et le module de
 * recherche.
 */
const PHOTO = '/images/accueil-hero.jpg'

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
      <img
        src={PHOTO}
        alt=""
        aria-hidden="true"
        width={2200}
        height={1650}
        fetchpriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />

      {/* Les deux voiles. Celui du haut dégage la barre de navigation, celui du
          bas tient l'accroche et le module de recherche. Ils sont écrits en
          valeurs fixes, et non en jetons de thème : ils assombrissent une
          photographie, et une photographie ne s'éclaircit pas parce qu'on est
          passé en mode jour. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-44 bg-gradient-to-b from-black/55 to-transparent"
      />
      {/* Le voile du bas est dense, et c'est mesuré : la photographie est
          claire dans sa moitié basse — façade blanche, ciel, eau — et l'accroche
          ivoire y disparaissait. Il couvre les deux tiers inférieurs, là où
          vient le texte, et laisse le haut de l'image intact. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[72%] bg-gradient-to-t from-black/90 via-black/65 to-transparent"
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
      <div className="container-large flex flex-1 flex-col justify-end pb-12 pt-32 sm:pb-16">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <motion.p
            {...apparait(0.05)}
            className="font-display text-[length:clamp(2.4rem,4.45vw,4rem)] font-normal leading-[1.15] tracking-[-0.05em] text-[#F2EBDF]"
          >
            <span className="block">{t('accueil.accrocheA')}</span>
            <span className="block">{t('accueil.accrocheB')}</span>
          </motion.p>

          <motion.h1
            {...apparait(0.18)}
            className="max-w-[24rem] font-sans text-[1.25rem] font-normal leading-[1.3] tracking-[-0.0125em] text-[#F2EBDF]/85 lg:pb-2 lg:text-right"
          >
            {t('accueil.sousTitreA')}
            {/* L'italique est en serif, comme chez eux : c'est le contraste
                entre la sans-serif de la phrase et l'italique de la serif qui
                fait l'accent, pas l'inclinaison seule. */}
            <em className="font-display text-[1.3rem] italic">{t('accueil.sousTitreEm')}</em>
            {t('accueil.sousTitreB')}
          </motion.h1>
        </div>

        <motion.div {...apparait(0.3)} className="mt-10 sm:mt-14">
          <RechercheHero />
        </motion.div>
      </div>
    </section>
  )
}
