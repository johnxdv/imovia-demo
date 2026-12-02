import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

import { PageHeader } from '../components/ui/PageHeader'
import { Section } from '../components/ui/Section'
import { PropertyCard } from '../components/ui/PropertyCard'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { useNoIndex } from '../lib/useNoIndex'
import {
  COMMUNE_QUARTIERS,
  SOURCE_QUARTIERS,
  quartierParSlug,
  quartiersSarreguemines,
} from '../data/quartiers'
import { allProperties, isDiffuse } from '../lib/properties'
import { agency } from '../data/agency'
import NotFound from './NotFound'

/**
 * UN QUARTIER DE SARREGUEMINES.
 *
 * POURQUOI CERTAINES DE CES PAGES SONT EN `noindex`
 *
 * Quatre quartiers portent un fait vérifiable et propre à eux : les trois
 * anciennes communes, avec leur date de rattachement, et le Blauberg, dont le
 * nom en francique rhénan est attesté. Ces quatre pages ont quelque chose à
 * dire, et elles sont indexables.
 *
 * Les dix autres n'ont, aujourd'hui, qu'un nom. La page existe — un visiteur
 * venu du menu doit arriver quelque part, et y trouver les biens de la commune
 * — mais elle porte `noindex` tant qu'elle n'a rien d'autre à offrir qu'un
 * titre. C'est la règle que le dépôt applique déjà à `/favoris` : « une page
 * vide indexée dilue le site sans rien lui rapporter »
 * (`src/lib/useNoIndex.js`).
 *
 * La bascule est automatique : dès qu'un `note` est rédigé dans
 * `src/data/quartiers.js`, la page sort du `noindex` sans qu'on y touche ici.
 * Il n'y a donc aucune liste à maintenir en double.
 */

const biensDeLaCommune = allProperties.filter(
  (bien) => isDiffuse(bien) && bien.ville === COMMUNE_QUARTIERS,
)

export default function Quartier() {
  const { slug } = useParams()
  const quartier = quartierParSlug(slug)

  useDocumentTitle(
    quartier ? `${quartier.nom} — quartier de ${COMMUNE_QUARTIERS}` : 'Page introuvable',
  )

  // Un quartier sans contenu propre reste hors index. Le crochet est appelé
  // sans condition — un crochet React ne se saute pas —, et c'est son argument
  // qui décide.
  const aDuContenu = Boolean(quartier?.note || quartier?.ancienneCommune)
  useNoIndex(!aDuContenu)

  if (!quartier) return <NotFound />

  return (
    <>
      <PageHeader
        eyebrow={`Quartier de ${COMMUNE_QUARTIERS}`}
        title={quartier.nom}
        intro={
          quartier.note ||
          `${quartier.nom} est l’un des ${quartiersSarreguemines.length} quartiers, lieux-dits et écarts de ${COMMUNE_QUARTIERS}. L’agence ${agency.name} intervient sur toute la commune.`
        }
      >
        <Link
          to="/quartiers-sarreguemines"
          className="mt-8 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.06em] text-brass transition-colors hover:text-brass/75"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          Tous les quartiers
        </Link>
      </PageHeader>

      {quartier.ancienneCommune ? (
        <Section tone="stone">
          <p className="intitule-section">Histoire</p>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink">
            {quartier.nom} était une commune indépendante jusqu’en {quartier.ancienneCommune}, année
            de son rattachement à {COMMUNE_QUARTIERS}.
          </p>
          <p className="mt-6 text-[0.86rem] text-ink/50">
            Source :{' '}
            <a
              href={SOURCE_QUARTIERS.href}
              target="_blank"
              rel="noreferrer noopener"
              className="underline decoration-ink/20 underline-offset-2 transition-colors hover:text-brass"
            >
              {SOURCE_QUARTIERS.libelle}
            </a>
          </p>
        </Section>
      ) : null}

      <Section>
        <h2 className="text-display-sm">
          {biensDeLaCommune.length
            ? `Nos biens à ${COMMUNE_QUARTIERS}`
            : `Aucun bien à ${COMMUNE_QUARTIERS} en ce moment`}
        </h2>

        {/* LES BIENS SONT CEUX DE LA COMMUNE, ET LA PAGE LE DIT.
            Les fiches ont bien un champ `quartier` — il est dans le schéma du
            flux —, mais il est vide sur les onze biens du portefeuille.
            Présenter les annonces de Sarreguemines comme étant « à
            Welferding » serait donc une invention pure. La phrase ci-dessous
            reste tant que le champ n'est pas rempli à la source ; le jour où il
            le sera, c'est ce filtre-là qu'il faudra resserrer. */}
        <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-ink/60">
          Les biens ci-dessous sont ceux de la commune de {COMMUNE_QUARTIERS} dans son ensemble :
          nos annonces ne sont pas découpées par quartier.
        </p>

        {biensDeLaCommune.length ? (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {biensDeLaCommune.map((bien) => (
              <PropertyCard key={bien.reference} property={bien} />
            ))}
          </div>
        ) : (
          <Link
            to={`/acheter?ville=${encodeURIComponent(COMMUNE_QUARTIERS)}`}
            className="pilule-contour mt-8"
          >
            Suivre les biens de {COMMUNE_QUARTIERS}
          </Link>
        )}
      </Section>
    </>
  )
}
