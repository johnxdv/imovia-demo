import { useState } from 'react'
import { PhotoLocale } from '../ui/PhotoLocale'
import { localPhoto } from '../../lib/format'
import { useLangue } from '../../lib/langue'

const SARREGUEMINES = localPhoto('/photos/sarreguemines', [480, 768, 1100, 1304])

/**
 * LES QUATRE PILIERS — « Pourquoi nous choisir ».
 *
 * Ce sont les valeurs qu'IMMOVIA affiche déjà, reprises MOT POUR MOT : rien
 * n'a été réécrit pour l'occasion, et rien n'a été inventé. Seule leur mise en
 * page change — quatre lignes numérotées plutôt que quatre colonnes à
 * pictogramme.
 *
 * UN SEUL PILIER OUVERT À LA FOIS, et le premier l'est au chargement. C'est
 * ce qui donne à la colonne sa respiration : trois titres posés, un
 * paragraphe, et la photographie qui tient tout le flanc droit. Déplier les
 * quatre d'un coup produirait un mur de texte, et c'est précisément ce que
 * cette section remplace.
 *
 * Les intitulés sont des BOUTONS, pas des titres cliquables : un lecteur
 * d'écran annonce leur état, et le clavier les atteint dans l'ordre.
 */
const PILIERS = [
  {
    titre: 'Proximité',
    texte:
      'En étant entièrement disponibles pour vous, en connaissant chaque quartier, chaque rue et les réalités de notre secteur pour vous apporter des conseils pertinents.',
  },
  {
    titre: 'Confiance',
    texte:
      'En construisant une relation basée sur la transparence, la sincérité et le respect de nos engagements.',
  },
  {
    titre: 'Exigence',
    texte:
      'En valorisant chaque bien grâce à une présentation soignée, des photos professionnelles, une communication de qualité et une sélection rigoureuse des acquéreurs.',
  },
  {
    titre: 'Innovation',
    texte:
      'En associant les méthodes traditionnelles qui ont fait leurs preuves aux outils numériques les plus performants pour offrir une visibilité maximale à votre bien.',
  },
]

export function PourquoiNous() {
  const { t } = useLangue()
  const [ouvert, setOuvert] = useState(0)

  return (
    <section className="bg-ink py-16 sm:py-24">
      <div className="container-large">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Colonne des piliers */}
          <div className="lg:pr-10">
            <h2 className="font-display text-display-md font-normal leading-[1.08] text-ink">
              {t('accueil.pourquoiA')}
              <br />
              <em className="font-normal italic">{t('accueil.pourquoiB')}</em>
            </h2>

            <ul className="mt-12 space-y-7">
              {PILIERS.map((pilier, i) => {
                const actif = ouvert === i
                return (
                  <li key={pilier.titre}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOuvert(i)}
                        aria-expanded={actif}
                        className="group/pilier flex w-full items-baseline gap-3 text-left"
                      >
                        <span className="numero-pilier">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span
                          className={[
                            'font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-normal tracking-[-0.03em]',
                            'transition-colors duration-300 ease-plan',
                            actif ? 'text-ink' : 'text-ink/45 group-hover/pilier:text-ink/75',
                          ].join(' ')}
                        >
                          {pilier.titre}
                        </span>
                      </button>
                    </h3>

                    {/* Le texte se déplie en hauteur, sans saut : la grille à
                        une ligne passe de 0fr à 1fr, ce qui s'anime là où une
                        hauteur automatique ne s'anime pas. */}
                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-plan"
                      style={{ gridTemplateRows: actif ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-prose pl-9 pt-4 text-[0.95rem] leading-relaxed text-ink/70">
                          {pilier.texte}
                        </p>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* La photographie, sur tout le flanc. */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-ink/5">
            <PhotoLocale
              photo={SARREGUEMINES}
              sizes="(min-width:1024px) 48vw, 92vw"
              alt="Les bords de la Sarre à Sarreguemines, au cœur du secteur de l’agence"
              width={1304}
              height={941}
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
