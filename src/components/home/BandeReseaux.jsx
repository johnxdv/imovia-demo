import { ArrowLeft, ArrowRight, Instagram } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { agency } from '../../data/agency'
import { useLangue } from '../../lib/langue'

/**
 * EN DIRECT DE NOS RÉSEAUX — la bande de vidéos verticales.
 *
 * ════════════════════════════════════════════════════════════════════════
 *  EMPLACEMENTS À REMPLIR : les six cadres 9:16 attendent les vidéos
 *  Instagram de l'agence. Aucune image n'a été posée à leur place.
 * ════════════════════════════════════════════════════════════════════════
 *
 * POURQUOI DES CADRES VIDES PLUTÔT QUE DES IMAGES DE REMPLACEMENT
 *
 * Une photo d'agence de stock dans un cadre Instagram donne à croire que
 * l'agence publie ce contenu-là. Les cadres restent donc vides et étiquetés :
 * on voit exactement ce qui manque, et où ça ira.
 *
 * COMMENT LES REMPLIR : remplacer le tableau `PUBLICATIONS` ci-dessous par la
 * liste des publications, chacune avec sa vignette (`vignette`), son lien
 * (`lien`) et, si vous en avez une, sa vidéo. Le format attendu est le 9:16
 * d'Instagram — c'est le rapport des cadres.
 */
const PUBLICATIONS = []

/** Nombre de cadres montrés tant qu'aucune publication n'est renseignée. */
const CADRES_VIDES = 6

export function BandeReseaux() {
  const { t } = useLangue()
  const rubanRef = useRef(null)
  const [peutReculer, setPeutReculer] = useState(false)
  const [peutAvancer, setPeutAvancer] = useState(true)

  const relire = useCallback(() => {
    const el = rubanRef.current
    if (!el) return
    setPeutReculer(el.scrollLeft > 8)
    setPeutAvancer(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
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
  }, [relire])

  const glisser = (sens) => {
    const el = rubanRef.current
    if (!el) return
    const carte = el.firstElementChild
    const pas = carte ? carte.getBoundingClientRect().width + 20 : el.clientWidth * 0.8
    el.scrollBy({ left: sens * pas, behavior: 'smooth' })
  }

  const vide = PUBLICATIONS.length === 0
  const elements = vide ? Array.from({ length: CADRES_VIDES }, (_, i) => ({ id: i })) : PUBLICATIONS

  return (
    <section className="bg-stone py-16 sm:py-24">
      <div className="container-large">
        <header className="mb-10 text-center sm:mb-14">
          <h2 className="font-display text-display-md font-normal leading-[1.08] text-ink">
            {t('accueil.reseauxTitreA')}
            <br />
            <em className="font-normal italic">{t('accueil.reseauxTitreB')}</em>
          </h2>
        </header>

        <ul ref={rubanRef} className="ruban -mx-5 px-5 sm:-mx-8 sm:px-8">
          {elements.map((item, i) => (
            <li
              key={item.id ?? i}
              className="w-[52%] shrink-0 snap-start sm:w-[30%] lg:w-[16.5%]"
            >
              {vide ? (
                <div className="flex aspect-[9/16] flex-col items-center justify-center gap-3 rounded-[3px] border border-dashed border-ink/25 bg-ink/[0.03] px-4 text-center">
                  <Instagram className="h-5 w-5 text-ink/30" strokeWidth={1.5} aria-hidden="true" />
                  <p className="font-sans text-[0.62rem] uppercase leading-relaxed tracking-[0.1em] text-ink/40">
                    Emplacement
                    <br />
                    vidéo {i + 1}
                  </p>
                </div>
              ) : (
                <a
                  href={item.lien}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group block overflow-hidden rounded-[3px]"
                >
                  <img
                    src={item.vignette}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[9/16] w-full object-cover transition-transform duration-[900ms] ease-plan group-hover:scale-[1.05]"
                  />
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              className="bouton-rond"
              onClick={() => glisser(-1)}
              disabled={!peutReculer}
              aria-label={t('carrousel.precedentes')}
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="bouton-rond"
              onClick={() => glisser(1)}
              disabled={!peutAvancer}
              aria-label={t('carrousel.suivantes')}
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <a
            href={agency.social.find((s) => s.label === 'Instagram')?.href ?? '#'}
            target="_blank"
            rel="noreferrer noopener"
            className="pilule-contour"
          >
            {t('accueil.suivreInstagram')}
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        {vide ? (
          <p className="mt-6 text-center text-[0.8rem] text-ink/45">
            Emplacements à remplir&nbsp;: déposez les publications dans&nbsp;
            <code className="font-mono text-[0.9em] text-ink/60">
              src/components/home/BandeReseaux.jsx
            </code>
            .
          </p>
        ) : null}
      </div>
    </section>
  )
}
