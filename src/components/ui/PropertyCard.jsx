import { Link } from 'react-router-dom'
import { Bath, BedDouble, Scaling } from 'lucide-react'
import { Badge } from './Badge'
import { FavoriteButton } from './FavoriteButton'
import {
  formatPrice,
  photoUrl,
  photoSrcSet,
  titreAvecCommune,
} from '../../lib/format'

/**
 * Carte de bien.
 *
 * LA HIÉRARCHIE EST CELLE D'UNE VITRINE D'AGENCE DE PRESTIGE.
 *
 * La photographie occupe les trois quarts de la carte et ne porte rien — ni
 * voile, ni données incrustées : un visuel de bien est ce qu'on regarde en
 * premier, et le couvrir d'un dégradé revenait à l'abîmer pour y écrire ce qui
 * tient très bien dessous.
 *
 * Sous la photo, dans l'ordre où l'œil les prend :
 *   • LE PRIX, en serif et en grand — c'est la première question de tout
 *     acheteur ;
 *   • la ligne COMMUNE · TYPE, en petites capitales espacées, qui situe ;
 *   • les CARACTÉRISTIQUES — surface, chambres, salles de bain — chacune
 *     précédée de son icône, parce que ce sont des chiffres qu'on compare
 *     d'une carte à l'autre et qu'ils doivent s'aligner d'une carte sur
 *     l'autre ;
 *   • LE CONSEILLER qui suit le bien, avec son portrait. C'est ce qui fait la
 *     différence entre un catalogue et une agence : derrière chaque annonce,
 *     quelqu'un répond.
 *
 * `simplifie` est la variante des carrousels : l'intitulé y reprend la commune,
 * qui ne se répète donc pas sous le prix.
 */

/** Une caractéristique chiffrée, avec son icône. Rien si la donnée manque. */
function Caracteristique({ icon: Icon, children, titre }) {
  if (children === null || children === undefined) return null
  return (
    <li className="inline-flex items-center gap-1.5" title={titre}>
      <Icon className="h-[0.95rem] w-[0.95rem] shrink-0 text-ink/35" strokeWidth={1.5} aria-hidden="true" />
      {children}
    </li>
  )
}

export function PropertyCard({ property, simplifie = false }) {
  const {
    reference,
    titre,
    typeBien,
    typeTransaction,
    prix,
    ville,
    surface,
    chambres,
    caracteristiques,
    photos,
    statut,
    negociateur,
  } = property

  const sold = statut === 'vendu'
  const sousCompromis = statut === 'sous-compromis'
  const cover = photos?.[0]
  const to = `/bien/${reference}`
  const intitule = simplifie ? titreAvecCommune(titre, ville) : titre
  const sdb = Number(caracteristiques?.nbSdb) || null
  const surfaceArrondie = Number.isFinite(Number(surface)) ? Math.round(Number(surface)) : null
  const conseiller = negociateur?.prenom
    ? `${negociateur.prenom} ${negociateur.nom ?? ''}`.trim()
    : negociateur?.nom || null

  return (
    <article className="group relative flex flex-col">
      <Link
        to={to}
        className="flex flex-col focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
        aria-label={`${titre} à ${ville} — ${formatPrice(prix, typeTransaction)}`}
      >
        {/* Visuel — plein cadre, sans rien par-dessus. */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-ink/5">
          <img
            src={photoUrl(cover, { w: 900 })}
            width={900}
            height={675}
            srcSet={photoSrcSet(cover)}
            sizes="(min-width:1280px) 30vw, (min-width:640px) 45vw, 88vw"
            alt={`${typeBien} à ${ville} — ${titre}`}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-[900ms] ease-plan group-hover:scale-[1.04] ${
              sold ? 'grayscale-[0.35]' : ''
            }`}
          />
        </div>

        {/* Légende */}
        <div className="pt-5">
          <p className="font-display text-[clamp(1.35rem,1.9vw,1.75rem)] font-normal leading-none tracking-[-0.04em] text-ink">
            {formatPrice(prix, typeTransaction)}
          </p>

          <p className="mt-3 font-sans text-[0.72rem] uppercase tracking-[0.1em] text-ink/50">
            {ville} <span className="px-1 text-brass">·</span> {typeBien}
          </p>

          <h3 className="mt-2.5 text-[0.95rem] leading-snug text-ink/75">{intitule}</h3>

          {/* Caractéristiques — une liste, pas une phrase. */}
          <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-4 text-[0.8rem] text-ink/65">
            <Caracteristique icon={Scaling} titre="Surface habitable">
              {surfaceArrondie ? `${surfaceArrondie} m²` : null}
            </Caracteristique>
            <Caracteristique icon={BedDouble} titre="Chambres">
              {chambres ? `${chambres} ch.` : null}
            </Caracteristique>
            <Caracteristique icon={Bath} titre="Salles de bain">
              {sdb ? `${sdb} sdb` : null}
            </Caracteristique>
          </ul>
        </div>
      </Link>

      {/* LE CONSEILLER — hors du lien du bien : son portrait et son nom
          appartiennent à l'agence, pas à l'annonce. */}
      {conseiller ? (
        <div className="mt-auto flex items-center gap-3 pt-5">
          {negociateur?.photo ? (
            <img
              src={negociateur.photo}
              alt=""
              aria-hidden="true"
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              className="h-9 w-9 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brass/15 font-display text-[0.8rem] text-brass"
            >
              {conseiller.slice(0, 1)}
            </span>
          )}
          <span className="leading-tight">
            <span className="block font-sans text-[0.62rem] uppercase tracking-[0.12em] text-ink/40">
              Votre conseiller
            </span>
            <span className="block text-[0.88rem] text-ink/80">{conseiller}</span>
          </span>
        </div>
      ) : null}

      {/* Contrôles superposés (hors du lien) */}
      {sold || sousCompromis ? (
        <div className="absolute left-3 top-3 z-30">
          <Badge variant="brass">{sold ? 'Vendu' : 'Sous compromis'}</Badge>
        </div>
      ) : null}
      <div className="absolute right-3 top-3 z-30">
        <FavoriteButton reference={reference} onCard />
      </div>
    </article>
  )
}
