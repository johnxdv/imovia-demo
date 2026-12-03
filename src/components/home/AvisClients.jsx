import { Quote, Star } from 'lucide-react'
import { avis } from '../../data/avis'
import { useLangue } from '../../lib/langue'
import { BlocEventail } from './BlocEventail'

/**
 * LES AVIS — même direction artistique que les réseaux, et juste en dessous.
 *
 * ════════════════════════════════════════════════════════════════════════
 *  AUCUN AVIS N'A ÉTÉ INVENTÉ. `src/data/avis.js` est vide, et le restera
 *  tant que les vrais avis Google de l'agence n'y auront pas été recopiés.
 * ════════════════════════════════════════════════════════════════════════
 *
 * Un avis client est une parole rapportée : l'écrire à la place de quelqu'un,
 * même « pour l'exemple », c'est publier un faux témoignage sur un site
 * commercial.
 *
 * LA NOTE MOYENNE EST CALCULÉE, PAS ÉCRITE. Elle porte donc sur les avis
 * présents, et disparaît quand il n'y en a aucun. Afficher « 4,9 ★ » sur un
 * fichier vide serait exactement le genre de chiffre que le reste du dépôt
 * s'interdit.
 *
 * LE FORMAT EST UN RECTANGLE COUCHÉ, et c'est le seul écart avec les
 * réseaux : une publication Instagram est verticale, un avis se lit en
 * largeur — c'est du texte, pas une image. Le reste — l'aplat, l'éventail,
 * les flèches, les proportions — vient du même composant, et ne peut donc
 * pas diverger.
 */

function Etoiles({ note }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i <= Math.round(note) ? 'fill-[#C9A66B] text-[#C9A66B]' : 'text-[#F9F2E9]/25'
          }`}
          strokeWidth={1.4}
        />
      ))}
    </span>
  )
}

/** La note moyenne, au dixième — ou `null` s'il n'y a rien à moyenner. */
function moyenne(liste) {
  const notes = liste.map((a) => a.note).filter((n) => typeof n === 'number')
  if (!notes.length) return null
  return Math.round((notes.reduce((s, n) => s + n, 0) / notes.length) * 10) / 10
}

const CADRES_VIDES = 5

export function AvisClients() {
  const { t } = useLangue()
  const note = moyenne(avis)

  const cartes = avis.length
    ? avis.map((a, i) => ({
        cle: i,
        contenu: (
          <span className="flex h-full w-full flex-col justify-between p-6 text-left">
            <Quote className="h-5 w-5 text-[#C9A66B]" strokeWidth={1.4} aria-hidden="true" />
            <span className="font-display text-[1.1rem] leading-[1.4] tracking-[-0.02em] text-[#F9F2E9]">
              {a.texte}
            </span>
            <span className="flex items-center justify-between gap-3">
              <span className="text-[0.85rem] text-[#F9F2E9]/75">{a.auteur}</span>
              <Etoiles note={a.note} />
            </span>
          </span>
        ),
      }))
    : Array.from({ length: CADRES_VIDES }, (_, i) => ({
        cle: i,
        contenu: (
          <>
            <Quote className="h-6 w-6 text-[#F9F2E9]/45" strokeWidth={1.4} aria-hidden="true" />
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#F9F2E9]/55">
              À remplir
            </span>
            <span className="text-[0.78rem] leading-snug text-[#F9F2E9]/40">
              {t('accueil.avisCadreVide')}
            </span>
          </>
        ),
      }))

  return (
    <BlocEventail
      titreHaut={t('accueil.avisTitre')}
      titreBas={t('accueil.avisTitreEm')}
      cartes={cartes}
      ratio="aspect-[4/3]"
      serre
      texte={avis.length ? null : t('accueil.avisVides')}
      etiquettePrecedent={t('carrousel.precedent')}
      etiquetteSuivant={t('carrousel.suivant')}
      pied={
        note !== null ? (
          <div className="flex items-center gap-4 sm:justify-end">
            <span className="font-display text-[3rem] leading-none tracking-[-0.05em]">
              {note.toLocaleString('fr-FR', { minimumFractionDigits: 1 })}
            </span>
            <span>
              <Etoiles note={note} />
              <span className="mt-1.5 block font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[#F9F2E9]/55">
                {avis.length} {t('accueil.avisSur')}
              </span>
            </span>
          </div>
        ) : null
      }
    />
  )
}
