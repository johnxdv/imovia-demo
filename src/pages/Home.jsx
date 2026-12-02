import { Link } from 'react-router-dom'
import { UserRound } from 'lucide-react'
import { Hero } from '../components/home/Hero'
import { CarrouselBiens } from '../components/home/CarrouselBiens'
import { GrilleVilles } from '../components/home/GrilleVilles'
import { BandeReseaux } from '../components/home/BandeReseaux'
import { Newsletter } from '../components/home/Newsletter'
import { ArtDeVivre } from '../components/home/ArtDeVivre'
import { PourquoiNous } from '../components/home/PourquoiNous'
import { AvisClients } from '../components/home/AvisClients'
import { JournalTeaser } from '../components/home/JournalTeaser'
import { BlocAgence } from '../components/home/BlocAgence'
import { Section } from '../components/ui/Section'
import { Reveal, RevealGroup, RevealChild } from '../components/ui/Reveal'
import { PlanFrame } from '../components/ui/PlanFrame'
import { PropertyCard } from '../components/ui/PropertyCard'
import { ArrowLink } from '../components/ui/ArrowLink'
import { Button } from '../components/ui/Button'
import { photoUrl, localPhoto } from '../lib/format'
import { PhotoLocale } from '../components/ui/PhotoLocale'
import { team } from '../data/team'
import { availableFor } from '../lib/properties'
import { useLangue } from '../lib/langue'

// Photo d'ouverture de la section « À propos » — les bords de la Sarre à
// Sarreguemines, fournie par l'agence et déclinée en quatre largeurs. Le
// recadrage reste au `object-cover` : l'image n'est jamais étirée.
const SARREGUEMINES = localPhoto('/photos/sarreguemines', [480, 768, 1100, 1304])

function About() {
  return (
    <Section tone="ink" divider dividerLabel="L'agence">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <h2 className="text-display-md text-stone">À propos d’IMMOVIA</h2>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-stone/75">
              <p>
                Chez IMMOVIA, nous sommes convaincus que l’immobilier est avant tout une histoire de
                confiance, de proximité et d’engagement.
              </p>
              <p>
                Implantée au cœur du village de Diebling, idéalement située entre Sarreguemines,
                Saint-Avold et Forbach, notre agence accompagne chaque client, qu’il soit
                propriétaire, acquéreur, vendeur, bailleur, investisseur ou locataire, avec une
                approche humaine, transparente et exigeante.
              </p>
              <p>
                Parce que chaque projet est unique, nous prenons le temps de vous écouter, de
                comprendre vos attentes et de vous proposer un accompagnement entièrement
                personnalisé.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-10">
              <ArrowLink to="/equipe">Faire connaissance</ArrowLink>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <div className="group relative aspect-[4/3] overflow-hidden">
              <PhotoLocale
                photo={SARREGUEMINES}
                sizes="(min-width:1024px) 45vw, 92vw"
                alt="Les bords de la Sarre à Sarreguemines, au cœur du secteur de l’agence"
                width={1304}
                height={941}
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              <PlanFrame />
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

// Rythme du défilement automatique et délai de reprise après une action
// manuelle — assez long pour ne pas reprendre la main sous les doigts du
// visiteur, assez court pour que la bande reparte d'elle-même.
const DEFILEMENT_MS = 4500
const REPRISE_APRES_ACTION_MS = 9000

function VendreCTA() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <img
          src={photoUrl('1613490493576-7fde63acd811', { w: 1920, q: 70 })}
          width={1920}
          height={1080}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/50" />
      </div>

      <div className="container-page relative py-24 sm:py-32">
        <div className="max-w-2xl">
          <h2 className="text-display-lg text-stone">Vous avez un bien à vendre ?</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone/80">
            Obtenez une estimation précise par un professionnel de l’immobilier, suivie d’un
            accompagnement à chaque étape jusqu’à la signature.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button to="/estimer" variant="primary" size="lg">
              Estimer mon bien
            </Button>
            <Button to="/vendre" variant="outline" size="lg" className="text-stone">
              Notre accompagnement
            </Button>
          </div>
        </div>
      </div>

      {/* Cadre de plan sur toute la section (élément signature) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-6 z-10 sm:inset-10">
        <span className="absolute left-0 top-0 h-8 w-8 border-l border-t border-brass/60" />
        <span className="absolute right-0 top-0 h-8 w-8 border-r border-t border-brass/60" />
        <span className="absolute bottom-0 left-0 h-8 w-8 border-b border-l border-brass/60" />
        <span className="absolute bottom-0 right-0 h-8 w-8 border-b border-r border-brass/60" />
      </div>
    </section>
  )
}

// Les deux conseillers de l'agence, suivis d'une case « Vous ? » invitant à
// candidater. Rôles et portraits viennent de `data/team` : une seule source
// pour l'aperçu de la page d'accueil et pour la page Équipe.
const conseillers = [
  ...team.map((m) => ({ key: m.id, nom: m.nom, role: m.role, photo: m.photo })),
  { key: 'recrutement', role: 'Vous ?', to: '/recrutement', invite: true },
]

function EquipeTeaser() {
  return (
    <Section tone="ink" divider dividerLabel="L'équipe">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <Reveal>
            {/* Deux lignes imposées à toutes les largeurs. « Une équipe
                engagée, » ne doit jamais se replier : le `whitespace-nowrap`
                l'interdit, et la taille descend en dessous de `display-md` sur
                les écrans trop étroits pour la contenir d'un trait — virgule
                comprise. */}
            <h2 className="font-display text-[length:clamp(1.3rem,7.6vw,2.75rem)] font-normal leading-[1.05] tracking-[-0.01em] text-stone sm:text-display-md">
              <span className="block whitespace-nowrap">Une équipe engagée,</span>
              <span className="block whitespace-nowrap">à vos côtés.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-stone/75">
              La proximité pour mieux vous comprendre,{' '}
              <span className="inline lg:block">l’exigence pour servir au mieux votre projet.</span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-8">
              <ArrowLink to="/equipe">Découvrir l’équipe</ArrowLink>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <RevealGroup className="grid grid-cols-3 gap-4">
            {conseillers.map((m) => {
              const card = (
                <div className="group relative flex aspect-[3/4] items-center justify-center overflow-hidden border border-white/10 bg-ink">
                  {m.photo ? (
                    <img
                      src={m.photo.src}
                      srcSet={m.photo.srcSet}
                      sizes="(min-width:1024px) 19vw, 30vw"
                      alt={m.nom}
                      loading="lazy"
                      className="h-full w-full object-cover object-top grayscale transition-all duration-500 ease-plan group-hover:grayscale-0"
                    />
                  ) : (
                    <UserRound
                      className={`h-14 w-14 transition-colors ${
                        m.invite ? 'text-brass/60 group-hover:text-brass' : 'text-stone/25'
                      }`}
                      strokeWidth={1}
                      aria-hidden="true"
                    />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                  <span className="absolute inset-x-3 bottom-3 font-mono text-[0.62rem] uppercase tracking-micro text-stone">
                    {m.role}
                  </span>
                  {m.invite ? <PlanFrame /> : null}
                </div>
              )
              return (
                <RevealChild key={m.key}>
                  {m.to ? (
                    <Link
                      to={m.to}
                      aria-label="Nous rejoindre — page recrutement"
                      className="block focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
                    >
                      {card}
                    </Link>
                  ) : (
                    card
                  )}
                </RevealChild>
              )
            })}
          </RevealGroup>
        </div>
      </div>
    </Section>
  )
}

function RecrutementTeaser() {
  return (
    <Section tone="stone" divider dividerLabel="Recrutement">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <Reveal>
            <h2 className="max-w-2xl text-display-md text-ink">
              Envie de faire de l’immobilier autrement ?
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70">
              Rejoignez une agence immobilière où proximité, exigence et innovation donnent une
              autre dimension au métier.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-4 lg:flex lg:justify-end">
          <Reveal delay={0.1}>
            <Button to="/recrutement" variant="solidDark" size="lg">
              Nous rejoindre
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

/**
 * LA PAGE D'ACCUEIL, DANS L'ORDRE DE LA RÉFÉRENCE.
 *
 * L'enchaînement suit celui des grandes agences éditoriales : on montre
 * d'abord les biens — c'est ce qu'on est venu voir —, puis le territoire, puis
 * l'agence, et seulement ensuite ce qu'elle dit d'elle-même.
 *
 *   1. le hero et sa recherche
 *   2. les biens à vendre, en ruban
 *   3. les biens à louer, en ruban
 *   4. la grille des communes, comptée sur les biens réels
 *   5. l'agence, en toutes lettres
 *   6. les réseaux (emplacements à remplir)
 *   7. la lettre d'information (formulaire prêt, non branché)
 *   8. la bande « vivre en Moselle-Est » et ses trois points
 *   9. les quatre piliers
 *  10. les avis clients (emplacements à remplir)
 *  11. l'appel à l'estimation
 *  12. le journal
 *  13. l'équipe, puis le recrutement
 *  14. les coordonnées de l'agence
 *
 * AUCUNE SECTION D'IMMOVIA N'A ÉTÉ PERDUE. Quatre ont changé de forme sans
 * changer de contenu : « Nos valeurs » est devenue les quatre piliers,
 * « Par où commencer » les trois points numérotés, « Derniers biens » les deux
 * rubans, et le bandeau de contact le bloc agence. Les textes sont les mêmes,
 * aux virgules près.
 */
export default function Home() {
  const { t } = useLangue()
  const aVendre = availableFor('vente')
  const aLouer = availableFor('location')

  return (
    <>
      <Hero />

      <CarrouselBiens
        intitule={t('accueil.railVente')}
        titre={
          <>
            {t('accueil.titreVente')}
            <em className="font-normal italic">{t('accueil.titreVenteEm')}</em>
          </>
        }
        chapeau={t('accueil.chapeauVente')}
        biens={aVendre}
        lienTout={{ to: '/acheter', label: t('accueil.voirVentes') }}
      />

      <CarrouselBiens
        intitule={t('accueil.railLocation')}
        titre={
          <>
            {t('accueil.titreLocation')}
            <em className="font-normal italic">{t('accueil.titreLocationEm')}</em>
          </>
        }
        chapeau={t('accueil.chapeauLocation')}
        biens={aLouer}
        lienTout={{ to: '/louer', label: t('accueil.voirLocations') }}
      />

      <GrilleVilles />
      <About />
      <BandeReseaux />
      <Newsletter />
      <ArtDeVivre />
      <PourquoiNous />
      <AvisClients />
      <VendreCTA />
      <JournalTeaser />
      <EquipeTeaser />
      <RecrutementTeaser />
      <BlocAgence />
    </>
  )
}
