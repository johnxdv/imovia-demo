import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'

/**
 * LE BLOC EN ÉVENTAIL — la direction artistique partagée.
 *
 * ─── POURQUOI CE COMPOSANT EXISTE ───────────────────────────────────────
 *
 * Trois sections de l'accueil doivent être IDENTIQUES : les réseaux, les
 * avis, l'équipe. Pas « cohérentes » — identiques, au pixel. Les écrire trois
 * fois, c'est garantir qu'elles divergeront dès la première retouche : on
 * ajuste un écart dans l'une, on oublie les deux autres, et trois mois plus
 * tard elles ne se ressemblent plus qu'approximativement.
 *
 * La mise en page vit donc ici une seule fois. Les trois sections ne
 * fournissent que leur titre et leurs cartes.
 *
 * ─── L'ÉVENTAIL ─────────────────────────────────────────────────────────
 *
 * Les cartes ne sont pas alignées : elles se chevauchent en arc, la carte
 * active droite et devant, ses voisines inclinées et reculées. Une rangée dit
 * « voici une liste » ; un éventail dit « voici une pile qu'on feuillette »,
 * et c'est ce qu'on veut aussi bien pour des publications que pour des avis
 * ou des visages.
 *
 * Tout est en `transform`, donc composé par le processeur graphique : aucun
 * recalcul de mise en page pendant l'animation.
 *
 * `prefers-reduced-motion` ramène l'éventail à une rangée droite. Un éventail
 * qui se réorganise à chaque clic est exactement le mouvement que ce réglage
 * demande d'éviter.
 */

/**
 * Hauteur du cadre selon le rapport des cartes.
 *
 * Elle NE PEUT PAS être déduite en CSS : les cartes sont en `absolute`, donc
 * hors flux, et ne portent plus leur conteneur. Sans cette table, le cadre
 * garderait la hauteur d'une carte verticale même rempli de carrés, et
 * laisserait un grand vide sous l'éventail.
 */
const HAUTEURS = {
  'aspect-[9/16]': 'h-[340px] sm:h-[460px]',
  'aspect-[3/4]': 'h-[290px] sm:h-[370px]',
  'aspect-square': 'h-[230px] sm:h-[290px]',
  'aspect-[4/3]': 'h-[200px] sm:h-[250px]',
}

export function BlocEventail({
  titreHaut,
  titreBas,
  cartes,
  ratio = 'aspect-[9/16]',
  texte,
  pied,
  etiquettePrecedent,
  etiquetteSuivant,
  serre = false,
  fond = 'fond-nuit',
  apres,
  encastre = false,
  avantTitre,
}) {
  const reduire = useReducedMotion()
  const [actif, setActif] = useState(0)
  const total = cartes.length
  if (!total) return null

  const aller = (sens) => setActif((i) => (i + sens + total) % total)

  return (
    /*
      DEUX FORMES POUR UNE MÊME MATIÈRE.

      `serre` supprime la respiration du HAUT : deux blocs de même couleur
      séparés par deux fois 112 px se lisent comme deux chapitres alors qu'ils
      n'en forment qu'un.

      `encastre` en fait une CARTE posée sur le fond de page — 32 px de marge,
      un rayon — au lieu d'une bande d'un bord à l'autre. C'est la forme du
      bloc des communes, et elle sert ici la même chose : on voit la page
      continuer derrière, et ce qui suit (le pied de page) retrouve un fond
      clair au lieu d'enchaîner sur un troisième aplat sombre.
    */
    <section
      className={
        encastre
          ? 'bg-ink px-5 py-10 sm:px-8 sm:py-14'
          : `overflow-hidden text-[#F9F2E9] ${fond} pb-20 sm:pb-28 ${serre ? 'pt-6 sm:pt-8' : 'pt-20 sm:pt-28'}`
      }
    >
      <div
        data-entete="sombre"
        className={
          encastre
            ? `${fond} mx-auto w-full max-w-large overflow-hidden rounded-[10px] px-5 py-16 text-[#F9F2E9] sm:px-8 sm:py-20`
            : 'container-large'
        }
      >
        {avantTitre}

        <h2 className="mx-auto max-w-[20ch] text-center font-display text-display-md font-normal leading-[1.1] tracking-[-0.05em]">
          <span className="block">{titreHaut}</span>
          {titreBas ? <span className="block">{titreBas}</span> : null}
        </h2>

        {/* L'éventail. Hauteur fixée : les cartes sont en `absolute` et ne
            portent donc plus leur conteneur. */}
        <div className={`relative mt-10 sm:mt-12 ${HAUTEURS[ratio] || HAUTEURS['aspect-[9/16]']}`}>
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
              ? {
                  transform: `${centre} translateX(${ecart * 105}%)`,
                  opacity: loin ? 0 : 1,
                }
              : {
                  transform: [
                    centre,
                    `translateX(${ecart * 58}%)`,
                    `translateY(${Math.abs(ecart) * 26}px)`,
                    `rotate(${ecart * 7}deg)`,
                    `scale(${1 - Math.abs(ecart) * 0.07})`,
                  ].join(' '),
                  opacity: loin ? 0 : 1,
                  zIndex: 10 - Math.abs(ecart),
                }

            const dedans = (
              <span
                className={`relative flex h-full w-full flex-col overflow-hidden rounded-[6px] ${
                  carte.photo
                    ? 'bg-[#F9F2E9]/[0.04]'
                    : 'items-center justify-center gap-3 border border-dashed border-[#F9F2E9]/30 bg-[#F9F2E9]/[0.04] px-5 text-center'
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
                  </>
                ) : (
                  carte.contenu
                )}
              </span>
            )

            // Pas de `h-full` : c'est le RAPPORT qui donne la hauteur à partir
            // de la largeur. Avec `h-full`, la hauteur était fixée d'autorité
            // et `aspect-square` n'avait plus aucun effet — les cartes d'avis
            // restaient verticales.
            const classeCarte = `absolute left-1/2 top-1/2 w-[200px] rounded-[6px] transition-[transform,opacity] duration-500 ease-plan sm:w-[260px] ${ratio} ${
              i === actif ? 'carte-allumee' : ''
            }`

            return carte.href ? (
              <Link
                key={carte.cle ?? i}
                to={carte.href}
                onClick={(e) => {
                  // Une carte qui n'est pas au premier plan se ramène d'abord
                  // devant : cliquer sur un bord incliné pour partir ailleurs
                  // serait une visée involontaire.
                  if (i !== actif) {
                    e.preventDefault()
                    setActif(i)
                  }
                }}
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
          <div className="mt-8 flex items-center justify-center gap-2">
            {[
              { sens: -1, Icone: ArrowLeft, libelle: etiquettePrecedent },
              { sens: 1, Icone: ArrowRight, libelle: etiquetteSuivant },
            ].map(({ sens, Icone, libelle }) => (
              <button
                key={sens}
                type="button"
                onClick={() => aller(sens)}
                aria-label={libelle}
                className="inline-flex h-[45px] w-[52px] items-center justify-center rounded-[8px] border border-[#F9F2E9]/25 text-[#F9F2E9]/80 transition-colors duration-300 ease-plan hover:border-[#F9F2E9] hover:text-[#F9F2E9]"
              >
                <Icone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            ))}
          </div>
        ) : null}

        {texte || pied ? (
          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            {texte ? (
              <p className="max-w-[22rem] text-[0.92rem] leading-relaxed text-[#F9F2E9]/70">
                {texte}
              </p>
            ) : (
              <span />
            )}
            {pied}
          </div>
        ) : null}

        {apres}
      </div>
    </section>
  )
}
