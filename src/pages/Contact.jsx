import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Check } from 'lucide-react'
import { PageHeader } from '../components/ui/PageHeader'
import { Section } from '../components/ui/Section'
import { ConsentNotice } from '../components/ui/ConsentNotice'
import { agency } from '../data/agency'
import { CarteAgence } from '../components/ui/CarteAgence'

const labelClass = 'mb-2 block font-mono text-[0.62rem] uppercase tracking-micro text-stone/50'
const controlClass =
  'w-full border border-brass/25 bg-transparent px-4 py-3 font-sans text-sm text-stone placeholder:text-stone/35 focus:border-brass focus:outline-none'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const bien = searchParams.get('bien')
  const [sent, setSent] = useState(false)

  const initialMessage = bien
    ? `Bonjour,\n\nJe souhaite organiser une visite du bien ${bien}.\n\nMerci de me recontacter.`
    : ''

  const handleSubmit = (e) => {
    e.preventDefault()
    // Démonstrateur — aucun envoi réseau. Confirmation côté client.
    setSent(true)
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons de votre projet."
        intro="Une question, une visite, une estimation ? Écrivez-nous ou passez nous voir. Nous répondons vite."
      />

      <Section tone="ink" py="pb-24 pt-4 sm:pb-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Formulaire */}
          <div className="lg:col-span-7">
            {sent ? (
              <div className="relative border border-brass/30 p-8 sm:p-12">
                <Check className="h-8 w-8 text-brass" strokeWidth={1.5} aria-hidden="true" />
                <h2 className="mt-6 text-display-md text-stone">Message bien reçu.</h2>
                <p className="mt-4 max-w-md text-stone/75">
                  Merci. Nous revenons vers vous dans les meilleurs délais. Pour une demande urgente,
                  appelez-nous directement au{' '}
                  <a href={agency.phoneHref} className="text-brass hover:underline">
                    {agency.phone}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate={false}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nom" className={labelClass}>
                      Nom *
                    </label>
                    <input id="nom" name="nom" required autoComplete="name" className={controlClass} />
                  </div>
                  <div>
                    <label htmlFor="tel" className={labelClass}>
                      Téléphone
                    </label>
                    <input
                      id="tel"
                      name="tel"
                      type="tel"
                      autoComplete="tel"
                      className={`${controlClass} font-mono`}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={controlClass}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className={labelClass}>
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      defaultValue={initialMessage}
                      className={`${controlClass} resize-y`}
                    />
                  </div>
                </div>

                <div className="mt-8">
                  <ConsentNotice id="contact-consent" textClassName="text-stone/80" />
                </div>

                <div className="mt-6 flex items-center gap-6">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 bg-brass px-8 py-4 font-mono text-[0.72rem] uppercase tracking-micro text-sur-or transition-colors duration-300 ease-plan hover:bg-brass/90"
                  >
                    Envoyer
                  </button>
                  <p className="font-mono text-[0.62rem] uppercase tracking-micro text-stone/40">
                    * Champs requis
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Coordonnées + carte */}
          <div className="lg:col-span-5">
            {/* ════════════════════════════════════════════════════════
                LE NUMÉRO N'EST PLUS UNE LIGNE DE LISTE.

                Il figurait en quatrième position d'une colonne de
                coordonnées, en 14 px, entre un courriel et une adresse —
                trois informations de même poids, dont celle qui compte
                était la moins visible. Sur une page qui s'appelle
                « Contact », le téléphone est l'action, pas une donnée.

                Il est donc sorti de la liste et posé au-dessus, dans le
                même cadre allumé que sur l'accueil : aplat d'or dilué,
                liseré, et le halo de `lueur-appel` qui respire en quatre
                secondes. Deux endroits du site proposent d'appeler, et
                ils le proposent de la même façon — c'est ce qui fait
                qu'on le reconnaît.
                ════════════════════════════════════════════════════════ */}
            <a
              href={agency.phoneHref}
              className="lueur-appel group/t mb-10 flex flex-col items-start gap-1.5 rounded-[10px] border border-brass/35 bg-brass/[0.07] px-7 py-5 transition-colors duration-500 ease-plan hover:bg-brass/[0.14]"
            >
              <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-brass">
                <Phone className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                Appelez-nous
              </span>
              <span className="font-display text-[length:clamp(1.7rem,3vw,2.4rem)] font-normal leading-none tracking-[-0.04em] text-stone transition-colors duration-300 group-hover/t:text-brass">
                {agency.phone}
              </span>
            </a>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                <Mail className="mt-1 h-5 w-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className={labelClass}>Email</p>
                  <a
                    href={`mailto:${agency.email}`}
                    className="font-mono text-stone transition-colors hover:text-brass"
                  >
                    {agency.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className={labelClass}>Adresse</p>
                  <p className="text-stone">
                    {agency.address.line1}
                    <br />
                    {agency.address.line2}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-brass" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className={labelClass}>Horaires</p>
                  {/* Une ligne par jour — le samedi sur rendez-vous compris. */}
                  <dl className="mt-1 space-y-1">
                    {agency.hours.map(({ jour, horaire }) => (
                      <div key={jour} className="flex gap-3 text-stone">
                        <dt className="w-24 shrink-0">{jour}</dt>
                        <dd className="font-mono text-sm text-stone/80">{horaire}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            </ul>

            <CarteAgence className="mt-10 aspect-[4/3] border border-brass/25" />
          </div>
        </div>
      </Section>
    </>
  )
}
