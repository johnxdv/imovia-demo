import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { articles, dateLisible } from '../../lib/articles'
import { useLangue } from '../../lib/langue'

/**
 * LE JOURNAL — trois articles, et l'entrée du blog.
 *
 * Les trois plus récents, tirés des articles réellement publiés
 * (`src/data/articles/`). Rien n'est écrit ici : si le dossier est vide, la
 * section ne s'affiche pas plutôt que de montrer trois cartes creuses.
 *
 * Le blog n'avait jusqu'ici qu'un seul lien dans tout le site, en pied de
 * page — un choix assumé : ces articles s'adressent d'abord aux moteurs. Cette
 * section en ajoute un second, mais elle ne change rien à ce qui est publié ni
 * à la façon dont on y accède.
 */
export function JournalTeaser() {
  const { t } = useLangue()
  const derniers = articles.slice(0, 3)
  if (!derniers.length) return null

  return (
    <section className="bg-ink py-16 sm:py-24">
      <div className="container-large">
        <header className="mb-10 flex flex-col gap-7 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="intitule-section">{t('accueil.journalIntitule')}</p>
            <h2 className="mt-5 max-w-[24ch] font-display text-display-md font-normal text-ink">
              {t('accueil.journalTitre')}
              <em className="font-normal italic">{t('accueil.journalTitreEm')}</em>
            </h2>
          </div>
          <Link to="/blog" className="pilule-contour shrink-0 self-start lg:self-auto">
            {t('accueil.lireJournal')}
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </header>

        <ul className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {derniers.map((article) => (
            <li key={article.slug}>
              <Link
                to={`/blog/${article.slug}`}
                className="group block focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-ink/5">
                  {article.imageEnTete?.src ? (
                    <img
                      src={article.imageEnTete.src}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-plan group-hover:scale-[1.04]"
                    />
                  ) : null}
                </div>

                <p className="mt-5 font-sans text-[0.72rem] uppercase tracking-[0.1em] text-ink/50">
                  {article.ville ? (
                    <>
                      {article.ville} <span className="px-1 text-brass">·</span>{' '}
                    </>
                  ) : null}
                  {dateLisible(article.datePublication)}
                </p>

                <h3 className="mt-3 font-display text-[1.15rem] font-normal leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-brass">
                  {article.titre}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
