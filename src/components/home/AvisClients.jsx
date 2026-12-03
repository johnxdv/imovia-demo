import { useEffect, useRef, useState } from 'react'
import { Quote, Star } from 'lucide-react'
import { avis } from '../../data/avis'
import { useLangue } from '../../lib/langue'

/**
 * LA BANDE DES AVIS — une PARTIE du bloc réseaux, et non une section.
 *
 * ─── POURQUOI ELLE N'EST PLUS UNE SECTION ───────────────────────────────
 *
 * Les deux blocs partageaient déjà la couleur et se suivaient de près, mais
 * ils restaient deux `<section>` : deux titres de même rang, deux éventails
 * de même taille, deux aplats qui se rejoignaient sans se confondre. On
 * voyait la couture — c'est exactement ce qu'on voulait éviter.
 *
 * La bande est désormais rendue À L'INTÉRIEUR du bloc réseaux. Il n'y a plus
 * qu'une section, un seul aplat, un seul dégradé d'or qui court du haut du
 * bloc jusqu'en bas. La couture a disparu parce qu'il n'y a plus deux
 * morceaux à raccorder.
 *
 * ─── ELLE EST BEAUCOUP PLUS PETITE, ET C'EST LE POINT ───────────────────
 *
 * Plus d'éventail, plus de flèches, plus de grand titre : une ligne de titre
 * et une rangée de cartes basses. L'éventail est le GESTE du bloc réseaux ;
 * le répéter cinquante pixels plus bas en aurait fait une figure de style au
 * lieu d'une signature. La bande se range sous lui au lieu de lui répondre.
 *
 * ─── AUCUN AVIS N'A ÉTÉ INVENTÉ ─────────────────────────────────────────
 *
 * `src/data/avis.js` est vide et le restera tant que les vrais avis Google
 * n'y auront pas été recopiés. Un avis client est une parole rapportée :
 * l'écrire à la place de quelqu'un, même « pour l'exemple », c'est publier un
 * faux témoignage sur un site commercial.
 *
 * La note moyenne est CALCULÉE sur les avis présents, donc absente tant qu'il
 * n'y en a aucun. Afficher « 4,9 ★ » sur un fichier vide serait le genre de
 * chiffre que le reste du dépôt s'interdit.
 */

/** Nombre de cadres montrés tant qu'aucun avis n'est renseigné. */
const CADRES_VIDES = 4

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

/**
 * « Est-ce que c'est entré dans l'écran ? » — une fois, et pour de bon.
 *
 * L'observateur se débranche dès qu'il a répondu oui : l'arrivée est un
 * moment, pas un état. Refaire disparaître les cartes en remontant donnerait
 * l'impression d'une page qui se défait derrière soi.
 */
function useArriveeAuDefilement() {
  const ref = useRef(null)
  const [vu, setVu] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setVu(true)
      return undefined
    }
    const observateur = new IntersectionObserver(
      ([entree]) => {
        if (entree.isIntersecting) {
          setVu(true)
          observateur.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    observateur.observe(el)
    return () => observateur.disconnect()
  }, [])

  return { ref, vu }
}

export function AvisClients() {
  const { t } = useLangue()
  const note = moyenne(avis)
  const { ref, vu } = useArriveeAuDefilement()

  const cartes = avis.length
    ? avis.slice(0, 4)
    : Array.from({ length: CADRES_VIDES }, (_, i) => ({ vide: true, cle: i }))

  return (
    <div ref={ref} className="mt-16 border-t border-[#F9F2E9]/12 pt-12 sm:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h3 className="font-display text-[length:clamp(1.5rem,2.6vw,2.1rem)] font-normal tracking-[-0.04em]">
          {t('accueil.avisTitre')}{' '}
          <em className="font-normal italic">{t('accueil.avisTitreEm')}</em>
        </h3>

        {note !== null ? (
          <p className="flex items-center gap-3">
            <span className="font-display text-[2.2rem] leading-none tracking-[-0.04em]">
              {note.toLocaleString('fr-FR', { minimumFractionDigits: 1 })}
            </span>
            <span>
              <Etoiles note={note} />
              <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.08em] text-[#F9F2E9]/55">
                {avis.length} {t('accueil.avisSur')}
              </span>
            </span>
          </p>
        ) : null}
      </div>

      {/* Les cartes se découvrent une à une à l'entrée dans l'écran. */}
      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cartes.map((a, i) => (
          <li
            key={a.cle ?? i}
            style={{ transitionDelay: `${i * 110}ms` }}
            className={`rounded-[6px] border p-5 transition-all duration-700 ease-plan ${
              vu ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            } ${
              a.vide
                ? 'border-dashed border-[#F9F2E9]/22 bg-[#F9F2E9]/[0.03]'
                : 'border-[#F9F2E9]/14 bg-[#F9F2E9]/[0.04]'
            }`}
          >
            <Quote className="h-4 w-4 text-[#C9A66B]" strokeWidth={1.5} aria-hidden="true" />
            {a.vide ? (
              <>
                <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#C9A66B]">
                  À remplir
                </p>
                <p className="mt-2 text-[0.8rem] leading-snug text-[#F9F2E9]/45">
                  {t('accueil.avisCadreVide')}
                </p>
              </>
            ) : (
              <>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-[#F9F2E9]/85">{a.texte}</p>
                <p className="mt-4 flex items-center justify-between gap-3 border-t border-[#F9F2E9]/10 pt-3">
                  <span className="text-[0.82rem] text-[#F9F2E9]/70">{a.auteur}</span>
                  <Etoiles note={a.note} />
                </p>
              </>
            )}
          </li>
        ))}
      </ul>

      {!avis.length ? (
        <p className="mt-6 max-w-[44rem] text-[0.86rem] leading-relaxed text-[#F9F2E9]/55">
          {t('accueil.avisVides')}
        </p>
      ) : null}
    </div>
  )
}
