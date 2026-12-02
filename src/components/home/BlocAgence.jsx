import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { agency } from '../../data/agency'
import { useLangue } from '../../lib/langue'

/**
 * LE BLOC AGENCE — les coordonnées, en clôture de page d'accueil.
 *
 * Tout vient de `src/data/agency.js`, la source unique des coordonnées du
 * site : rien n'est recopié ici, et le jour où le numéro change, il change
 * partout en même temps.
 *
 * Les horaires sont affichés UN JOUR PAR LIGNE, jamais regroupés en « du lundi
 * au vendredi » — c'est une demande explicite de l'agence, et elle tient même
 * quand cinq journées sont identiques.
 */
export function BlocAgence() {
  const { t } = useLangue()
  return (
    <section className="bg-stone py-16 sm:py-24">
      <div className="container-large">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="intitule-section">{t('accueil.agenceIntitule')}</p>
            <h2 className="mt-5 max-w-[16ch] font-display text-display-md font-normal text-ink">
              {t('accueil.parlonsA')}
              <em className="font-normal italic">{t('accueil.parlonsB')}</em>
            </h2>
            <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-ink/65">
              Une question, une visite, une estimation&nbsp;? Passez nous voir à Diebling, ou
              écrivez-nous&nbsp;: nous répondons vite.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group/ag inline-flex items-center gap-2.5 rounded-[4px] bg-brass px-6 py-3 text-[0.88rem] text-sur-or transition-colors duration-300 ease-plan hover:bg-brass/90"
              >
                Nous contacter
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/ag:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>
              <Link to="/estimer" className="pilule-contour">
                Estimer mon bien
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
            <ul className="space-y-6 text-[0.92rem]">
              <li>
                <a
                  href={agency.phoneHref}
                  className="group/c inline-flex items-start gap-3 text-ink/75 transition-colors hover:text-brass"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" strokeWidth={1.6} aria-hidden="true" />
                  <span className="font-mono">{agency.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${agency.email}`}
                  className="inline-flex items-start gap-3 text-ink/75 transition-colors hover:text-brass"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" strokeWidth={1.6} aria-hidden="true" />
                  <span className="font-mono">{agency.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={agency.mapsHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-start gap-3 text-ink/75 transition-colors hover:text-brass"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" strokeWidth={1.6} aria-hidden="true" />
                  <span>
                    {agency.address.line1}
                    <br />
                    {agency.address.line2}
                  </span>
                </a>
              </li>
            </ul>

            <div>
              <p className="inline-flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.1em] text-ink/45">
                <Clock className="h-3.5 w-3.5 text-brass" strokeWidth={1.6} aria-hidden="true" />
                {t('accueil.horaires')}
              </p>
              <ul className="mt-4 space-y-2 text-[0.88rem]">
                {agency.hours.map(({ jour, horaire }) => (
                  <li key={jour} className="flex items-baseline justify-between gap-4 text-ink/70">
                    <span>{jour}</span>
                    <span className="font-mono text-[0.82rem] text-ink/55">{horaire}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
