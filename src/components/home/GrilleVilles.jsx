import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import { allProperties, isDiffuse } from '../../lib/properties'
import { photoPourCommune } from '../../data/photos'
import { OrbesDorees } from '../ui/OrbesDorees'
import { useLangue } from '../../lib/langue'

/**
 * LA GRILLE DES COMMUNES — « Trouvez votre bien, commune par commune ».
 *
 * CE QU'ELLE MONTRE EST COMPTÉ, PAS DÉCLARÉ. Chaque vignette porte le nombre
 * de biens réellement diffusés dans cette commune, à la vente et à la
 * location, relevé sur le même jeu de données que les pages Acheter et Louer.
 * Aucune commune n'y figure sans bien : une vitrine qui annonce une ville où
 * l'agence n'a rien à montrer envoie le visiteur sur une page vide.
 *
 * LA PHOTOGRAPHIE EST UN PAYSAGE, ET ELLE NE MONTRE PAS LA COMMUNE. C'est
 * une décision du client, et elle en renverse une précédente : le fonds de
 * photos des communes ne contenait plus que des clochers et des façades,
 * parce que c'est tout ce que Wikimedia Commons offre de ces villages. La
 * beauté passe donc avant le lieu. Le pourquoi, et ce que les légendes
 * s'interdisent de dire, sont écrits en tête de `src/data/photos.js`.
 *
 * La voie « photo d'un bien » a disparu avec elle. Le premier visuel d'une
 * annonce est un salon ou une cuisine : il répond à « voilà ce qu'on y
 * vend », quand la question posée par cette section est « où ? ».
 *
 * CHAQUE VIGNETTE MÈNE À LA RECHERCHE EXISTANTE, filtrée sur la commune :
 * c'est le même écran, les mêmes filtres et la même liste que partout
 * ailleurs — rien n'a été dupliqué pour cette section.
 */
export function GrilleVilles() {
  const { t } = useLangue()
  const villes = useMemo(() => {
    const parVille = new Map()

    allProperties.filter(isDiffuse).forEach((bien) => {
      const nom = bien.ville
      if (!nom) return
      const entree = parVille.get(nom) ?? { nom, vente: 0, location: 0 }
      if (bien.typeTransaction === 'location') entree.location += 1
      else entree.vente += 1
      parVille.set(nom, entree)
    })

    /*
     * L'ATTRIBUTION EST UN PARTAGE, PAS UN CHOIX COMMUNE PAR COMMUNE.
     *
     * `photoPourCommune` reçoit la liste COMPLÈTE : c'est ce qui lui permet
     * de garantir qu'aucune photo n'apparaît deux fois dans la même grille.
     * Appelée nom par nom, elle n'aurait aucun moyen de le savoir.
     *
     * Le fonds est plus grand que la grille, donc il y a toujours une photo.
     * Le repli existe quand même — une commune de plus que de paysages, et
     * une vignette se retrouverait sans image plutôt qu'avec `undefined`
     * dans son attribut `src`.
     */
    const noms = [...parVille.keys()]
    const avecPhoto = [...parVille.values()].map((v) => {
      const paysage = photoPourCommune(v.nom, noms)
      return {
        ...v,
        photo: paysage?.src ?? null,
        alt: paysage?.alt ?? '',
        position: paysage?.position,
      }
    })

    // Les communes les mieux pourvues d'abord : c'est là qu'il y a le plus à
    // voir, et la première vignette est celle qu'on regarde.
    return avecPhoto.sort(
      (a, b) => b.vente + b.location - (a.vente + a.location) || a.nom.localeCompare(b.nom, 'fr'),
    )
  }, [])

  const rubanRef = useRef(null)
  const reduire = useReducedMotion()
  const [enPause, setEnPause] = useState(false)
  const [survol, setSurvol] = useState(false)

  /**
   * LES VILLES DÉFILENT, ELLES AUSSI — et plus lentement que les biens.
   *
   * 16 px/s contre 22 : ces vignettes sont plus étroites, et à vitesse égale
   * elles paraîtraient filer. Le reste est le moteur des rubans de biens, pour
   * la même raison — la position est tenue en nombre flottant, parce que
   * `scrollLeft` relu est arrondi et mangerait l'incrément de chaque image.
   */
  useEffect(() => {
    if (reduire || enPause || survol) return undefined
    const el = rubanRef.current
    if (!el) return undefined

    let image
    let precedent = performance.now()
    let position = el.scrollLeft
    let dernierEcrit = position

    const avancer = (maintenant) => {
      const delta = Math.min(maintenant - precedent, 100) / 1000
      precedent = maintenant
      if (Math.abs(el.scrollLeft - dernierEcrit) > 2) position = el.scrollLeft
      const moitie = el.scrollWidth / 2
      position += 16 * delta
      if (moitie > 0 && position >= moitie) position -= moitie
      el.scrollLeft = position
      dernierEcrit = el.scrollLeft
      image = requestAnimationFrame(avancer)
    }

    image = requestAnimationFrame(avancer)
    return () => cancelAnimationFrame(image)
  }, [reduire, enPause, survol])

  const glisser = (sens) => {
    const el = rubanRef.current
    if (!el) return
    const carte = el.firstElementChild
    const pas = carte ? carte.getBoundingClientRect().width + 20 : el.clientWidth * 0.6
    el.scrollBy({ left: sens * pas, behavior: 'smooth' })
  }

  if (!villes.length) return null

  return (
    /*
      LA SECTION DES COMMUNES, SUR L'APLAT DE LA RÉFÉRENCE.
      La référence pose son bloc « ville par ville » sur un aplat encastré.
      Ici c'est le bleu nuit teinté d'or de `.fond-nuit`, le même que les
      blocs réseaux, avis et équipe : quatre surfaces sombres de la même
      famille, qui découpent la page en chapitres sans y introduire quatre
      couleurs différentes.

      L'APLAT EST ÉCRIT EN VALEUR FIXE, et non en jeton de thème : c'est une
      couleur de marque, elle vaut la même de jour comme de nuit, et l'encre
      ivoire posée dessus suit la même règle.

      Composition : titre centré sur deux lignes dont la seconde en italique,
      chapeau centré, puis un ruban de vignettes PORTRAIT où le nom de la
      commune est AU-DESSUS de la photographie — pas posé dessus. Un nom écrit
      sur une image demande un voile pour rester lisible ; écrit au-dessus, il
      se lit toujours, et la photographie reste entière.
    */
    /*
      UN CARRÉ DANS UN CARRÉ — et c'est tout l'effet.

      La référence ne pose pas son bleu pétrole d'un bord à l'autre de
      l'écran : elle l'encastre. Le pavé coloré fait 1 376 px de large pour
      une fenêtre de 1 440 — il reste 32 px d'ivoire de chaque côté, et le
      pavé porte un rayon. On voit la page continuer derrière, et le bloc se
      lit comme une carte posée dessus plutôt que comme une bande qui coupe
      la page en deux.

      Mon premier essai l'avait étendu au bord : le résultat était une bande,
      pas une carte, et l'effet de profondeur disparaissait entièrement. La
      section extérieure reste donc au fond de la page, et c'est l'élément
      intérieur qui porte la couleur, le rayon et le rembourrage.

      LA CARTE REMONTE VERS LE RUBAN QUI LA PRÉCÈDE.

      La respiration du haut est deux fois plus courte que celle du bas, et
      c'est volontairement dissymétrique : au-dessus il y a les biens à louer,
      dont cette carte est la suite — « et si vous cherchiez par commune ? ».
      En dessous commence un autre chapitre, qui a droit à sa distance. Un
      rembourrage égal des deux côtés aurait dit que la carte appartient
      autant à l'un qu'à l'autre.
    */
    <section className="encart-page bg-ink pb-10 pt-4 sm:pb-14 sm:pt-5">
      {/* L'étiquette est sur la CARTE et non sur la section : les 32 px de
          marge laissent voir le fond de page de part et d'autre, et c'est lui
          qui décide quand la barre passe au-dessus d'une marge. */}
      <div
        data-entete="sombre"
        className="fond-nuit relative isolate mx-auto w-full max-w-large overflow-hidden rounded-[10px] py-16 text-[#F9F2E9] sm:py-20"
      >
        <OrbesDorees />
        <div className="px-5 sm:px-8">
        <header className="mx-auto max-w-[46rem] text-center">
          <h2 className="font-display text-display-md font-normal leading-[1.15] tracking-[-0.05em]">
            <span className="block">{t('accueil.communesTitre')}</span>
            <span className="block italic">{t('accueil.communesTitreEm')}</span>
          </h2>
          <p className="mx-auto mt-7 max-w-[30rem] text-[0.95rem] leading-relaxed text-[#F9F2E9]/75">
            {t('accueil.communesChapeau')}
          </p>
        </header>

        {/* Le ruban de vignettes. Il déborde des deux côtés ici — la section
            est centrée, et la couper d'un seul côté la déséquilibrerait. */}
        <ul
          ref={rubanRef}
          onMouseEnter={() => setSurvol(true)}
          onMouseLeave={() => setSurvol(false)}
          onFocusCapture={() => setSurvol(true)}
          onBlurCapture={() => setSurvol(false)}
          className="ruban snap-none scroll-auto mt-14 -mx-5 px-5 sm:-mx-8 sm:px-8 sm:mt-20"
        >
          {(reduire ? villes : [...villes, ...villes]).map((ville, i) => {
            // Le second exemplaire ne sert qu'à refermer la boucle sans
            // couture : il sort de l'arbre d'accessibilité et du clavier.
            const double = i >= villes.length
            return (
              <li
                key={double ? `double-${ville.nom}` : ville.nom}
                aria-hidden={double || undefined}
                className={`w-[46%] shrink-0 sm:w-[30%] lg:w-[16.8%] ${double ? '[&_a]:pointer-events-none' : ''}`}
              >
                <Link
                  to={`/acheter?ville=${encodeURIComponent(ville.nom)}`}
                  tabIndex={double ? -1 : undefined}
                  className="group block"
                >
                  <span className="block text-[0.95rem] text-[#F9F2E9]">{ville.nom}</span>

                  <span className="mt-3 block overflow-hidden rounded-[4px]">
                    {ville.photo ? (
                      <img
                        src={ville.photo}
                        alt={ville.alt}
                        loading="lazy"
                        decoding="async"
                        style={ville.position ? { objectPosition: ville.position } : undefined}
                        className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-plan group-hover:scale-[1.04]"
                      />
                    ) : (
                      <span className="block aspect-[4/5] w-full bg-[#F9F2E9]/10" />
                    )}
                  </span>

                  {/* Les deux comptes, séparés d'un point médian — leur forme. */}
                  <span className="mt-3 block font-mono text-[0.7rem] text-[#F9F2E9]/70">
                    {[
                      ville.vente ? `${ville.vente} ${t('accueil.aVendre')}` : null,
                      ville.location ? `${ville.location} ${t('accueil.aLouer')}` : null,
                    ]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Les commandes, centrées sous le ruban — leur disposition. */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {[
            { sens: -1, Icone: ArrowLeft, cle: 'carrousel.precedents' },
            { sens: 1, Icone: ArrowRight, cle: 'carrousel.suivants' },
          ].map(({ sens, Icone, cle }) => (
            <button
              key={cle}
              type="button"
              onClick={() => glisser(sens)}
              aria-label={t(cle)}
              className="inline-flex h-[45px] w-[52px] items-center justify-center rounded-[8px] border border-[#F9F2E9]/30 text-[#F9F2E9]/80 transition-colors duration-300 ease-plan hover:border-[#F9F2E9] hover:text-[#F9F2E9]"
            >
              <Icone className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>
          ))}
          {!reduire ? (
            <button
              type="button"
              onClick={() => setEnPause((v) => !v)}
              aria-pressed={enPause}
              aria-label={enPause ? t('carrousel.reprendre') : t('carrousel.pause')}
              className="inline-flex h-[45px] w-[52px] items-center justify-center rounded-[8px] border border-[#F9F2E9]/30 text-[#F9F2E9]/80 transition-colors duration-300 ease-plan hover:border-[#F9F2E9] hover:text-[#F9F2E9]"
            >
              {enPause ? (
                <Play className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          ) : null}
        </div>

        </div>
      </div>
    </section>
  )
}
