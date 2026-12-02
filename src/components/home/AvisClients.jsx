import { useState } from 'react'
import { ArrowLeft, ArrowRight, ExternalLink, Star } from 'lucide-react'
import { avis, EMPLACEMENTS_AVIS } from '../../data/avis'
import { useLangue } from '../../lib/langue'

/**
 * AVIS CLIENTS — carrousel à compteur.
 *
 * TANT QU'IL N'Y A PAS D'AVIS, LA SECTION LE DIT. Elle montre des
 * emplacements vides, explicitement étiquetés « emplacement à remplir », et
 * rien qui ressemble à un témoignage. Aucun avis n'a été rédigé pour
 * l'occasion : ce serait un faux, et un faux sur la page d'accueil d'une
 * agence immobilière.
 *
 * Dès qu'un avis est ajouté dans `src/data/avis.js`, la section bascule
 * d'elle-même sur les vrais : rien d'autre à toucher.
 */
export function AvisClients() {
  const { t } = useLangue()
  const [index, setIndex] = useState(0)

  const vide = avis.length === 0
  const total = vide ? EMPLACEMENTS_AVIS : avis.length
  const courant = vide ? null : avis[index]

  const aller = (sens) => setIndex((i) => (i + sens + total) % total)

  const dateLisible = courant?.date
    ? new Date(courant.date).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
      })
    : null

  return (
    <section className="bg-ink py-16 sm:py-24">
      <div className="container-large">
        <header className="mb-10 sm:mb-14">
          <p className="intitule-section">{t('accueil.confianceIntitule')}</p>
          <h2 className="mt-5 max-w-[20ch] font-display text-display-md font-normal text-ink">
            {t('accueil.avisTitre')}
            <em className="font-normal italic">{t('accueil.avisTitreEm')}</em>
          </h2>
        </header>

        <div className="border-l border-ink/15 pl-8 sm:pl-12">
          {vide ? (
            <div className="max-w-2xl">
              <p className="font-sans text-[0.68rem] uppercase tracking-[0.12em] text-brass">
                Emplacement à remplir
              </p>
              <p className="mt-5 font-display text-[clamp(1.3rem,2.4vw,2rem)] font-normal leading-snug tracking-[-0.03em] text-ink/35">
                Les avis Google de l’agence viendront ici.
              </p>
              <p className="mt-5 max-w-md text-[0.9rem] leading-relaxed text-ink/55">
                Aucun avis n’a été rédigé pour la maquette : un témoignage inventé reste un faux.
                Recopiez les avis réels dans&nbsp;
                <code className="font-mono text-[0.84em] text-ink/70">src/data/avis.js</code> et cette
                section les affichera.
              </p>
            </div>
          ) : (
            <figure className="max-w-3xl">
              {courant.note ? (
                <div className="flex items-center gap-1" aria-label={`${courant.note} sur 5`}>
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < courant.note ? 'fill-brass text-brass' : 'text-ink/20'}`}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              ) : null}

              <blockquote className="mt-6 font-display text-[clamp(1.3rem,2.4vw,2rem)] font-normal leading-snug tracking-[-0.03em] text-ink">
                « {courant.texte} »
              </blockquote>

              <figcaption className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.88rem] text-ink/60">
                <span className="text-ink/80">{courant.auteur}</span>
                {dateLisible ? (
                  <>
                    <span aria-hidden="true" className="text-brass">
                      ·
                    </span>
                    <span>{dateLisible}</span>
                  </>
                ) : null}
                {courant.lien ? (
                  <a
                    href={courant.lien}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-brass transition-colors hover:text-brass/75"
                  >
                    Voir l’avis
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : null}
              </figcaption>
            </figure>
          )}

          {/* Commandes et compteur */}
          <div className="mt-10 flex items-center gap-5">
            <button
              type="button"
              className="bouton-rond"
              onClick={() => aller(-1)}
              disabled={vide}
              aria-label={t('carrousel.precedent')}
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="bouton-rond"
              onClick={() => aller(1)}
              disabled={vide}
              aria-label={t('carrousel.suivant')}
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
            <p className="font-mono text-[0.8rem] tabular-nums text-ink/50">
              ({vide ? 0 : index + 1}/{total})
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
