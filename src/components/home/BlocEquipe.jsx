import { useEffect, useRef, useState } from 'react'
import { Clock, Phone } from 'lucide-react'
import { useLangue } from '../../lib/langue'
import { team } from '../../data/team'
import { agency } from '../../data/agency'
import { photosAgence } from '../../data/photos'
import { enMots, useRevele } from '../../lib/useRevele'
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
      revele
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

  /**
   * LE JOUR CHOISI À LA MAIN, ET LE BALAYAGE QUI LE CONFIRME.
   *
   * Une cellule d'horaire n'est pas un lien : cliquer dessus ne change pas
   * de page, et sans retour on se demande si le clic a été pris. D'où les
   * deux effets du clic — la cellule reste allumée (liseré d'or, horaire en
   * plein), et une bande d'or la traverse une fois.
   *
   * ─── POURQUOI L'ANIMATION EST RELANCÉE À LA MAIN ──────────────────────
   *
   * Une animation CSS ne repart pas si l'attribut qui la déclenche est déjà
   * posé : recliquer sur la même cellule ne ferait rien. On le retire, on
   * force un reflux en lisant `offsetWidth` — c'est la seule façon de dire
   * au navigateur « oublie ce que tu sais de cet élément » — puis on le
   * repose. Sans la lecture, les deux écritures seraient groupées et
   * l'attribut n'aurait jamais semblé changer.
   *
   * ─── CE QUE LE CHOIX NE FAIT PAS ──────────────────────────────────────
   *
   * Il ne remplace pas « aujourd'hui ». La pastille verte reste sur le jour
   * courant, toujours, même quand on en regarde un autre : c'est une
   * information, pas une sélection. Les deux cellules peuvent être allumées
   * en même temps, et c'est juste — l'une dit « nous sommes mardi », l'autre
   * dit « vous regardez jeudi ».
   */
  const [actif, setActif] = useState(null)
  const cellules = useRef([])

  const choisir = (i) => {
    setActif(i)
    const el = cellules.current[i]
    if (!el) return
    el.removeAttribute('data-balaye')
    void el.offsetWidth
    el.dataset.balaye = 'oui'
  }

  return (
    <div className="mb-14 sm:mb-16">
      <p className="revele-bloc flex items-center justify-center gap-2.5 font-mono text-[0.66rem] uppercase tracking-[0.12em] text-[#C9A66B]" style={{ '--rang': 0 }}>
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
          const choisi = actif === i
          return (
            <li key={ligne.jour} className="contents">
              <button
                type="button"
                /* `--rang` part à 1 : l'intitulé « Horaires » occupe le
                   zéro. Le pas est de 60 ms et non des 90 ms ordinaires — six
                   cellules auraient mis une demi-seconde à se remplir, et le
                   bandeau se serait lu comme une liste qui charge plutôt que
                   comme une rangée qui se pose.

                   L'arrivée et le survol sont portés par la MÊME cellule, donc
                   par la même propriété `transform` : ils passent par deux
                   variables distinctes que `.cellule-horaire` additionne, sans
                   quoi le dernier déclaré effacerait l'autre. */
                style={{ '--rang': i + 1 }}
                ref={(el) => {
                  cellules.current[i] = el
                }}
                onClick={() => choisir(i)}
                aria-pressed={choisi}
                aria-current={cest || undefined}
                className={[
                  'balayage cellule-horaire relative flex flex-col items-center gap-1.5 overflow-hidden px-3 py-4 text-center',
                  i < agency.hours.length - 1 ? 'border-r border-[#F9F2E9]/10' : '',
                  'transition-colors duration-500 ease-plan',
                  'hover:bg-[#F9F2E9]/[0.05] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A66B]',
                  cest || choisi ? 'bg-[#C9A66B]/12' : '',
                ].join(' ')}
              >
              {/* LE BALAYAGE DU SURVOL A SON PROPRE CALQUE.

                  Celui du clic vit sur le `::after` de `.balayage`, et son
                  attribut `data-balaye` reste posé une fois le clic passé.
                  Faire jouer le survol sur le même pseudo-élément aurait
                  obligé à départager les deux par la spécificité, et le
                  perdant aurait été le clic — c'est-à-dire le geste
                  volontaire. Deux calques, aucun arbitrage. */}
              <span aria-hidden="true" className="survol-horaire" />

              {/* Le liseré d'or du jour courant est posé en superposition :
                  une bordure réelle aurait décalé la cellule d'un pixel et
                  fait sauter toute la rangée. */}
              {cest || choisi ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2px] shadow-[inset_0_0_0_1px_rgba(201,166,107,0.5)]"
                />
              ) : null}

              <span
                className={`jour-horaire flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] ${
                  cest || choisi ? 'text-[#C9A66B]' : 'text-[#F9F2E9]/45'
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
                  cest || choisi ? 'text-[#F9F2E9]' : 'text-[#F9F2E9]/70'
                }`}
              >
                {ligne.horaire.split('/').map((moitie) => (
                  <span key={moitie} className="text-[0.95rem]">
                    {moitie.trim()}
                  </span>
                ))}
              </span>
              </button>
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
  // DEUX MAISONS, VUES DU MÊME ŒIL. À gauche la villa contemporaine et sa
  // piscine, à droite la demeure en pierre : deux vues en plongée, deux
  // lumières basses, deux portraits de 1000 × 1339. Le cadre est symétrique
  // de forme ET de regard.
  //
  // À gauche se trouvait la chapelle sur son rocher. Elle est juste, mais
  // elle ne parle pas du métier : c'est un paysage, pas un bien, et posée
  // face à une demeure photographiée du ciel elle faisait deux images
  // étrangères l'une à l'autre. Elle reste en bibliothèque — les panneaux de
  // la barre s'en servent.
  const gauche = photosAgence.villaPiscine
  const droite = photosAgence.demeure

  /**
   * CE MOMENT A SA PROPRE ARRIVÉE.
   *
   * La section entière se révèle déjà quand on l'atteint — mais « Parlons de
   * votre projet » vit tout en bas d'une carte de 1 800 px. Quand son tour
   * vient, l'animation de la section est terminée depuis longtemps : on
   * arrivait sur un bloc posé.
   *
   * Il porte donc son propre observateur. Trois gestes, dans l'ordre où on
   * les lit : les mots du titre montent de derrière leur ligne, les deux
   * vues se révèlent de part et d'autre, et le numéro s'écrit chiffre après
   * chiffre.
   */
  const reveleRef = useRevele('0px 0px -18% 0px')

  const image = (photo, classe, rang) => (
    <span
      className={`revele-bloc block overflow-hidden rounded-[6px] ${classe}`}
      style={{ '--rang': rang }}
    >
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
    <div ref={reveleRef} className="revele mt-16 border-t border-[#F9F2E9]/12 pt-14 sm:mt-20">
      <div className="grid items-center gap-8 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
        {image(gauche, 'aspect-[4/3] lg:aspect-[3/4]', 2)}

        <div className="order-first text-center sm:order-none sm:col-span-2 lg:order-none lg:col-span-1 lg:px-4">
          <h3 className="font-display text-display-sm font-normal tracking-[-0.04em] text-[#F9F2E9]">
            {enMots(t('accueil.parlonsA'))}
            <em className="font-normal italic">
              {enMots(t('accueil.parlonsB'), t('accueil.parlonsA').trim().split(' ').length)}
            </em>
          </h3>

          <p className="revele-bloc mx-auto mt-6 max-w-[26rem] text-[0.95rem] leading-relaxed text-[#F9F2E9]/65" style={{ '--rang': 3 }}>
            {t('accueil.parlonsTexte')}
          </p>

          {/* ════════════════════════════════════════════════════════════
              LE NUMÉRO DANS SON CADRE ALLUMÉ — ET QUI S'ÉCRIT.

              Le cadre fait ce que le corps de texte ne peut pas faire : il
              dit « ceci est un objet, pas une phrase ». Trois couches —
              l'aplat d'or dilué qui le détache du bleu nuit, le halo de
              `lueur-appel` qui respire en quatre secondes sans jamais
              s'éteindre, et l'intitulé « Appelez-nous » qui transforme une
              donnée en invitation.

              ─── POURQUOI LES CHIFFRES SONT DÉCOUPÉS ─────────────────

              Chacun monte à son tour, décalé de 55 ms. Le numéro se pose
              devant le visiteur au lieu d'être déjà là — c'est la seule
              chose de ce bloc qu'on veut qu'il retienne, et un élément qui
              se construit sous les yeux se retient mieux qu'un élément
              qu'on découvre entier.

              ─── ET POURQUOI ÇA NE CASSE PAS LA LECTURE À VOIX HAUTE ──

              Quatorze `<span>` à la suite, un lecteur d'écran peut les
              annoncer un par un. L'étiquette accessible du lien porte donc
              le numéro ENTIER, et le découpage visuel est masqué. On
              entend « Appelez-nous : 03 72 29 43 76 », d'une traite.
              ════════════════════════════════════════════════════════════ */}
          <a
            href={agency.phoneHref}
            aria-label={`${t('accueil.appelezNous')} : ${agency.phone}`}
            className="revele-bloc lueur-appel group/t mt-8 inline-flex flex-col items-center gap-1.5 rounded-[10px] border border-[#C9A66B]/35 bg-[#C9A66B]/[0.07] px-8 py-5 transition-colors duration-500 ease-plan hover:bg-[#C9A66B]/[0.14]"
            style={{ '--rang': 4 }}
          >
            <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[#C9A66B]">
              <Phone className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
              {t('accueil.appelezNous')}
            </span>
            <span
              aria-hidden="true"
              className="font-display text-[length:clamp(1.8rem,3.3vw,2.7rem)] font-normal leading-none tracking-[-0.04em] text-[#F9F2E9] transition-colors duration-300 group-hover/t:text-[#C9A66B]"
            >
              {[...agency.phone].map((signe, i) => (
                <span
                  key={`${signe}-${i}`}
                  className="revele-chiffre"
                  // Le décalage part après les blocs qui précèdent : sans ce
                  // retard, le numéro s'écrirait pendant que le titre monte
                  // encore, et on ne saurait plus où regarder.
                  style={{ '--rang': 8 + i }}
                >
                  {signe === ' ' ? '\u00a0' : signe}
                </span>
              ))}
            </span>
          </a>
        </div>

        {image(droite, 'aspect-[4/3] lg:aspect-[3/4]', 2)}
      </div>
    </div>
  )
}

