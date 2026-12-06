import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import { PageHeader } from '../components/ui/PageHeader'
import { Section } from '../components/ui/Section'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import {
  COMMUNE_QUARTIERS,
  SOURCE_QUARTIERS,
  quartiersSarreguemines,
} from '../data/quartiers'
import { allProperties, isDiffuse } from '../lib/properties'

/**
 * LES QUARTIERS DE SARREGUEMINES — une page d'index, pas quatorze pages vides.
 *
 * CE QU'IL Y A DEDANS, ET D'OÙ ÇA VIENT
 *
 * Les quatorze noms, et le fait que trois d'entre eux sont d'anciennes communes
 * rattachées à des dates précises, viennent de l'article « Sarreguemines » de
 * Wikipédia, section « Lieux-dits, hameaux et écarts ». La source est citée en
 * bas de page, avec sa date de relevé. C'est tout ce que je sais de vérifiable
 * sur ces quartiers, et c'est donc tout ce que la page dit.
 *
 * CE QU'IL N'Y A PAS
 *
 * Aucune phrase du genre « quartier résidentiel recherché », « à deux pas des
 * commodités », « prix au mètre carré en hausse ». Ces phrases s'écrivent en
 * trente secondes pour n'importe quel quartier de France, et c'est exactement
 * ce qui les rend sans valeur : elles ne distinguent rien et n'informent
 * personne. Le reste du dépôt s'interdit déjà d'avancer un chiffre non sourcé
 * (voir l'en-tête de `src/pages/AgenceCommune.jsx`) ; cette page ne bénéficie
 * d'aucune dérogation.
 *
 * Le jour où l'agence aura quelque chose à dire sur un quartier — parce qu'elle
 * y a vendu, parce qu'un négociateur le connaît —, cela se rédige dans
 * `src/data/quartiers.js`, au champ `note`, et la page de ce quartier cesse
 * d'être mince.
 */

const biensSarreguemines = allProperties.filter(
  (bien) => isDiffuse(bien) && bien.ville === COMMUNE_QUARTIERS,
)

export default function Quartiers() {
  useDocumentTitle(`Les quartiers de ${COMMUNE_QUARTIERS}`)

  const anciennes = quartiersSarreguemines.filter((q) => q.ancienneCommune)

  return (
    <>
      <PageHeader
        eyebrow={`Secteur · ${COMMUNE_QUARTIERS}`}
        title={`Les quartiers de ${COMMUNE_QUARTIERS}`}
        intro={`${quartiersSarreguemines.length} quartiers, lieux-dits et écarts composent la ville, dont ${anciennes.length} sont d’anciennes communes rattachées entre 1964 et 1971. Voici la liste, et les biens que l’agence y diffuse.`}
      />

      <Section>
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-[4px] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
          {quartiersSarreguemines.map((quartier) => (
            <li key={quartier.slug}>
              <Link
                to={`/quartiers-sarreguemines/${quartier.slug}`}
                className="group flex h-full flex-col gap-2 bg-white p-6 transition-colors duration-300 ease-plan hover:bg-stone"
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="font-display text-[1.35rem] font-normal tracking-[-0.02em] text-ink">
                    {quartier.nom}
                  </span>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-ink/25 transition-all duration-300 ease-plan group-hover:text-brass"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>

                {quartier.ancienneCommune ? (
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-brass">
                    Ancienne commune · {quartier.ancienneCommune}
                  </span>
                ) : null}

                {quartier.note ? (
                  <span className="text-[0.92rem] leading-relaxed text-ink/60">{quartier.note}</span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>

        {/* La source, en clair. Une liste de quatorze noms propres sans source
            n'est pas vérifiable, et un visiteur de Sarreguemines verra tout de
            suite s'il en manque un. */}
        <p className="mt-8 text-[0.86rem] leading-relaxed text-ink/50">
          Source :{' '}
          <a
            href={SOURCE_QUARTIERS.href}
            target="_blank"
            rel="noreferrer noopener"
            className="underline decoration-ink/20 underline-offset-2 transition-colors hover:text-brass"
          >
            {SOURCE_QUARTIERS.libelle}
          </a>
          , relevé le {SOURCE_QUARTIERS.releve.split('-').reverse().join('/')}.
        </p>
      </Section>

      {biensSarreguemines.length ? (
        <Section tone="stone">
          <h2 className="text-display-sm">
            {biensSarreguemines.length} bien{biensSarreguemines.length > 1 ? 's' : ''} à{' '}
            {COMMUNE_QUARTIERS}
          </h2>
          <Link
            to={`/acheter?ville=${encodeURIComponent(COMMUNE_QUARTIERS)}`}
            className="pilule-contour mt-8"
          >
            Voir les biens à {COMMUNE_QUARTIERS}
          </Link>
        </Section>
      ) : (
        <Section tone="stone">
          <h2 className="text-display-sm">Aucun bien à {COMMUNE_QUARTIERS} en ce moment</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
            Le portefeuille de l’agence évolue chaque semaine. Dites-nous ce que vous cherchez, et
            nous vous préviendrons dès qu’un bien correspond.
          </p>
          <Link to="/contact" className="pilule-contour mt-8">
            Nous dire ce que vous cherchez
          </Link>
        </Section>
      )}
    </>
  )
}
