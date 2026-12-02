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

/** Toutes les 5 s, comme la plupart des carrousels éditoriaux. */
const CADENCE = 5000

export function CarrouselBiens({ intitule, titre, chapeau, biens, lienTout }) {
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

  // L'avance automatique. Revient au début une fois le bout atteint — ici la
  // boucle est juste, parce que c'est une avance qu'on n'a pas demandée : on
  // ne « rate » rien, on repasse.
  useEffect(() => {
    if (reduire || enPause || survol) return undefined
    const id = setInterval(() => {
      const el = rubanRef.current
      if (!el) return
      const fin = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8
      if (fin) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: pas(), behavior: 'smooth' })
    }, CADENCE)
    return () => clearInterval(id)
  }, [reduire, enPause, survol])

  if (!biens?.length) return null

  const commande =
    'inline-flex h-[45px] w-[52px] items-center justify-center rounded-[8px] border border-ink/15 text-ink/70 transition-colors duration-300 ease-plan hover:border-brass hover:text-brass disabled:pointer-events-none disabled:opacity-30'

  return (
    <section className="bg-ink py-16 sm:py-24">
      <div className="container-large">
        <header className="mb-12 sm:mb-16">
          <h2 className="font-display text-display-md font-normal text-ink">{titre}</h2>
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
            className="ruban -mr-5 pr-5 sm:-mr-8 sm:pr-8 lg:min-w-0 lg:flex-1"
          >
            {biens.map((bien) => (
              <li key={bien.reference} className="w-[80%] shrink-0 snap-start sm:w-[46%] lg:w-[38%] xl:w-[31%]">
                <PropertyCard property={bien} simplifie />
              </li>
            ))}
          </ul>
        </div>

        {/* La ligne de commandes, alignée sur le bord gauche du ruban. */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 lg:pl-[214px]">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={commande}
                onClick={() => glisser(-1)}
                disabled={!peutReculer}
                aria-label={t('carrousel.precedents')}
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className={commande}
                onClick={() => glisser(1)}
                disabled={!peutAvancer}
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
              <div className="flex items-center gap-3">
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
