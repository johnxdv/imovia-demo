import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react'
import { useLangue } from '../../lib/langue'
import { team } from '../../data/team'
import { agency } from '../../data/agency'
import { BlocEventail } from './BlocEventail'

/**
 * LE JOUR EN COURS, D'APRÈS L'HORLOGE DU VISITEUR.
 *
 * `getDay()` rend 0 pour dimanche ; les horaires de l'agence commencent au
 * lundi. Le décalage est fait ici plutôt qu'au point d'appel, où on l'aurait
 * oublié une fois sur deux.
 *
 * La valeur est lue APRÈS le premier rendu : au prérendu, « aujourd'hui »
 * serait le jour où le site a été construit, figé dans le HTML servi à tout
 * le monde pendant des semaines.
 */
function useJourCourant() {
  const [jour, setJour] = useState(null)
  useEffect(() => {
    setJour((new Date().getDay() + 6) % 7)
  }, [])
  return jour
}

/**
 * L'ÉQUIPE — mêmes cartes que les réseaux et les avis.
 *
 * Les deux conseillers de l'agence, puis une TROISIÈME CARTE SANS
 * PHOTOGRAPHIE qui mène au recrutement. Elle n'est pas un emplacement vide
 * en attente d'un portrait : c'est une invitation, et c'est pour cela qu'elle
 * porte un texte plutôt qu'une image.
 *
 * Elle remplace à elle seule la section « Envie de faire de l'immobilier
 * autrement ? », qui occupait un écran entier pour dire la même chose.
 *
 * Les portraits et les rôles viennent de `src/data/team.js` — une seule
 * source, partagée avec la page Équipe. Un conseiller qui arrive ou qui part
 * y est renseigné une fois.
 */
export function BlocEquipe() {
  const { t } = useLangue()

  const cartes = [
    ...team.map((m) => ({
      cle: m.id,
      photo: m.photo?.src,
      alt: `${m.nom} — ${m.role}`,
      etiquette: m.nom,
      sousEtiquette: m.role,
      href: '/equipe',
    })),
    {
      cle: 'rejoindre',
      href: '/recrutement',
      contenu: (
        <span className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
          <span className="font-display text-[1.7rem] font-normal leading-[1.15] tracking-[-0.03em] text-[#F9F2E9]">
            {t('menu.rejoindre')}
          </span>
          <span className="text-[0.82rem] leading-relaxed text-[#F9F2E9]/60">
            {t('accueil.rejoindreTexte')}
          </span>
        </span>
      ),
    },
  ]

  return (
    <BlocEventail
      titreHaut={t('accueil.equipeTitreA')}
      titreBas={t('accueil.equipeTitreB')}
      cartes={cartes}
      ratio="aspect-[3/4]"
      // UN BLEU TRÈS SOMBRE, et non le brun des deux blocs précédents.
      // Réseaux et avis parlent de ce qui se dit du dehors ; l'équipe et le
      // contact sont l'agence elle-même. Le changement d'aplat marque ce
      // passage mieux qu'un titre, et la page garde deux familles de fond
      // au lieu d'une seule répétée trois fois.
      fond="bg-[#0C1420]"
      texte={t('accueil.equipeTexte')}
      etiquettePrecedent={t('carrousel.precedent')}
      etiquetteSuivant={t('carrousel.suivant')}
      apres={<Contact />}
    />
  )
}

/**
 * « PARLONS DE VOTRE PROJET » — l'ancienne section, repliée sous l'équipe.
 *
 * Elle occupait un écran entier pour une adresse, un téléphone et des
 * horaires. Elle est ici, sous les visages de ceux qu'on appelle — ce qui est
 * exactement l'endroit où la question se pose.
 *
 * LE POINT QUI CLIGNOTE DIT SI C'EST OUVERT MAINTENANT. Ce n'est pas une
 * décoration : il est vert et il pulse quand l'agence est ouverte à cette
 * heure-ci, gris et fixe sinon. Un point qui clignoterait dans les deux cas
 * ne dirait rien, et serait exactement le genre d'animation qu'on ajoute
 * pour faire joli.
 */
function Contact() {
  const { t } = useLangue()
  const jour = useJourCourant()

  return (
    <div className="mt-16 border-t border-[#F9F2E9]/15 pt-14 sm:mt-20">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_auto]">
        <div>
          <h3 className="font-display text-display-sm font-normal tracking-[-0.04em] text-[#F9F2E9]">
            {t('accueil.parlonsA')}
            <em className="font-normal italic">{t('accueil.parlonsB')}</em>
          </h3>

          <ul className="mt-8 space-y-4 text-[0.95rem]">
            <li>
              <a
                href={agency.phoneHref}
                className="inline-flex items-center gap-3 text-[#F9F2E9]/85 transition-colors hover:text-[#F9F2E9]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#F9F2E9]/50" strokeWidth={1.6} aria-hidden="true" />
                <span className="font-mono">{agency.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={agency.mapsHref}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-start gap-3 text-[#F9F2E9]/85 transition-colors hover:text-[#F9F2E9]"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F9F2E9]/50" strokeWidth={1.6} aria-hidden="true" />
                <span>
                  {agency.address.line1}
                  <br />
                  {agency.address.line2}
                </span>
              </a>
            </li>
          </ul>

          <Link
            to="/contact"
            className="group/c mt-10 inline-flex items-center gap-2 text-[0.95rem] text-[#F9F2E9] underline decoration-[#F9F2E9]/35 underline-offset-[6px] transition-colors hover:decoration-[#F9F2E9]"
          >
            {t('menu.contacter')}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/c:translate-x-1"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* LES HORAIRES, avec le jour courant mis en avant. */}
        <div className="lg:w-[20rem]">
          <p className="flex items-center gap-2.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#F9F2E9]/55">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            {t('accueil.horaires')}
          </p>

          <ul className="mt-5 space-y-2.5">
            {agency.hours.map((ligne, i) => {
              const cest = jour === i
              return (
                <li
                  key={ligne.jour}
                  aria-current={cest || undefined}
                  className={`flex items-baseline justify-between gap-4 text-[0.88rem] transition-colors duration-500 ease-plan ${
                    cest ? 'text-[#F9F2E9]' : 'text-[#F9F2E9]/45'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {/* Le repère n'existe que sur la ligne du jour : une pastille
                        transparente sur les six autres garderait leur texte
                        aligné sans rien ajouter de visible. */}
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                        cest ? 'animate-pouls bg-[#7FD1A8]' : 'bg-transparent'
                      }`}
                    />
                    {ligne.jour}
                  </span>
                  <span className="font-mono text-[0.8rem]">{ligne.horaire}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}
