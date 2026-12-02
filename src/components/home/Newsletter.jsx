import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { useLangue } from '../../lib/langue'

/**
 * RESTEZ INFORMÉ — le formulaire d'inscription.
 *
 * ════════════════════════════════════════════════════════════════════════
 *  CE FORMULAIRE N'EST PAS BRANCHÉ. Aucun outil d'envoi n'existe dans le
 *  projet : il n'y a ni liste, ni fournisseur, ni route d'inscription.
 * ════════════════════════════════════════════════════════════════════════
 *
 * Il est donc écrit prêt à l'être, et il le DIT au visiteur plutôt que de
 * faire semblant : un champ qui accepte une adresse et ne l'envoie nulle part
 * est pire qu'un champ absent — la personne croit s'être inscrite.
 *
 * ─── POUR LE BRANCHER ────────────────────────────────────────────────────
 *
 * Il manque une route — par exemple `api/newsletter.js`, sur le modèle de
 * `api/lead.js` qui envoie déjà par Resend — et la clé de la liste chez le
 * fournisseur retenu. Il suffira ensuite de remplacer le corps de `envoyer`
 * ci-dessous par l'appel à cette route : le reste du composant, validation et
 * états compris, est déjà en place.
 */
export function Newsletter() {
  const { t } = useLangue()
  const [email, setEmail] = useState('')
  const [etat, setEtat] = useState('repos')

  const envoyer = (e) => {
    e.preventDefault()
    // ── À REMPLACER PAR L'APPEL RÉEL ─────────────────────────────────────
    // await fetch('/api/newsletter', { method: 'POST', … })
    // Tant qu'il n'existe pas, on ne prétend pas avoir enregistré l'adresse.
    setEtat('non-branche')
  }

  return (
    <section className="bg-ink py-16 sm:py-24">
      <div className="container-large">
        <div className="grid grid-cols-1 items-end gap-10 border-t border-ink/15 pt-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="intitule-section">{t('accueil.lettreIntitule')}</p>
            <h2 className="mt-5 max-w-[16ch] font-display text-display-md font-normal text-ink">
              {t('accueil.resterInforme')}
              <em className="font-normal italic">{t('accueil.resterInformeEm')}</em>
            </h2>
            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink/65">
              Les nouveaux biens, les analyses du marché de la Moselle-Est et les conseils de
              l’agence, quelques fois par an.
            </p>
          </div>

          <form onSubmit={envoyer} className="w-full">
            <label className="block">
              <span className="font-sans text-[0.68rem] uppercase tracking-[0.1em] text-ink/45">
                {t('accueil.votreEmail')}
              </span>
              <div className="mt-3 flex items-end gap-4">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (etat !== 'repos') setEtat('repos')
                  }}
                  placeholder="prenom@exemple.fr"
                  className="min-w-0 flex-1 appearance-none border-0 border-b border-ink/25 bg-transparent px-0 py-2.5 text-[0.95rem] text-ink placeholder:text-ink/30 focus:border-brass focus:outline-none focus:ring-0"
                />
                <button
                  type="submit"
                  className="group/nl inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-brass px-6 py-3 text-[0.85rem] text-sur-or transition-colors duration-300 ease-plan hover:bg-brass/90"
                >
                  {t('accueil.sInscrire')}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/nl:translate-x-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </label>

            {/* L'état est dit franchement : la lettre n'est pas encore en
                service, et personne ne doit croire s'y être inscrit. */}
            <p
              role="status"
              aria-live="polite"
              className="mt-4 flex items-start gap-2 text-[0.82rem] leading-relaxed text-ink/55"
            >
              {etat === 'non-branche' ? (
                <>
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brass" strokeWidth={2} aria-hidden="true" />
                  <span>
                    La lettre n’est pas encore ouverte&nbsp;: votre adresse n’a pas été enregistrée.
                    Écrivez-nous en attendant, nous vous préviendrons du premier envoi.
                  </span>
                </>
              ) : (
                <span className="text-ink/45">
                  Formulaire prêt à être branché — aucun envoi n’est effectué pour le moment.
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
