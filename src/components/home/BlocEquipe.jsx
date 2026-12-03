import { useEffect, useState } from 'react'
import { Clock, Phone } from 'lucide-react'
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
 * ─── POURQUOI ILS ONT GROSSI ────────────────────────────────────────────
 *
 * Ils étaient six mentions de 13 px alignées au fil du texte, à 40 %
 * d'opacité : lisibles, et complètement effacées. Or c'est l'information
 * qu'on cherche juste avant d'appeler — « est-ce que c'est ouvert ? » —, et
 * elle est posée juste au-dessus des visages de ceux qu'on appelle. Elle
 * méritait d'être vue.
 *
 * Chaque jour est devenu une CELLULE : le nom en petites capitales au-dessus,
 * l'horaire en dessous à 0,95 rem. Six cellules de largeur égale, séparées
 * par des filets d'un pixel — c'est la forme d'un tableau d'affichage, et
 * c'est exactement ce que c'est.
 *
 * ─── LE JOUR COURANT EST ALLUMÉ, PAS SEULEMENT MARQUÉ ───────────────────
 *
 * Sa cellule prend un fond d'or très dilué, un liseré d'or, l'horaire en or
 * plein, et la pastille verte qui respire. Les cinq autres restent à 45 %.
 * Un seul des quatre signaux aurait suffi à le distinguer ; les quatre
 * ensemble font qu'on le trouve sans chercher, ce qui est le but.
 *
 * Le samedi dit « sur rendez-vous » et non un horaire : la cellule ne
 * suppose donc rien sur la forme du contenu.
 */
function Horaires() {
  const { t } = useLangue()
  const jour = useJourCourant()

  return (
    <div className="mb-14 sm:mb-16">
      <p className="flex items-center justify-center gap-2.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#C9A66B]">
        <Clock className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
        {t('accueil.horaires')}
      </p>

      {/* LA GRILLE PLUTÔT QUE LE FIL DU TEXTE.
          Six colonnes de largeur égale sur grand écran, trois sur téléphone,
          deux sur les plus petits. Les filets sont portés par les cellules
          elles-mêmes (`divide-x`), ce qui évite d'avoir à gérer le dernier
          séparateur — et ils disparaissent au passage à la ligne. */}
      <ul className="mx-auto mt-6 grid max-w-[54rem] grid-cols-2 overflow-hidden rounded-[8px] border border-[#F9F2E9]/12 bg-[#F9F2E9]/[0.03] sm:grid-cols-3 lg:grid-cols-6">
        {agency.hours.map((ligne, i) => {
          const cest = jour === i
          return (
            <li
              key={ligne.jour}
              aria-current={cest || undefined}
              className={[
                'relative flex flex-col items-center gap-1.5 px-3 py-4 text-center',
                'border-[#F9F2E9]/10 [&:not(:last-child)]:border-r',
                'transition-colors duration-500 ease-plan',
                cest ? 'bg-[#C9A66B]/12' : '',
              ].join(' ')}
            >
              {/* Le liseré d'or du jour courant est posé en superposition :
                  une bordure réelle aurait décalé la cellule d'un pixel et
                  fait sauter toute la rangée. */}
              {cest ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2px] shadow-[inset_0_0_0_1px_rgba(201,166,107,0.5)]"
                />
              ) : null}

              <span
                className={`flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] ${
                  cest ? 'text-[#C9A66B]' : 'text-[#F9F2E9]/45'
                }`}
              >
                {cest ? (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 animate-pouls rounded-full bg-[#7FD1A8]"
                  />
                ) : null}
                {ligne.jour}
              </span>

              {/* L'HORAIRE SE CASSE SUR SA BARRE OBLIQUE.

                  « 9h–12h / 14h–17h30 » ne tient pas sur une ligne dans une
                  cellule de 230 px : il repliait tout seul, et il repliait
                  n'importe où — « 9h–12h / 14h– » puis « 17h30 ». Le matin
                  et l'après-midi sont deux choses ; ce sont donc deux lignes,
                  et la coupure tombe là où elle a un sens.

                  Le samedi ne porte pas de barre (« sur rendez-vous ») : le
                  découpage rend alors un seul morceau, et la cellule n'a
                  qu'une ligne. Rien à prévoir pour ce cas, il se traite tout
                  seul. */}
              <span
                className={`flex flex-col items-center leading-[1.3] tracking-[-0.01em] ${
                  cest ? 'text-[#F9F2E9]' : 'text-[#F9F2E9]/70'
                }`}
              >
                {ligne.horaire.split('/').map((moitie) => (
                  <span key={moitie} className="text-[0.95rem]">
                    {moitie.trim()}
                  </span>
                ))}
              </span>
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
          {/* LE NUMÉRO, EN GRAND, À LA PLACE DU LIEN.
              « Nous contacter » menait vers un formulaire, c'est-à-dire vers
              une attente. Le numéro, lui, est l'action elle-même : sur
              téléphone il compose, sur ordinateur il se lit et se retient.
              C'est la seule chose qu'on puisse écrire ici qui ne demande rien
              au visiteur.

              Il est posé en police de titre, à la taille d'un titre — c'est
              ce que « en gros » veut dire ici : non pas un lien agrandi, mais
              un élément qui a le même poids que la phrase au-dessus.

              L'adresse du lien reste `agency.phoneHref`, donc la source
              unique : le numéro affiché et le numéro composé ne peuvent pas
              diverger. */}
          <a
            href={agency.phoneHref}
            className="group/t mt-7 inline-flex items-baseline gap-3 font-display text-[length:clamp(1.9rem,3.6vw,2.9rem)] font-normal tracking-[-0.04em] text-[#F9F2E9] transition-colors duration-300 ease-plan hover:text-[#C9A66B]"
          >
            <Phone
              className="h-[0.8em] w-[0.8em] shrink-0 translate-y-[0.06em] text-[#C9A66B]"
              strokeWidth={1.4}
              aria-hidden="true"
            />
            <span>{agency.phone}</span>
          </a>
        </div>

        {image(droite, 'aspect-[4/3] lg:aspect-[3/4]')}
      </div>
    </div>
  )
}
