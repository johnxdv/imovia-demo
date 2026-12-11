import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { PropertyCard } from '../ui/PropertyCard'
import { useLangue } from '../../lib/langue'

/**
 * LE CARROUSEL DE BIENS, À LA COMPOSITION DE LA RÉFÉRENCE.
 *
 * Relevé à 1440 px, et c'est la section la plus reconnaissable de leur page :
 *
 *   — un RAIL À GAUCHE, large de 198 px, qui porte une puce et un intitulé en
 *     sans-serif 14 px. Il ne défile pas avec le ruban : il nomme ce qu'on est
 *     en train de regarder et reste en place pendant qu'on fait défiler ;
 *   — le RUBAN à droite du rail, qui déborde volontairement du bord droit de
 *     l'écran : c'est ce débordement qui dit qu'il y a une suite, mieux que ne
 *     le ferait une flèche ;
 *   — les COMMANDES EN BAS À GAUCHE — précédent, suivant, pause —, en pavés de
 *     52 × 45 px au rayon de 8 px, alignés non pas sur la marge de la page
 *     mais sur le bord gauche du ruban ;
 *   — les POINTS à leur droite, un par page de cartes ;
 *   — le BOUTON DE SORTIE en bas à droite, à l'autre bout de la même ligne.
 *
 * Cartes : photographie en 3:2 (448 × 295 relevés), pas de 468 px, soit 20 px
 * entre deux.
 *
 * ─── POURQUOI IL DÉFILE TOUT SEUL ───────────────────────────────────────
 *
 * Parce que le leur le fait, et que le bouton pause n'a pas de sens sans
 * cela : un carrousel qui n'avance pas n'a rien à mettre en pause. Deux
 * garde-fous, cependant, que l'on doit à qui regarde :
 *
 *   — le défilement s'arrête au survol et à la prise de focus clavier, sinon
 *     la carte qu'on vise se dérobe au moment du clic ;
 *   — il ne démarre pas du tout si le système demande à réduire les
 *     animations. Dans ce cas le bouton pause disparaît aussi : proposer de
 *     mettre en pause ce qui ne bouge pas serait un faux bouton.
 */

/**
 * VITESSE DU DÉFILEMENT, EN PIXELS PAR SECONDE.
 *
 * 22 px/s : une carte de 468 px met environ vingt secondes à traverser. C'est
 * lent — assez pour qu'on lise un prix sans courir après —, mais le mouvement
 * est perceptible dès qu'on pose les yeux dessus, ce qui est tout l'objet.
 * Au-delà de 40 px/s le ruban devient un défilé et on ne lit plus rien.
 */
const VITESSE = 22

/**
 * LA LARGEUR D'UNE CARTE DANS LE RUBAN, aux quatre paliers.
 *
 * ─── POURQUOI UNE CONSTANTE ET NON DEUX CHAÎNES ─────────────────────────
 *
 * Le ruban contient la liste des biens PUIS sa copie, qui sert à refermer
 * la boucle sans couture. Les deux doivent avoir exactement la même largeur,
 * sinon le raccord se décale et la boucle sursaute. Écrite deux fois, la
 * valeur aurait divergé à la première retouche : on ajuste un palier d'un
 * côté, on oublie l'autre, et le défaut ne se voit qu'au moment du raccord.
 *
 * ─── POURQUOI ELLES ONT RÉTRÉCI ─────────────────────────────────────────
 *
 * 80 / 46 / 38 / 31 % devenaient 62 / 36 / 28 / 23 %. Sur grand écran on
 * voit maintenant plus de quatre biens au lieu de trois : un ruban se lit
 * comme une sélection, et une sélection a besoin qu'on en voie plusieurs
 * termes à la fois. Sur téléphone, les 62 % laissent voir le bord de la
 * carte suivante, ce qui dit qu'on peut faire glisser — l'ancienne valeur
 * remplissait presque tout l'écran et le ruban passait pour une seule carte.
 *
 * La même largeur sert aux deux carrousels de l'accueil, « à vendre » et
 * « en location », qui sont deux montages du même composant : les deux
 * rangées restent donc alignées l'une sous l'autre.
 */
const LARGEUR_CARTE = 'w-[62%] shrink-0 sm:w-[36%] lg:w-[28%] xl:w-[23%]'


export function CarrouselBiens({
  intitule,
  titre,
  chapeau,
  biens,
  lienTout,
  serre = false,
  sens = 1,
  badge,
}) {
  const { t } = useLangue()
  const reduire = useReducedMotion()
  const rubanRef = useRef(null)
  const [peutReculer, setPeutReculer] = useState(false)
  const [peutAvancer, setPeutAvancer] = useState(false)
  const [enPause, setEnPause] = useState(false)
  const [survol, setSurvol] = useState(false)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(1)

  /** Largeur d'un cran : une carte plus l'écart qui la suit. */
  const pas = () => {
    const el = rubanRef.current
    if (!el) return 0
    const carte = el.firstElementChild
    if (!carte) return el.clientWidth * 0.8
    const suivante = carte.nextElementSibling
    return suivante
      ? suivante.getBoundingClientRect().left - carte.getBoundingClientRect().left
      : carte.getBoundingClientRect().width + 20
  }

  const relire = useCallback(() => {
    const el = rubanRef.current
    if (!el) return
    const marge = 8
    setPeutReculer(el.scrollLeft > marge)
    setPeutAvancer(el.scrollLeft + el.clientWidth < el.scrollWidth - marge)

    // Une « page » vaut un écran de ruban. Les points en comptent autant, et
    // le point allumé se déduit du défilement réel — le doigt peut déplacer
    // le ruban sans passer par les commandes.
    const parPage = Math.max(1, Math.round(el.clientWidth / (pas() || el.clientWidth)))
    const total = Math.max(1, Math.ceil(el.children.length / parPage))
    setPages(total)
    const restant = el.scrollWidth - el.clientWidth
    setPage(restant > 0 ? Math.round((el.scrollLeft / restant) * (total - 1)) : 0)
  }, [])

  useEffect(() => {
    relire()
    const el = rubanRef.current
    if (!el) return undefined
    el.addEventListener('scroll', relire, { passive: true })
    window.addEventListener('resize', relire)
    return () => {
      el.removeEventListener('scroll', relire)
      window.removeEventListener('resize', relire)
    }
  }, [relire, biens])

  const glisser = useCallback((sens) => {
    const el = rubanRef.current
    if (!el) return
    el.scrollBy({ left: sens * pas(), behavior: 'smooth' })
  }, [])

  // Les flèches gardent leur sens quand le ruban boucle : avec une liste
  // doublée, on n'est jamais « au bout », et les désactiver n'aurait plus
  // d'objet. Elles restent donc toujours actives tant que le défilement tourne.
  const boucle = !reduire

  /**
   * LE DÉFILEMENT CONTINU.
   *
   * Pas un `setInterval` qui saute d'une carte toutes les cinq secondes : le
   * ruban GLISSE, quelques dixièmes de pixel à chaque image. C'est la
   * différence entre un diaporama et un mouvement — et c'est le mouvement qui
   * était demandé.
   *
   * LA BOUCLE EST SANS COUTURE PARCE QUE LA LISTE EST DOUBLÉE. Le ruban
   * contient deux fois les mêmes biens ; dès que le défilement a parcouru la
   * première moitié, on retranche cette moitié à `scrollLeft`. L'image
   * affichée est identique au pixel près, donc le saut ne se voit pas, et il
   * n'y a ni retour en arrière ni à-coup à la fin.
   *
   * `deltaTemps` plutôt qu'un pas fixe par image : sur un écran à 120 Hz, un
   * pas fixe ferait défiler deux fois plus vite que sur un écran à 60.
   */
  useEffect(() => {
    if (reduire || enPause || survol) return undefined
    const el = rubanRef.current
    if (!el) return undefined

    let image
    let precedent = performance.now()
    // LA POSITION EST TENUE ICI, PAS RELUE DANS LE DOM.
    //
    // Première version : `el.scrollLeft = el.scrollLeft + VITESSE * delta`.
    // Elle ne marchait pas, et pour une raison qui ne se voit pas à la
    // lecture — à 120 images par seconde, l'incrément vaut 0,18 px, et
    // `scrollLeft` RELU rend une valeur arrondie. Les 0,18 px écrits étaient
    // perdus au tour suivant : le ruban avançait de six pixels puis se figeait.
    //
    // La position vit donc en nombre flottant dans cette variable, qui est la
    // seule source de vérité ; le DOM ne fait que la recevoir. On ajoute le
    // défilement que l'utilisateur a pu faire lui-même entre deux images, pour
    // que la reprise parte d'où son doigt s'est arrêté.
    let position = el.scrollLeft
    // Un ruban qui recule démarre à zéro, donc au bord gauche : il franchirait
    // le repli à la première image et sauterait d'une demi-longueur sous les
    // yeux du visiteur. On le pose d'emblée au milieu de la liste doublée, où
    // il a de la matière des deux côtés.
    if (sens < 0 && position === 0) {
      const moitieInitiale = el.scrollWidth / 2
      if (moitieInitiale > 0) {
        position = moitieInitiale
        el.scrollLeft = position
      }
    }
    let dernierEcrit = position

    const avancer = (maintenant) => {
      const delta = Math.min(maintenant - precedent, 100) / 1000
      precedent = maintenant

      // Un écart entre ce qu'on a écrit et ce que le ruban affiche signifie
      // que quelqu'un l'a déplacé à la main : on repart de là.
      if (Math.abs(el.scrollLeft - dernierEcrit) > 2) position = el.scrollLeft

      // LE SENS. `sens` vaut +1 (vers la droite, le défaut) ou −1.
      //
      // Le repli est symétrique : vers la droite on retranche une moitié dès
      // qu'on l'a dépassée, vers la gauche on en AJOUTE une dès qu'on passe
      // sous zéro. Dans les deux cas l'image servie est identique au pixel —
      // la liste est doublée — donc le saut ne se voit pas.
      const moitie = el.scrollWidth / 2
      position += sens * VITESSE * delta
      if (moitie > 0) {
        if (position >= moitie) position -= moitie
        else if (position < 0) position += moitie
      }

      el.scrollLeft = position
      dernierEcrit = el.scrollLeft
      image = requestAnimationFrame(avancer)
    }

    image = requestAnimationFrame(avancer)
    return () => cancelAnimationFrame(image)
  }, [reduire, enPause, survol, sens])

  if (!biens?.length) return null

  const commande =
    'inline-flex h-[45px] w-[52px] items-center justify-center rounded-[8px] border border-ink/15 text-ink/70 transition-colors duration-300 ease-plan hover:border-brass hover:text-brass disabled:pointer-events-none disabled:opacity-30'

  return (
    // LES DEUX RUBANS NE FONT QU'UN SEUL MOUVEMENT.
    //
    // `serre` supprime l'espace du HAUT, et il le supprime entièrement :
    // `pt-0`. Les deux rubans — à vendre, à louer — répondent à la même
    // question et doivent se lire d'une traite ; les soixante-douze pixels
    // d'ivoire qui les séparaient encore en faisaient deux chapitres, et on
    // redescendait en se demandant si on avait sauté quelque chose.
    //
    // Le ruban du haut ne garde donc presque rien dessous non plus : sa marge
    // basse ne servait qu'à ménager cet écart, et il n'y a plus d'écart à
    // ménager.
    <section
      className={`bg-ink ${serre ? 'pb-8 pt-0 sm:pb-10' : 'pb-2 pt-16 sm:pb-3 sm:pt-24'}`}
    >
      <div className="container-large">
        {/*
          DEUX RUBANS, UN SEUL CHAPITRE.
          Le premier porte le titre de section ; le second n'a droit qu'à une
          ligne discrète — « En location ». Deux grands titres de même rang
          l'un sous l'autre annonçaient deux sujets, alors qu'il n'y en a
          qu'un : ce que l'agence a en vitrine. Le second reste un `<h2>`
          pour la structure du document, mais il se compose comme une
          étiquette.
        */}
        {/* ────────────────────────────────────────────────────────────
            « EN LOCATION » SE VOIT MAINTENANT.

            C'était une ligne de 13 px en petites capitales, au même niveau
            qu'une étiquette de rail. Entre deux rubans de cartes qui se
            ressemblent, personne ne la lisait — et on faisait défiler des
            loyers mensuels en croyant regarder des prix de vente.

            Elle est devenue ce qu'elle aurait toujours dû être : un titre de
            même famille que celui du dessus, précédé d'une PASTILLE DORÉE
            qui dit le régime en un mot. La pastille porte le travail de
            signalement, le titre porte le propos ; aucune des deux n'essaie
            de faire les deux.

            Le second ruban reste `serre` — il n'a presque pas de
            respiration au-dessus —, mais `serre` ne décide plus de la taille
            du titre. Un réglage d'espacement n'avait pas à commander une
            hiérarchie.
            ──────────────────────────────────────────────────────────── */}
        <header className={serre ? 'mb-7' : 'mb-10 sm:mb-12'}>
          {badge ? (
            <p className="mb-4 inline-flex items-center gap-2 rounded-[999px] border border-brass/45 bg-brass/10 px-4 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-brass">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 animate-pouls rounded-full bg-brass" />
              {badge}
            </p>
          ) : null}

          <h2
            className={`font-display font-normal text-ink ${
              serre ? 'text-display-sm tracking-[-0.04em]' : 'text-display-md'
            }`}
          >
            {titre}
          </h2>

          {chapeau ? (
            <p className="mt-6 max-w-[34ch] font-display text-[1.6rem] font-normal leading-[1.25] tracking-[-0.02em] text-ink/80">
              {chapeau}
            </p>
          ) : null}
        </header>

        {/* Le rail et le ruban, côte à côte. Sous le gabarit ordinateur le rail
            repasse au-dessus : 198 px de colonne fixe sur un téléphone, ce
            serait la moitié de l'écran pour une étiquette. */}
        <div className="lg:flex lg:items-start lg:gap-4">
          {intitule ? (
            <p className="intitule-rail mb-6 lg:mb-0 lg:w-[198px] lg:shrink-0 lg:self-start">
              {intitule}
            </p>
          ) : null}

          {/* Le ruban déborde du bord droit : marge négative côté droit
              seulement, pour que la dernière carte visible soit coupée par le
              bord de l'écran et non par un vide. */}
          <ul
            ref={rubanRef}
            onMouseEnter={() => setSurvol(true)}
            onMouseLeave={() => setSurvol(false)}
            onFocusCapture={() => setSurvol(true)}
            onBlurCapture={() => setSurvol(false)}
            // `ruban` apporte le défilement horizontal et l'écart ; l'accroche est
            // retirée ici, car elle rappellerait le ruban sur la carte la plus
            // proche à chaque image et annulerait le glissement.
            className="ruban snap-none scroll-auto -mr-5 pr-5 sm:-mr-8 sm:pr-8 lg:min-w-0 lg:flex-1"
          >
            {/* La liste, puis son double. Le double ne sert qu'à ce que la
                boucle se referme sans couture : il est retiré de l'arbre
                d'accessibilité et du parcours clavier, sinon chaque bien serait
                annoncé et atteignable deux fois. */}
            {biens.map((bien) => (
              <li key={bien.reference} className={LARGEUR_CARTE}>
                <PropertyCard property={bien} simplifie />
              </li>
            ))}
            {!reduire
              ? biens.map((bien) => (
                  <li
                    key={`double-${bien.reference}`}
                    aria-hidden="true"
                    className={`${LARGEUR_CARTE} [&_a]:pointer-events-none`}
                  >
                    <PropertyCard property={bien} simplifie />
                  </li>
                ))
              : null}
          </ul>
        </div>

        {/* La ligne de commandes, alignée sur le bord gauche du ruban. */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6 lg:pl-[214px]">
          {/* `min-w-0` + `flex-wrap` : sur un écran de 375 px, les pastilles
              de pagination d'un ruban qui en compte huit faisaient 440 px de
              large à elles seules. Le bloc refusant de rétrécir, c'est la
              PAGE qui s'élargissait — l'accueil défilait horizontalement de
              65 px sur téléphone, en entraînant la barre fixe avec lui.
              Les pastilles passent maintenant à la ligne. */}
          <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={commande}
                onClick={() => glisser(-1)}
                disabled={!boucle && !peutReculer}
                aria-label={t('carrousel.precedents')}
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={commande}
                onClick={() => glisser(1)}
                disabled={!boucle && !peutAvancer}
                aria-label={t('carrousel.suivants')}
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              {!reduire ? (
                <button
                  type="button"
                  className={commande}
                  onClick={() => setEnPause((v) => !v)}
                  aria-pressed={enPause}
                  aria-label={enPause ? t('carrousel.reprendre') : t('carrousel.pause')}
                >
                  {enPause ? (
                    <Play className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  )}
                </button>
              ) : null}
            </div>

            {pages > 1 ? (
              <div className="flex flex-wrap items-center gap-3">
                {Array.from({ length: pages }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`${t('carrousel.page')} ${i + 1}`}
                    aria-current={i === page}
                    onClick={() => {
                      const el = rubanRef.current
                      if (!el) return
                      const restant = el.scrollWidth - el.clientWidth
                      el.scrollTo({ left: (restant * i) / (pages - 1), behavior: 'smooth' })
                    }}
                    className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                      i === page ? 'bg-brass' : 'bg-ink/20 hover:bg-ink/40'
                    }`}
                  />
                ))}
              </div>
            ) : null}
          </div>

          {lienTout ? (
            <Link to={lienTout.to} className="pilule-contour">
              {lienTout.label}
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}
