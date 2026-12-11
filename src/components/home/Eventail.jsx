import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'

/**
 * L'ÉVENTAIL — le geste, isolé de son bloc.
 *
 * ─── POURQUOI IL VIT SÉPARÉMENT ─────────────────────────────────────────
 *
 * Il était enfermé dans `BlocEventail`, avec l'aplat, le titre et le pied.
 * Deux usages en ont désormais besoin à des tailles différentes : les
 * publications, en grand, et les avis, en petit, dans la même section. Les
 * réécrire aurait garanti qu'ils divergent à la première retouche — on
 * ajuste l'inclinaison d'un côté, on oublie l'autre.
 *
 * La mécanique vit donc ici, une seule fois. Seules les dimensions changent.
 *
 * ─── CE QUE FAIT L'ÉVENTAIL ─────────────────────────────────────────────
 *
 * Les cartes ne sont pas alignées : elles se chevauchent en arc, la carte
 * active droite et devant, ses voisines inclinées et reculées. Une rangée dit
 * « voici une liste » ; un éventail dit « voici une pile qu'on feuillette ».
 *
 * Tout est en `transform`, donc composé par le processeur graphique : aucun
 * recalcul de mise en page pendant l'animation.
 *
 * `prefers-reduced-motion` le ramène à une rangée droite — un éventail qui se
 * réorganise à chaque clic est exactement le mouvement que ce réglage demande
 * d'éviter.
 */

/**
 * Hauteur du cadre selon le rapport et la largeur des cartes.
 *
 * Elle NE PEUT PAS être déduite en CSS : les cartes sont en `absolute`, donc
 * hors flux, et ne portent plus leur conteneur. Sans cette table, un cadre
 * réglé pour des cartes verticales garderait sa hauteur rempli de carrés.
 */
const HAUTEURS = {
  'aspect-[9/16]': { grand: 'h-[340px] sm:h-[460px]', petit: 'h-[250px] sm:h-[320px]' },
  'aspect-[3/4]': { grand: 'h-[290px] sm:h-[370px]', petit: 'h-[215px] sm:h-[265px]' },
  'aspect-square': { grand: 'h-[230px] sm:h-[290px]', petit: 'h-[175px] sm:h-[210px]' },
  'aspect-[4/3]': { grand: 'h-[200px] sm:h-[250px]', petit: 'h-[155px] sm:h-[185px]' },
}

const LARGEURS = {
  grand: 'w-[200px] sm:w-[260px]',
  petit: 'w-[150px] sm:w-[190px]',
}

/** Écart horizontal entre deux cartes, en pourcentage de leur largeur. */
const ECART = { grand: 58, petit: 62 }

/**
 * LA PASTILLE DE LECTURE, pour une publication qui est une vidéo.
 *
 * L'aperçu d'un reel est une image fixe : rien ne distingue une vidéo d'une
 * photographie dans l'éventail. La pastille le dit, et c'est la convention
 * que tout le monde connaît — on n'a pas à l'expliquer.
 *
 * Elle est `aria-hidden` : le texte alternatif de l'image porte déjà la date
 * et la nature de la publication, et une icône annoncée en plus ferait dire
 * « lecture » à un lecteur d'écran sans rien lui apprendre.
 */
function Pastille() {
  return (
    <span
      aria-hidden="true"
      className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/45"
    >
      <Play className="h-3.5 w-3.5 text-white" strokeWidth={1.6} fill="currentColor" />
    </span>
  )
}

export function Eventail({
  cartes,
  ratio = 'aspect-[9/16]',
  taille = 'grand',
  etiquettePrecedent,
  etiquetteSuivant,
}) {
  const reduire = useReducedMotion()
  const [actif, setActif] = useState(0)
  const total = cartes.length
  if (!total) return null

  const aller = (sens) => setActif((i) => (i + sens + total) % total)
  const hauteur = (HAUTEURS[ratio] || HAUTEURS['aspect-[9/16]'])[taille]
  const petit = taille === 'petit'

  return (
    <>
      <div className={`relative ${hauteur}`}>
        {cartes.map((carte, i) => {
          // Distance signée à la carte active, repliée sur le plus court
          // chemin : avec cinq cartes, la 4ᵉ est à −1 de la 0ᵉ, pas à +4.
          let ecart = i - actif
          if (ecart > total / 2) ecart -= total
          if (ecart < -total / 2) ecart += total

          const loin = Math.abs(ecart) > 2
          // `translate(-50%, -50%)` vient EN PREMIER : il recentre la carte
          // sur le point d'ancrage, et les transformations de l'éventail
          // s'appliquent ensuite à partir de ce centre. Posé après, il
          // décalerait d'une demi-carte déjà tournée et mise à l'échelle.
          const centre = 'translate(-50%, -50%)'
          const style = reduire
            ? { transform: `${centre} translateX(${ecart * 105}%)`, opacity: loin ? 0 : 1 }
            : {
                transform: [
                  centre,
                  `translateX(${ecart * ECART[taille]}%)`,
                  `translateY(${Math.abs(ecart) * (petit ? 18 : 26)}px)`,
                  `rotate(${ecart * 7}deg)`,
                  `scale(${1 - Math.abs(ecart) * 0.07})`,
                ].join(' '),
                opacity: loin ? 0 : 1,
                zIndex: 10 - Math.abs(ecart),
              }

          // Pas de `h-full` : c'est le RAPPORT qui donne la hauteur à partir
          // de la largeur. Avec `h-full`, la hauteur serait fixée d'autorité
          // et `aspect-square` n'aurait plus aucun effet.
          const classeCarte = `absolute left-1/2 top-1/2 rounded-[6px] transition-[transform,opacity] duration-500 ease-plan ${LARGEURS[taille]} ${ratio} ${
            i === actif ? 'carte-allumee' : ''
          }`

          /* L'ARRIVÉE SE JOUE SUR L'INTÉRIEUR, PAS SUR LA CARTE.

             La carte porte la transformation de l'éventail — recentrage,
             décalage, inclinaison, échelle — en style en ligne. Lui ajouter
             une animation d'entrée l'écraserait, et les cartes se poseraient
             à plat les unes sur les autres. L'enveloppe intérieure, elle, est
             dans le flux et libre de tout : elle monte, se redresse et se
             révèle pendant que la carte, elle, est déjà en place.

             La règle ne mord que dans un conteneur `.revele` : l'éventail sert
             aussi aux publications et aux avis, qui n'en ont pas, et une
             opacité nulle par défaut les aurait effacés. */
          const dedans = (
            <span
              style={{ '--rang': i }}
              className={`arrivee-carte relative flex h-full w-full flex-col overflow-hidden rounded-[6px] ${
                carte.photo
                  ? 'bg-[#F9F2E9]/[0.04]'
                  : 'items-center justify-center gap-2.5 border border-dashed border-[#F9F2E9]/30 bg-[#F9F2E9]/[0.04] px-4 text-center'
              }`}
            >
              {carte.photo ? (
                <>
                  <img
                    src={carte.photo}
                    alt={carte.alt || ''}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  {carte.etiquette ? (
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-left">
                      <span className="block text-[0.95rem] text-white">{carte.etiquette}</span>
                      {carte.sousEtiquette ? (
                        <span className="mt-0.5 block font-mono text-[0.66rem] uppercase tracking-[0.08em] text-white/65">
                          {carte.sousEtiquette}
                        </span>
                      ) : null}
                    </span>
                  ) : null}
                  {carte.badge === 'video' ? <Pastille /> : null}
                </>
              ) : (
                carte.contenu
              )}
            </span>
          )

          /* Une carte qui n'est pas au premier plan se ramène d'abord
             devant : cliquer sur un bord incliné pour partir ailleurs serait
             une visée involontaire. La règle vaut pour les deux formes de
             lien, elle est donc écrite une fois. */
          const auClic = (e) => {
            if (i !== actif) {
              e.preventDefault()
              setActif(i)
            }
          }

          /* UNE CARTE `externe` SORT DU SITE, et ne peut donc pas être un
             `<Link>` : le routeur intercepterait l'adresse et chercherait une
             page `/p/DgnHJNsjZvi` qui n'existe pas ici. C'est une ancre, dans
             un nouvel onglet, avec `noopener` — la page ouverte ne doit pas
             pouvoir toucher à celle-ci par `window.opener`. */
          if (carte.href && carte.externe) {
            return (
              <a
                key={carte.cle ?? i}
                href={carte.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={auClic}
                aria-current={i === actif}
                className={`${classeCarte} block`}
                style={style}
              >
                {dedans}
              </a>
            )
          }

          return carte.href ? (
            <Link
              key={carte.cle ?? i}
              to={carte.href}
              onClick={auClic}
              aria-current={i === actif}
              className={`${classeCarte} block`}
              style={style}
            >
              {dedans}
            </Link>
          ) : (
            <button
              key={carte.cle ?? i}
              type="button"
              onClick={() => setActif(i)}
              aria-current={i === actif}
              className={classeCarte}
              style={style}
            >
              {dedans}
            </button>
          )
        })}
      </div>

      {total > 1 ? (
        <div className={`flex items-center justify-center gap-2 ${petit ? 'mt-6' : 'mt-8'}`}>
          {[
            { sens: -1, Icone: ArrowLeft, libelle: etiquettePrecedent },
            { sens: 1, Icone: ArrowRight, libelle: etiquetteSuivant },
          ].map(({ sens, Icone, libelle }) => (
            <button
              key={sens}
              type="button"
              onClick={() => aller(sens)}
              aria-label={libelle}
              className={`inline-flex items-center justify-center rounded-[8px] border border-[#F9F2E9]/25 text-[#F9F2E9]/80 transition-colors duration-300 ease-plan hover:border-[#F9F2E9] hover:text-[#F9F2E9] ${
                petit ? 'h-[36px] w-[42px]' : 'h-[45px] w-[52px]'
              }`}
            >
              <Icone className={petit ? 'h-3.5 w-3.5' : 'h-4 w-4'} strokeWidth={1.5} aria-hidden="true" />
            </button>
          ))}
        </div>
      ) : null}
    </>
  )
}
