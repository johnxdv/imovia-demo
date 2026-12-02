import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { allProperties, isDiffuse } from '../../lib/properties'
import { photoUrl } from '../../lib/format'
import { useLangue } from '../../lib/langue'

/**
 * LA GRILLE DES COMMUNES — « Trouvez votre bien, commune par commune ».
 *
 * CE QU'ELLE MONTRE EST COMPTÉ, PAS DÉCLARÉ. Chaque vignette porte le nombre
 * de biens réellement diffusés dans cette commune, à la vente et à la
 * location, relevé sur le même jeu de données que les pages Acheter et Louer.
 * Aucune commune n'y figure sans bien : une vitrine qui annonce une ville où
 * l'agence n'a rien à montrer envoie le visiteur sur une page vide.
 *
 * LA PHOTOGRAPHIE EST CELLE D'UN BIEN DE LA COMMUNE, et c'est un choix. Le
 * projet n'a pas de photothèque par ville, et en acheter une reviendrait à
 * illustrer Forbach par une image d'agence de photos. Le premier visuel d'un
 * bien réellement en portefeuille dit la même chose — voilà à quoi ressemble
 * ce qu'on y propose — et il est à jour par construction.
 *
 * CHAQUE VIGNETTE MÈNE À LA RECHERCHE EXISTANTE, filtrée sur la commune :
 * c'est le même écran, les mêmes filtres et la même liste que partout
 * ailleurs — rien n'a été dupliqué pour cette section.
 */
export function GrilleVilles() {
  const { t } = useLangue()
  const villes = useMemo(() => {
    const parVille = new Map()

    allProperties.filter(isDiffuse).forEach((bien) => {
      const nom = bien.ville
      if (!nom) return
      const entree = parVille.get(nom) ?? { nom, vente: 0, location: 0, photo: null }
      if (bien.typeTransaction === 'location') entree.location += 1
      else entree.vente += 1
      if (!entree.photo && bien.photos?.[0]) entree.photo = bien.photos[0]
      parVille.set(nom, entree)
    })

    // Les communes les mieux pourvues d'abord : c'est là qu'il y a le plus à
    // voir, et la première vignette est celle qu'on regarde.
    return [...parVille.values()].sort(
      (a, b) => b.vente + b.location - (a.vente + a.location) || a.nom.localeCompare(b.nom, 'fr'),
    )
  }, [])

  const rubanRef = useRef(null)

  if (!villes.length) return null

  return (
    <section className="bg-brass/[0.06] py-16 sm:py-24">
      <div className="container-large">
        <header className="mb-10 sm:mb-14">
          <p className="intitule-section">{t('menu.communes')}</p>
          <h2 className="mt-5 max-w-[20ch] font-display text-display-md font-normal text-ink">
            {t('accueil.communesTitre')}
            <em className="font-normal italic">{t('accueil.communesTitreEm')}</em>
          </h2>
        </header>

        <ul ref={rubanRef} className="ruban -mx-5 px-5 sm:-mx-8 sm:px-8">
          {villes.map((ville) => (
            <li
              key={ville.nom}
              className="w-[54%] shrink-0 snap-start sm:w-[30%] lg:w-[18.5%]"
            >
              <Link
                to={`/acheter?ville=${encodeURIComponent(ville.nom)}`}
                className="group block focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
              >
                <h3 className="font-display text-[1.15rem] font-normal tracking-[-0.02em] text-ink">
                  {ville.nom}
                </h3>

                <div className="mt-3 aspect-[3/4] overflow-hidden rounded-[3px] bg-ink/5">
                  {ville.photo ? (
                    <img
                      src={photoUrl(ville.photo, { w: 600 })}
                      width={600}
                      height={800}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-plan group-hover:scale-[1.05]"
                    />
                  ) : null}
                </div>

                <p className="mt-3 font-sans text-[0.72rem] uppercase tracking-[0.08em] text-ink/50">
                  {ville.vente > 0 ? `${ville.vente} à vendre` : null}
                  {ville.vente > 0 && ville.location > 0 ? (
                    <span className="px-1.5 text-brass">·</span>
                  ) : null}
                  {ville.location > 0 ? `${ville.location} à louer` : null}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link
            to="/acheter"
            className="inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[0.9rem] text-ink/80 transition-colors hover:border-brass hover:text-brass"
          >
            {t('accueil.toutesCommunes')} ({villes.length})
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
