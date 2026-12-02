import { useState } from 'react'
import { ArrowLeft, ArrowRight, Instagram, Linkedin } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { agency } from '../../data/agency'
import { useLangue } from '../../lib/langue'

/**
 * EN DIRECT DE NOS RÉSEAUX — le bloc brun, et son éventail de publications.
 *
 * ════════════════════════════════════════════════════════════════════════
 *  EMPLACEMENTS À REMPLIR : les cartes 9:16 attendent les publications
 *  Instagram de l'agence. Aucune image n'a été posée à leur place.
 * ════════════════════════════════════════════════════════════════════════
 *
 * LA COMPOSITION EST CELLE DE LA RÉFÉRENCE : aplat brun profond, relevé à
 * `rgb(50, 6, 3)` — #320603 —, titre centré sur deux lignes en serif, un court
 * texte en bas à gauche, les réseaux en bas à droite, et au milieu les
 * publications DISPOSÉES EN ÉVENTAIL plutôt qu'alignées.
 *
 * POURQUOI L'ÉVENTAIL, ET COMMENT IL EST FAIT
 *
 * Un ruban de cartes alignées dit « voici une liste ». Un éventail dit « voici
 * une pile qu'on feuillette » — et c'est ce que sont des publications de
 * réseau social. Chaque carte est tournée et décalée en fonction de sa
 * distance à celle du centre : la carte active est droite et devant, ses
 * voisines s'inclinent et reculent de part et d'autre. Tout est en
 * `transform`, donc composé par le processeur graphique, sans un seul recalcul
 * de mise en page à l'animation.
 *
 * `prefers-reduced-motion` ramène l'éventail à une rangée droite : un éventail
 * qui se réorganise à chaque clic est exactement le mouvement que ce réglage
 * demande d'éviter.
 *
 * POURQUOI DES CADRES VIDES PLUTÔT QUE DES IMAGES DE REMPLACEMENT
 *
 * Une photo d'agence de stock dans un cadre Instagram donne à croire que
 * l'agence publie ce contenu-là. Les cadres restent donc vides et étiquetés :
 * on voit exactement ce qui manque, et où ça ira.
 *
 * COMMENT LES REMPLIR : remplacer le tableau `PUBLICATIONS` par la liste des
 * publications, chacune avec sa vignette (`vignette`), son lien (`lien`) et,
 * si vous en avez une, sa vidéo. Le format attendu est le 9:16 d'Instagram.
 */
const PUBLICATIONS = []

/** Nombre de cadres montrés tant qu'aucune publication n'est renseignée. */
const CADRES_VIDES = 5

const ICONES = { Instagram, LinkedIn: Linkedin }

export function BandeReseaux() {
  const { t } = useLangue()
  const reduire = useReducedMotion()
  const [actif, setActif] = useState(0)

  const vide = PUBLICATIONS.length === 0
  const cartes = vide ? Array.from({ length: CADRES_VIDES }, (_, i) => ({ id: i })) : PUBLICATIONS
  const total = cartes.length

  const aller = (sens) => setActif((i) => (i + sens + total) % total)

  return (
    <section data-entete="sombre" className="overflow-hidden bg-[#320603] py-20 text-[#F9F2E9] sm:py-28">
      <div className="container-large">
        <h2 className="mx-auto max-w-[20ch] text-center font-display text-display-md font-normal leading-[1.1] tracking-[-0.05em]">
          <span className="block">{t('accueil.reseauxTitreA')}</span>
          <span className="block">{t('accueil.reseauxTitreB')}</span>
        </h2>

        {/* L'ÉVENTAIL.
            La hauteur est fixée : les cartes sont en `absolute` et ne
            portent donc plus le conteneur. */}
        <div className="relative mt-14 h-[360px] sm:mt-16 sm:h-[460px]">
          {cartes.map((carte, i) => {
            // Distance signée à la carte active, repliée sur le plus court
            // chemin : avec cinq cartes, la 4ᵉ est à −1 de la 0ᵉ, pas à +4.
            let ecart = i - actif
            if (ecart > total / 2) ecart -= total
            if (ecart < -total / 2) ecart += total

            const loin = Math.abs(ecart) > 2
            const style = reduire
              ? { transform: `translateX(${ecart * 105}%)`, opacity: loin ? 0 : 1 }
              : {
                  transform: [
                    `translateX(${ecart * 58}%)`,
                    `translateY(${Math.abs(ecart) * 26}px)`,
                    `rotate(${ecart * 7}deg)`,
                    `scale(${1 - Math.abs(ecart) * 0.07})`,
                  ].join(' '),
                  opacity: loin ? 0 : 1,
                  zIndex: 10 - Math.abs(ecart),
                }

            return (
              <button
                key={carte.id ?? i}
                type="button"
                onClick={() => setActif(i)}
                aria-current={i === actif}
                aria-label={`${t('accueil.publication')} ${i + 1} / ${total}`}
                className="absolute left-1/2 top-0 -ml-[105px] h-full w-[210px] transition-[transform,opacity] duration-500 ease-plan sm:-ml-[135px] sm:w-[270px]"
                style={style}
              >
                <span className="flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-[6px] border border-dashed border-[#F9F2E9]/30 bg-[#F9F2E9]/[0.04] px-5 text-center">
                  <Instagram className="h-6 w-6 text-[#F9F2E9]/45" strokeWidth={1.4} aria-hidden="true" />
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#F9F2E9]/55">
                    À remplir
                  </span>
                  <span className="text-[0.78rem] leading-snug text-[#F9F2E9]/40">
                    {t('accueil.cadreVide')}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        {/* Les deux flèches, centrées sous l'éventail. */}
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => aller(-1)}
            aria-label={t('carrousel.precedentes')}
            className="inline-flex h-[45px] w-[52px] items-center justify-center rounded-[8px] border border-[#F9F2E9]/25 text-[#F9F2E9]/80 transition-colors duration-300 ease-plan hover:border-[#F9F2E9] hover:text-[#F9F2E9]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => aller(1)}
            aria-label={t('carrousel.suivantes')}
            className="inline-flex h-[45px] w-[52px] items-center justify-center rounded-[8px] border border-[#F9F2E9]/25 text-[#F9F2E9]/80 transition-colors duration-300 ease-plan hover:border-[#F9F2E9] hover:text-[#F9F2E9]"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Le texte à gauche, les réseaux à droite — leur disposition. */}
        <div className="mt-14 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-[22rem] text-[0.92rem] leading-relaxed text-[#F9F2E9]/70">
            {t('accueil.reseauxTexte')}
          </p>

          <div className="sm:text-right">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#F9F2E9]/55">
              {t('accueil.resterInforme')}
              {t('accueil.resterInformeEm')}
            </p>
            <ul className="mt-4 flex items-center gap-3 sm:justify-end">
              {agency.social.map((reseau) => {
                const Icone = ICONES[reseau.label]
                return (
                  <li key={reseau.label}>
                    <a
                      href={reseau.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={reseau.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F9F2E9]/25 text-[#F9F2E9]/80 transition-colors duration-300 ease-plan hover:border-[#F9F2E9] hover:text-[#F9F2E9]"
                    >
                      {Icone ? (
                        <Icone className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.5} aria-hidden="true" />
                      ) : (
                        reseau.label
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
