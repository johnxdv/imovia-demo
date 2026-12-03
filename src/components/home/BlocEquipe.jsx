import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { useLangue } from '../../lib/langue'
import { team } from '../../data/team'
import { agency } from '../../data/agency'
import { photosSecteur } from '../../data/photos'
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
      texte={t('accueil.equipeTexte')}
      etiquettePrecedent={t('carrousel.precedent')}
      etiquetteSuivant={t('carrousel.suivant')}
      encastre
      avantTitre={<Horaires />}
      apres={<Contact />}
    />
  )
}

/**
 * LES HORAIRES, EN BANDEAU AU-DESSUS DU TITRE.
 *
 * Ils occupaient une colonne à droite de « Parlons de votre projet », en face
 * du téléphone et de l'adresse — trois informations de même nature alignées
 * côte à côte, qui se regardaient sans rien se dire.
 *
 * Ils sont maintenant une ligne au-dessus de l'équipe : six jours, six
 * horaires, lus d'une traite. C'est l'information qu'on cherche avant
 * d'appeler, et elle est désormais juste au-dessus des visages de ceux qu'on
 * appelle.
 *
 * LA PASTILLE DIT SI C'EST OUVERT AUJOURD'HUI. Elle est verte et respire sur
 * la ligne du jour courant, absente les autres jours. Un point qui
 * clignoterait partout ne dirait rien.
 */
function Horaires() {
  const { t } = useLangue()
  const jour = useJourCourant()

  return (
    <div className="mb-14 sm:mb-16">
      <p className="flex items-center justify-center gap-2.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-[#F9F2E9]/55">
        <Clock className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
        {t('accueil.horaires')}
      </p>

      <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        {agency.hours.map((ligne, i) => {
          const cest = jour === i
          return (
            <li
              key={ligne.jour}
              aria-current={cest || undefined}
              className={`inline-flex items-center gap-2 text-[0.82rem] transition-colors duration-500 ease-plan ${
                cest ? 'text-[#F9F2E9]' : 'text-[#F9F2E9]/40'
              }`}
            >
              {cest ? (
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 animate-pouls rounded-full bg-[#7FD1A8]"
                />
              ) : null}
              <span>{ligne.jour}</span>
              <span className="font-mono text-[0.74rem] text-[#F9F2E9]/55">{ligne.horaire}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/**
 * « PARLONS DE VOTRE PROJET » — une invitation centrée, entre deux vues.
 *
 * ─── CE QUI A ÉTÉ RETIRÉ, ET POURQUOI ───────────────────────────────────
 *
 * Le téléphone et l'adresse. Ils figurent déjà dans le pied de page, trois
 * cents pixels plus bas, et au bas de chaque fiche de bien. Les répéter ici
 * encombrait le moment d'une liste de coordonnées là où il ne fallait qu'une
 * phrase et une porte.
 *
 * ─── DEUX IMAGES, UNE DE CHAQUE CÔTÉ ────────────────────────────────────
 *
 * Elles encadrent le titre plutôt que de le surmonter : c'est une composition
 * symétrique, et la symétrie est ce qui dit « on s'arrête ici ». Sur
 * téléphone elles passent en dessous, côte à côte — une colonne de trois
 * blocs empilés aurait rallongé la page pour rien.
 */
function Contact() {
  const { t } = useLangue()
  const gauche = photosSecteur.sarregueminesPont
  const droite = photosSecteur.bliesAutomne

  const image = (photo, classe) => (
    <span className={`block overflow-hidden rounded-[6px] ${classe}`}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    </span>
  )

  return (
    <div className="mt-16 border-t border-[#F9F2E9]/12 pt-14 sm:mt-20">
      <div className="grid items-center gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
        {image(gauche, 'aspect-[4/3] lg:aspect-[3/4]')}

        <div className="order-first text-center sm:order-none sm:col-span-2 lg:order-none lg:col-span-1 lg:px-4">
          <h3 className="font-display text-display-sm font-normal tracking-[-0.04em] text-[#F9F2E9]">
            {t('accueil.parlonsA')}
            <em className="font-normal italic">{t('accueil.parlonsB')}</em>
          </h3>
          <p className="mx-auto mt-6 max-w-[26rem] text-[0.95rem] leading-relaxed text-[#F9F2E9]/65">
            {t('accueil.parlonsTexte')}
          </p>
          <Link
            to="/contact"
            className="group/c mt-8 inline-flex items-center gap-2 text-[0.95rem] text-[#F9F2E9] underline decoration-[#F9F2E9]/35 underline-offset-[6px] transition-colors hover:decoration-[#F9F2E9]"
          >
            {t('menu.contacter')}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/c:translate-x-1"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </Link>
        </div>

        {image(droite, 'aspect-[4/3] lg:aspect-[3/4]')}
      </div>
    </div>
  )
}
