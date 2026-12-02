import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PropertyCard } from '../ui/PropertyCard'
import { useLangue } from '../../lib/langue'

/**
 * CARROUSEL DE BIENS — le ruban de la page d'accueil.
 *
 * POURQUOI UN DÉFILEMENT NATIF, ET PAS UNE BIBLIOTHÈQUE
 *
 * Le ruban est un simple conteneur à défilement horizontal, avec accroche
 * (`scroll-snap`). Le doigt le fait glisser sans qu'on ait écrit une ligne,
 * la molette horizontale et le clavier marchent, et un lecteur d'écran y
 * circule comme dans une liste — ce qu'il est. Les deux flèches ne font que
 * déplacer ce défilement d'une carte.
 *
 * Trois cartes visibles sur grand écran, deux sur tablette, une et un quart
 * sur téléphone : le quart de carte qui dépasse est ce qui dit qu'il y en a
 * d'autres, et il évite d'avoir à l'écrire.
 *
 * LES FLÈCHES SE DÉSACTIVENT AUX EXTRÉMITÉS plutôt que de boucler : un ruban
 * qui revient au début sans prévenir donne l'impression d'avoir raté quelque
 * chose. L'état est relu sur le défilement réel, pas déduit d'un compteur —
 * le doigt peut déplacer le ruban sans passer par les flèches.
 */
export function CarrouselBiens({ intitule, titre, biens, lienTout }) {
  const { t } = useLangue()
  const rubanRef = useRef(null)
  const [peutReculer, setPeutReculer] = useState(false)
  const [peutAvancer, setPeutAvancer] = useState(false)

  const relire = useCallback(() => {
    const el = rubanRef.current
    if (!el) return
    const marge = 8
    setPeutReculer(el.scrollLeft > marge)
    setPeutAvancer(el.scrollLeft + el.clientWidth < el.scrollWidth - marge)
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

  // Un cran vaut une carte : on mesure la première plutôt que de supposer une
  // largeur, qui change à chaque point de rupture.
  const glisser = (sens) => {
    const el = rubanRef.current
    if (!el) return
    const carte = el.firstElementChild
    const pas = carte ? carte.getBoundingClientRect().width + 24 : el.clientWidth * 0.8
    el.scrollBy({ left: sens * pas, behavior: 'smooth' })
  }

  if (!biens?.length) return null

  return (
    <section className="bg-ink py-16 sm:py-24">
      <div className="container-large">
        {/* En-tête de section */}
        <header className="mb-10 sm:mb-14">
          {intitule ? <p className="intitule-section">{intitule}</p> : null}
          <h2 className="mt-5 max-w-[22ch] font-display text-display-md font-normal text-ink">
            {titre}
          </h2>
        </header>

        {/* Le ruban */}
        <ul ref={rubanRef} className="ruban -mx-5 px-5 sm:-mx-8 sm:px-8">
          {biens.map((bien) => (
            <li
              key={bien.reference}
              className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]"
            >
              <PropertyCard property={bien} simplifie />
            </li>
          ))}
        </ul>

        {/* Commandes — flèches à gauche, sortie à droite. */}
        <div className="mt-10 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              className="bouton-rond"
              onClick={() => glisser(-1)}
              disabled={!peutReculer}
              aria-label={t('carrousel.precedents')}
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="bouton-rond"
              onClick={() => glisser(1)}
              disabled={!peutAvancer}
              aria-label={t('carrousel.suivants')}
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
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
