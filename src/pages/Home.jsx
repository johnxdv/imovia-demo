import { Link } from 'react-router-dom'
import { UserRound } from 'lucide-react'
import { Hero } from '../components/home/Hero'
import { CarrouselBiens } from '../components/home/CarrouselBiens'
import { GrilleVilles } from '../components/home/GrilleVilles'
import { BandeReseaux } from '../components/home/BandeReseaux'
import { ArtDeVivre } from '../components/home/ArtDeVivre'
import { AvisClients } from '../components/home/AvisClients'
import { BlocAgence } from '../components/home/BlocAgence'
import { Section } from '../components/ui/Section'
import { Reveal, RevealGroup, RevealChild } from '../components/ui/Reveal'
import { PropertyCard } from '../components/ui/PropertyCard'
import { ArrowLink } from '../components/ui/ArrowLink'
import { Button } from '../components/ui/Button'
import { photoUrl } from '../lib/format'
import { team } from '../data/team'
import { availableFor } from '../lib/properties'
import { useLangue } from '../lib/langue'

// Photo d'ouverture de la section « À propos » — les bords de la Sarre à
// Sarreguemines, fournie par l'agence et déclinée en quatre largeurs. Le
// recadrage reste au `object-cover` : l'image n'est jamais étirée.

// LE BLOC « À PROPOS » A ÉTÉ RETIRÉ, PAS DÉPLACÉ.
//
// C'étaient deux colonnes : trois paragraphes de présentation à gauche, une
// photographie à droite. Il disait des choses justes, et il les disait comme
// une plaquette. La référence traite ce moment autrement — une image pleine
// page et une seule phrase —, et c'est `ArtDeVivre` qui tient désormais ce
// rôle, avec les mots de l'agence et une vue de la vallée de la Blies.
//
// Rien n'est perdu : la page `/equipe` porte la présentation longue, et c'est
// sa place.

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
    <Section tone="ink">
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
    <Section tone="stone">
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

      {/* Le second ruban n'a qu'une étiquette : « En location ». Il se lit
          dans la foulée du premier, pas comme un nouveau chapitre. */}
      <CarrouselBiens
        titre={t('accueil.enLocation')}
        serre
        biens={aLouer}
        lienTout={{ to: '/louer', label: t('accueil.voirLocations') }}
      />

      {/* LES VILLES, puis les réseaux, puis la respiration.
          On a vu ce qu'il y a à vendre et à louer ; la question suivante est
          « où ? », puis « à quoi ça ressemble », puis « qui êtes-vous ». */}
      <GrilleVilles />

      <BandeReseaux />

      {/* La respiration : une photographie du secteur, pleine page, et ce
          qu'IMMOVIA met en avant. */}
      <ArtDeVivre />

      <AvisClients />
      <VendreCTA />
      <EquipeTeaser />
      <RecrutementTeaser />
      <BlocAgence />

      {/* CE QUI A ÉTÉ RETIRÉ DE L'ACCUEIL, ET POURQUOI.

          « Pourquoi nous choisir » : quatre piliers dépliables. Leur contenu
          n'est pas perdu — il est devenu ce qu'IMMOVIA met en avant, sous la
          photographie de la bande « vie en Moselle-Est », où il tombe au bon
          moment plutôt que dans une section à lui.

          « La lettre d'IMMOVIA » : un formulaire d'inscription qui n'était
          relié à rien. Une page d'accueil n'a pas à porter un champ qui ne
          mène nulle part.

          Les trois étapes « Acheter / Louer / Vendre » : la barre les porte
          déjà, et chacune a son panneau. Les répéter en bas de page, c'est
          proposer une troisième fois ce qu'on a proposé deux fois.

          LE JOURNAL N'EST PLUS SUR L'ACCUEIL non plus.
          Il reste atteignable depuis la barre (« Le journal », à droite du
          logo), depuis le panneau « L'agence » et depuis le pied de page. Les
          articles s'adressent d'abord aux moteurs ; leur donner une section de
          la page d'accueil, c'était pousser vers la lecture quelqu'un venu
          chercher un bien. */}
    </>
  )
}
