import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLangue } from '../../lib/langue'

/**
 * PHOTO DE LA BANDE « ART DE VIVRE » — un seul fichier, à remplacer tel quel.
 * Même règle que la photo d'accueil : déposer une autre image à cette adresse
 * suffit, il n'y a rien d'autre à toucher.
 */
const PHOTO = '/images/art-de-vivre.jpg'

/**
 * Les trois points numérotés.
 *
 * Ce sont les trois entrées « Par où commencer » qu'IMMOVIA affiche déjà, avec
 * leurs textes repris mot pour mot. Elles mènent aux mêmes pages qu'avant :
 * cette section ne crée aucune destination, elle en change la présentation.
 */
const POINTS = [
  {
    to: '/acheter',
    titre: 'Acheter',
    texte: 'Découvrez nos biens disponibles et trouvez celui qui correspond à votre projet.',
  },
  {
    to: '/louer',
    titre: 'Louer',
    texte: 'Découvrez nos biens à louer et trouvez votre prochain chez-vous.',
  },
  {
    to: '/vendre',
    titre: 'Vendre',
    texte: 'De l’estimation à la signature, nous vous accompagnons à chaque étape.',
  },
]

/**
 * LA BANDE « VIVRE EN MOSELLE-EST ».
 *
 * Une photographie pleine largeur, une phrase posée dessus dont la seconde
 * moitié passe en italique, puis trois points numérotés en dessous. C'est la
 * respiration de la page : aucune donnée, aucun bien, rien à comparer — juste
 * une image et une adresse.
 *
 * LA PHRASE EST CELLE DU SITE. « Implantée au cœur du village de Diebling,
 * entre Sarreguemines, Saint-Avold et Forbach » vient de la page À propos ;
 * « quartier par quartier, rue par rue » de la valeur Proximité. Rien n'a été
 * écrit pour l'occasion — la refonte est visuelle, pas éditoriale.
 */
export function ArtDeVivre() {
  const { t } = useLangue()
  return (
    <section className="bg-ink">
      {/* La bande photographique */}
      <div className="relative isolate flex min-h-[70vh] items-center overflow-hidden">
        <img
          src={PHOTO}
          alt=""
          aria-hidden="true"
          width={2000}
          height={1327}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/25"
        />

        <div className="container-large py-20 sm:py-28">
          <p className="inline-flex items-center gap-2.5 font-sans text-[0.72rem] uppercase tracking-[0.12em] text-[#F2EBDF]/70">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brass" />
            {t('accueil.vieMoselle')}
          </p>

          <p className="mt-7 max-w-[20ch] font-display text-[length:clamp(2rem,4.4vw,4rem)] font-normal leading-[1.1] tracking-[-0.045em] text-[#F2EBDF] sm:max-w-[26ch]">
            Implantée au cœur du village de Diebling, entre Sarreguemines, Saint-Avold et Forbach.{' '}
            <em className="font-normal italic text-[#F2EBDF]/80">
              Un secteur que nous connaissons quartier par quartier, rue par rue.
            </em>
          </p>
        </div>
      </div>

      {/* Les trois points numérotés */}
      <div className="container-large py-16 sm:py-24">
        <ul className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-3">
          {POINTS.map((point, i) => (
            <li key={point.to} className="border-t border-ink/15 pt-7">
              <Link
                to={point.to}
                className="group/pt block focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
              >
                <h3 className="flex items-baseline gap-3 font-display text-[clamp(1.4rem,2.4vw,2rem)] font-normal tracking-[-0.03em] text-ink">
                  <span className="numero-pilier">{String(i + 1).padStart(2, '0')}</span>
                  <span className="transition-colors group-hover/pt:text-brass">{point.titre}</span>
                </h3>
                <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-ink/65">
                  {point.texte}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.85rem] text-brass">
                  {t('accueil.decouvrir')}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/pt:translate-x-1"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
