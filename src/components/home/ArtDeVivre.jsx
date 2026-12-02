import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLangue } from '../../lib/langue'
import { photosSecteur } from '../../data/photos'

/**
 * « LA VIE EN MOSELLE-EST » — la respiration de la page.
 *
 * ─── CE QUE CETTE SECTION REMPLACE ──────────────────────────────────────
 *
 * Le bloc « À propos d'IMMOVIA » : deux colonnes, trois paragraphes à gauche,
 * une photographie à droite. Du texte de présentation, disposé comme du texte
 * de présentation. La référence traite ce moment-là autrement, et mieux : une
 * photographie PLEINE PAGE, un intitulé discret sur un rail à gauche, et une
 * seule phrase posée dessus. Pas d'arguments, pas de liste — une image et une
 * adresse.
 *
 * ─── LA PHRASE, ET SON ITALIQUE ─────────────────────────────────────────
 *
 * Chez eux : « Si le monde entier revient sans cesse sur la Côte d'Azur, ce
 * n'est pas un hasard. » en romain, puis, DANS LA FOULÉE et sans retour à la
 * ligne, « Entre mer et collines, de Cannes à Menton, un art de vivre. » en
 * italique. L'italique ne souligne pas un mot : il change de voix au milieu du
 * paragraphe, comme une incise. C'est ce mouvement-là qui est repris.
 *
 * LES MOTS SONT CEUX DE L'AGENCE. « Entre Sarreguemines, Saint-Avold et
 * Forbach » vient de sa page À propos ; « confiance, proximité et engagement »
 * aussi. Rien n'a été écrit pour l'occasion : la refonte est visuelle, et une
 * phrase d'ambiance inventée sur une agence qu'on ne connaît pas se repère à
 * dix mètres.
 *
 * ─── LA PHOTOGRAPHIE EST D'ICI ──────────────────────────────────────────
 *
 * La vallée de la Blies, entre Moselle et Sarre. Pas une villa de catalogue :
 * un lieu que les gens du secteur reconnaissent. Crédits et licence dans
 * `src/data/photos.js`.
 */

/**
 * CE QU'IMMOVIA MET EN AVANT.
 *
 * Ce sont les quatre engagements que le site porte déjà — proximité,
 * confiance, exigence, innovation — avec leurs textes repris mot pour mot.
 * Ils occupaient une section à eux, « Pourquoi nous choisir », faite de
 * panneaux dépliables : il fallait cliquer quatre fois pour lire quatre
 * paragraphes courts.
 *
 * Ils sont ici en clair, tous visibles d'un coup, juste sous la
 * photographie — au moment où l'on vient de regarder le pays et où la
 * question « et vous, qui êtes-vous ? » se pose d'elle-même.
 *
 * CE NE SONT PAS DES LIENS. C'est ce que l'agence dit d'elle, pas une
 * navigation : une flèche à côté d'« Exigence » promettrait une page qui
 * n'existe pas.
 */
const ENGAGEMENTS = ['proximite', 'confiance', 'exigence', 'innovation']

export function ArtDeVivre() {
  const { t } = useLangue()
  const photo = photosSecteur.bliesVallee

  return (
    <section className="bg-ink">
      {/* LA BANDE PHOTOGRAPHIQUE.
          `min-h-[86vh]` : chez eux l'image occupe presque tout l'écran, et
          c'est ce qui fait la pause. Une bande de 40 % de hauteur serait une
          illustration ; à 86 %, c'est un lieu où l'on entre. */}
      <div className="relative isolate flex min-h-[86vh] items-center overflow-hidden">
        <img
          src={photo.src}
          alt={photo.alt}
          width={2200}
          height={1467}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        {/* Voile en noir littéral : il assombrit une photographie, et une
            photographie ne s'éclaircit pas parce qu'on est passé en mode jour. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/40 to-black/20"
        />

        <div className="container-large">
          <div className="lg:flex lg:items-start lg:gap-4">
            {/* Le rail, comme sur les carrousels. */}
            <p className="intitule-rail mb-8 !text-[#F9F2E9]/70 lg:mb-0 lg:w-[198px] lg:shrink-0">
              {t('accueil.vieMoselle')}
            </p>

            <p className="max-w-[46rem] font-display text-[length:clamp(1.9rem,3.4vw,3.1rem)] font-normal leading-[1.22] tracking-[-0.03em] text-[#F9F2E9]">
              {t('accueil.artPhraseA')}{' '}
              <em className="font-normal italic text-[#F9F2E9]/85">{t('accueil.artPhraseB')}</em>
            </p>
          </div>
        </div>

        {/* Le crédit de la photographie, discret mais présent : la licence
            l'exige, et une mention en bas d'image est l'usage. */}
        <p className="absolute bottom-4 right-5 text-[0.62rem] text-white/40 sm:right-8">
          {photo.lieu} · {photo.auteur} ·{' '}
          <a
            href={photo.licenceHref}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-2 transition-colors hover:text-white/70"
          >
            {photo.licence}
          </a>
        </p>
      </div>

      {/* Les engagements, sous la photographie. */}
      <div className="container-large py-16 sm:py-24">
        <p className="intitule-section">{t('accueil.aProposIntitule')}</p>

        <ul className="mt-12 grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {ENGAGEMENTS.map((cle) => (
            <li key={cle}>
              <h3 className="font-display text-[1.6rem] font-normal tracking-[-0.03em] text-ink">
                {t(`engagement.${cle}.titre`)}
              </h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/65">
                {t(`engagement.${cle}.texte`)}
              </p>
            </li>
          ))}
        </ul>

        <Link to="/equipe" className="pilule-contour mt-12">
          {t('accueil.faireConnaissance')}
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>

    </section>
  )
}
