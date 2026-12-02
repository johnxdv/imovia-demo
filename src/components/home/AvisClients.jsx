import { useEffect, useRef, useState } from 'react'
import { Quote, Star } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { avis } from '../../data/avis'
import { agency } from '../../data/agency'
import { useLangue } from '../../lib/langue'

/**
 * LES AVIS — un bandeau sombre, une note en grand, et les témoignages qui
 * glissent.
 *
 * ─── CE QUI EST AFFICHÉ EST CE QUI EXISTE ───────────────────────────────
 *
 * `src/data/avis.js` est vide, et le restera tant que les vrais avis Google de
 * l'agence n'y auront pas été recopiés. Un avis client est une parole
 * rapportée : l'écrire à la place de quelqu'un, même « pour l'exemple », c'est
 * publier un faux témoignage sur un site commercial.
 *
 * LA NOTE MOYENNE N'EST PAS INVENTÉE NON PLUS. Elle est CALCULÉE sur les avis
 * présents — donc absente tant qu'il n'y en a aucun. Afficher « 4,9 ★ » sur un
 * fichier vide serait exactement le genre de chiffre que le reste du dépôt
 * s'interdit.
 *
 * ─── POURQUOI UN FOND SOMBRE ICI ────────────────────────────────────────
 *
 * La page enchaîne l'ivoire depuis la bande photographique. Un bandeau sombre
 * isole les témoignages du reste comme une citation isole une voix : c'est le
 * seul endroit de la page où quelqu'un d'autre que l'agence parle, et cela
 * doit s'entendre. Les valeurs sont fixes, comme les deux autres aplats — une
 * couleur de marque ne bascule pas avec le thème.
 *
 * ─── QUAND IL Y AURA DES AVIS ───────────────────────────────────────────
 *
 * Le ruban glisse tout seul, au même moteur que les rubans de biens, et
 * s'arrête au survol. En dessous de trois avis il ne glisse pas : faire
 * tourner deux cartes en boucle donne l'impression d'un site qui tourne à
 * vide.
 */

const VITESSE = 18

/** La note moyenne, arrondie au dixième — ou `null` s'il n'y a rien. */
function moyenne(liste) {
  const notes = liste.map((a) => a.note).filter((n) => typeof n === 'number')
  if (!notes.length) return null
  return Math.round((notes.reduce((s, n) => s + n, 0) / notes.length) * 10) / 10
}

function Etoiles({ note, taille = 'h-4 w-4' }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${taille} ${i <= Math.round(note) ? 'fill-[#C9A66B] text-[#C9A66B]' : 'text-[#F9F2E9]/25'}`}
          strokeWidth={1.4}
        />
      ))}
    </span>
  )
}

export function AvisClients() {
  const { t } = useLangue()
  const reduire = useReducedMotion()
  const rubanRef = useRef(null)
  const [survol, setSurvol] = useState(false)

  const note = moyenne(avis)
  const glisse = !reduire && !survol && avis.length >= 3

  useEffect(() => {
    if (!glisse) return undefined
    const el = rubanRef.current
    if (!el) return undefined

    let image
    let precedent = performance.now()
    let position = el.scrollLeft
    let dernierEcrit = position

    const avancer = (maintenant) => {
      const delta = Math.min(maintenant - precedent, 100) / 1000
      precedent = maintenant
      if (Math.abs(el.scrollLeft - dernierEcrit) > 2) position = el.scrollLeft
      const moitie = el.scrollWidth / 2
      position += VITESSE * delta
      if (moitie > 0 && position >= moitie) position -= moitie
      el.scrollLeft = position
      dernierEcrit = el.scrollLeft
      image = requestAnimationFrame(avancer)
    }

    image = requestAnimationFrame(avancer)
    return () => cancelAnimationFrame(image)
  }, [glisse])

  const liste = glisse ? [...avis, ...avis] : avis

  return (
    <section data-entete="sombre" className="bg-[#1A1613] py-20 text-[#F9F2E9] sm:py-28">
      <div className="container-large">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-16">
          <div>
            <p className="intitule-rail !max-w-none !text-[#F9F2E9]/55">
              {t('accueil.confianceIntitule')}
            </p>
            <h2 className="mt-6 max-w-[16ch] font-display text-display-md font-normal leading-[1.1] tracking-[-0.05em]">
              <span className="block">{t('accueil.avisTitre')}</span>
              <span className="block italic">{t('accueil.avisTitreEm')}</span>
            </h2>
          </div>

          {/* LE BLOC DE NOTE.
              Il n'apparaît QUE s'il y a des avis à moyenner. */}
          {note !== null ? (
            <div className="mt-10 flex items-center gap-5 lg:mt-0">
              <span className="font-display text-[4rem] leading-none tracking-[-0.05em]">
                {note.toLocaleString('fr-FR', { minimumFractionDigits: 1 })}
              </span>
              <span>
                <Etoiles note={note} taille="h-5 w-5" />
                <span className="mt-2 block font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#F9F2E9]/55">
                  {avis.length} {t('accueil.avisSur')}
                </span>
              </span>
            </div>
          ) : null}
        </div>

        {avis.length ? (
          <ul
            ref={rubanRef}
            onMouseEnter={() => setSurvol(true)}
            onMouseLeave={() => setSurvol(false)}
            onFocusCapture={() => setSurvol(true)}
            onBlurCapture={() => setSurvol(false)}
            className="ruban snap-none scroll-auto mt-14 -mx-5 px-5 sm:-mx-8 sm:px-8"
          >
            {liste.map((a, i) => {
              const double = i >= avis.length
              return (
                <li
                  key={double ? `double-${i}` : i}
                  aria-hidden={double || undefined}
                  className="flex w-[84%] shrink-0 flex-col rounded-[6px] border border-[#F9F2E9]/15 p-7 sm:w-[46%] lg:w-[31%]"
                >
                  <Quote className="h-6 w-6 text-[#C9A66B]" strokeWidth={1.4} aria-hidden="true" />
                  <p className="mt-5 flex-1 font-display text-[1.25rem] font-normal leading-[1.4] tracking-[-0.02em]">
                    {a.texte}
                  </p>
                  <p className="mt-7 flex items-center justify-between gap-4 border-t border-[#F9F2E9]/10 pt-5">
                    <span className="text-[0.92rem] text-[#F9F2E9]/80">{a.auteur}</span>
                    <Etoiles note={a.note} />
                  </p>
                </li>
              )
            })}
          </ul>
        ) : (
          /* ════════════════════════════════════════════════════════════
             EMPLACEMENT À REMPLIR — aucun avis n'a été inventé.
             ════════════════════════════════════════════════════════════ */
          <div className="mt-14 rounded-[6px] border border-dashed border-[#F9F2E9]/25 p-10 text-center sm:p-14">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#C9A66B]">
              À remplir
            </p>
            <p className="mx-auto mt-5 max-w-[42rem] text-[1.05rem] leading-relaxed text-[#F9F2E9]/70">
              {t('accueil.avisVides')}
            </p>
            <p className="mx-auto mt-4 max-w-[42rem] font-mono text-[0.78rem] text-[#F9F2E9]/40">
              src/data/avis.js
            </p>
            {agency.googleReviewsHref ? (
              <a
                href={agency.googleReviewsHref}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-7 inline-flex items-center gap-2 text-[0.92rem] text-[#F9F2E9] underline decoration-[#F9F2E9]/35 underline-offset-[6px] transition-colors hover:decoration-[#F9F2E9]"
              >
                {t('accueil.avisGoogle')}
              </a>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}
