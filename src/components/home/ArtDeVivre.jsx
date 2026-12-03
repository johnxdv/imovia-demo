import { useEffect, useRef, useState } from 'react'
import { useLangue } from '../../lib/langue'
import { useParallaxe } from '../../lib/useParallaxe'
import { photosSecteur } from '../../data/photos'
import logoUrl from '../../assets/logo.png'
import logoWebp from '../../assets/logo.webp'

/**
 * « LA VIE EN MOSELLE-EST » — un chapitre entier posé sur une seule image.
 *
 * ─── CE QUE LA RÉFÉRENCE FAIT ICI, ET QUE J'AVAIS MANQUÉ ────────────────
 *
 * Ma première version était une bande photographique de 86 vh avec une phrase
 * dessus. La leur n'est pas une bande : c'est une SECTION DE 1,65 ÉCRAN, et
 * tout le propos y descend par-dessus la même photographie — la phrase
 * d'abord, puis des rangées numérotées. On ne traverse pas une illustration,
 * on traverse un lieu.
 *
 * ─── LES TROIS COUCHES ──────────────────────────────────────────────────
 *
 *   la fenêtre …… découpe, ne bouge jamais ;
 *   la couche mobile …… translatée de −15 % à +15 % de la hauteur ;
 *   l'image …… posée dedans, en `cover`.
 *
 * La loi du mouvement, relevée au pixel, est dans `useParallaxe`.
 *
 * ─── LE VOILE EST UNE RAMPE, PAS UN VOILE ───────────────────────────────
 *
 * Chez eux : `linear-gradient(transparent 0 %, noir 100 %)` sur toute la
 * hauteur. Ce n'est pas un assombrissement uniforme, c'est une pente. La
 * phrase du haut repose donc sur l'image presque brute, tandis que les
 * rangées du bas reposent sur du quasi-noir — ce qui permet d'y mettre du
 * texte dense sans jamais écraser le premier plan. Un voile plat aurait
 * terni la photographie partout pour ne servir qu'en bas.
 *
 * ─── LA HAUTEUR MINIMALE N'EST PAS DÉCORATIVE ───────────────────────────
 *
 * 165 vh. En dessous d'environ 118 vh, la course de ±15 % découvrirait un
 * liseré en bas de l'image : la démonstration est dans `useParallaxe`. Ne pas
 * la baisser sans refaire le calcul.
 */

/** Ce qu'IMMOVIA met en avant — les engagements que le site porte déjà. */
const ENGAGEMENTS = ['proximite', 'confiance', 'exigence']

export function ArtDeVivre() {
  const { t } = useLangue()
  const { sectionRef, coucheRef } = useParallaxe()
  const photo = photosSecteur.vauxLeVicomte
  const [actif, setActif] = useState(0)

  /**
   * LES QUATRE ENGAGEMENTS SUIVENT LE DÉFILEMENT, PAS UNE HORLOGE.
   *
   * Première version : un minuteur de 5,2 s. Ça marchait, mais c'était un
   * diaporama posé dans la page — le texte changeait pendant qu'on le lisait,
   * et il fallait des pauses au survol, une pause définitive au clic, bref
   * tout un appareillage pour réparer un mouvement que personne n'avait
   * demandé.
   *
   * Ici c'est le visiteur qui mène, et sans rien devoir apprendre : la
   * section fait 165 vh, on la traverse, et les quatre engagements se
   * succèdent AU RYTHME DE SA MAIN. Descendre les avance, remonter les
   * ramène. Il n'y a plus rien à mettre en pause puisque rien ne bouge tout
   * seul.
   *
   * ─── LA PLAGE UTILE EST CELLE OÙ LA ZONE SE LIT ───────────────────────
   *
   * Première version : la progression allait de « la zone entre par le bas »
   * à « la zone sort par le haut ». Mesuré, ça ne marchait pas — la zone ne
   * fait que 162 px et vit tout en bas d'une section de 1 485 : les deux
   * premiers engagements défilaient pendant qu'elle était encore sous la
   * ligne de flottaison, et on arrivait dessus en trouvant déjà « Exigence ».
   *
   * La plage retenue est donc celle où la zone est VRAIMENT LISIBLE : elle
   * commence quand son haut passe sous 95 % de la hauteur d'écran, elle finit
   * quand il atteint 5 %. Les quatre engagements se répartissent sur ces
   * quatre-vingt-dix pour cent d'écran, soit environ un écran de défilement —
   * assez pour que chacun ait son tour, assez court pour que la page se
   * parcoure vite.
   */
  const zoneRef = useRef(null)

  useEffect(() => {
    const zone = zoneRef.current
    if (!zone) return undefined

    let enAttente = false
    const relire = () => {
      enAttente = false
      const rect = zone.getBoundingClientRect()
      const fenetre = window.innerHeight
      const debut = fenetre * 0.95
      const fin = fenetre * 0.05
      const p = Math.min(0.9999, Math.max(0, (debut - rect.top) / (debut - fin)))
      setActif(Math.floor(p * ENGAGEMENTS.length))
    }

    const surDefilement = () => {
      if (enAttente) return
      enAttente = true
      requestAnimationFrame(relire)
    }

    relire()
    window.addEventListener('scroll', surDefilement, { passive: true })
    window.addEventListener('resize', relire)
    return () => {
      window.removeEventListener('scroll', surDefilement)
      window.removeEventListener('resize', relire)
    }
  }, [])

  return (
    /*
      LE CHAPITRE EST DEVENU UNE CARTE, LUI AUSSI.

      Il courait d'un bord à l'autre de l'écran. C'était la seule grande
      surface de la page à le faire — les communes, l'équipe et le pied de
      page sont tous des cartes encastrées —, et une photographie pleine
      largeur au milieu d'une pile de cartes ne se lit pas comme un chapitre :
      elle se lit comme une fuite.

      Le même `encart-page` que les autres, le même rayon, la même largeur. On
      voit l'ivoire de la page passer de chaque côté, la photographie perd
      160 px de large, et la pile tient enfin debout.

      ATTENTION À CE QUI PORTE QUOI : `sectionRef` et la hauteur de 165 vh
      sont sur la CARTE, pas sur l'enveloppe. Le parallaxe mesure la hauteur
      de ce qu'il fait défiler ; posés sur l'enveloppe, ils auraient compté
      les respirations verticales en plus et faussé la loi (voir
      `useParallaxe`).
    */
    <section className="encart-page bg-ink py-10 sm:py-14">
      <div
        ref={sectionRef}
        data-entete="sombre"
        className="relative isolate mx-auto min-h-[165vh] w-full max-w-large overflow-hidden rounded-[10px] bg-[#1A1613] text-[#F9F2E9]"
      >
      {/* ---- La fenêtre, puis la couche mobile, puis l'image ---------- */}
      <div className="absolute inset-0 -z-10 overflow-clip">
        <div ref={coucheRef} className="relative h-full w-full will-change-transform">
          <img
            src={photo.src}
            alt={photo.alt}
            width={2600}
            height={1734}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>

      {/* La rampe. En noir littéral : elle assombrit une photographie, et une
          photographie ne s'éclaircit pas parce qu'on est passé en mode jour. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-black/45 to-black"
      />

      {/* LE VOILE DU HAUT, POUR LA BARRE DE NAVIGATION.
          La barre n'a aucun fond : son encre repose directement sur ce qui
          passe dessous. Sur cette photographie, le haut est tantôt un
          feuillage sombre, tantôt une façade claire — et l'encre ivoire y
          disparaissait sur la façade. Ce dégradé court, sur les deux cents
          premiers pixels, lui rend un appui sans toucher au reste de l'image.
          C'est exactement ce que fait déjà le hero, et pour la même raison. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-52 bg-gradient-to-b from-black/55 to-transparent"
      />

      {/* Le filet d'ouverture, 1 px d'ivoire à 20 % — leur détail. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[#F9F2E9]/20" />

      {/* LE PROPOS SE TIENT DANS LE PREMIER TIERS, PAS AU FOND.

          `justify-between` écartelait la colonne sur toute la hauteur : la
          phrase en haut, les engagements collés au bas d'une section de
          1 485 px. Il fallait traverser un écran et demi de photographie
          avant de les atteindre, et c'est exactement ce qu'on reprochait à
          cette section — on descendait longtemps sans rien trouver.

          Tout est maintenant posé en haut, les engagements à 12 vh sous la
          phrase. Les deux tiers du bas restent de la photographie pure, et
          c'est très bien ainsi : le parallaxe a enfin une course où rien ne
          le dispute. */}
      <div className="mx-auto flex min-h-[165vh] w-full max-w-large flex-col px-6 py-24 sm:px-10 sm:py-32">
        {/* ---- La phrase, en haut ------------------------------------- */}
        <div className="lg:flex lg:items-start lg:gap-4">
          <p className="intitule-rail mb-8 !text-[#F9F2E9]/70 lg:mb-0 lg:w-[198px] lg:shrink-0">
            {t('accueil.vieMoselle')}
          </p>

          {/* UNE SEULE PHRASE. « Encore faut-il bien y choisir sa maison »
              suivait « On ne vit pas ici par hasard » : la première pose, la
              seconde explique — et une phrase qu'on explique n'a plus la
              force de celle qu'on laisse tomber. */}
          <p className="max-w-[46rem] font-display text-[length:clamp(1.9rem,3.4vw,3.1rem)] font-normal leading-[1.22] tracking-[-0.03em]">
            {t('accueil.artPhraseA')}
          </p>
        </div>

        {/* ---- CE QU'IMMOVIA MET EN AVANT, UN À LA FOIS ---------------
          Les quatre engagements se succèdent au lieu de s'empiler : quand
          l'un arrive, le précédent s'efface. Quatre paragraphes posés côte à
          côte se survolent et ne se lisent pas ; un seul, grand, se lit.

          Plus de filets entre eux non plus — ils séparaient une liste, et il
          n'y a plus de liste.

          LE CYCLE S'ARRÊTE AU SURVOL, et les chiffres sont cliquables : il
          n'y a rien de plus agaçant qu'un texte qui change au moment où on
          le finit. Sous `prefers-reduced-motion`, il ne tourne pas du tout —
          le premier engagement s'affiche et les chiffres restent le seul
          moyen d'en changer. */}
      <div className="mt-[12vh]">
        {/* L'INTITULÉ EST LE LOGO, et non son nom écrit. « À propos
            d'IMMOVIA » en petites capitales disait le mot ; la marque, elle,
            se reconnaît. `logo-adapte` n'est pas appliqué : le logo est
            dessiné pour les fonds sombres, et il est ici sur une
            photographie assombrie. */}
        <p className="flex items-center gap-3">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A66B]" />
          <picture>
            <source type="image/webp" srcSet={logoWebp} />
            <img src={logoUrl} alt={t('accueil.aProposIntitule')} width={520} height={84} className="h-5 w-auto" />
          </picture>
        </p>

        <div ref={zoneRef} className="mt-10 grid gap-x-16 gap-y-8 lg:grid-cols-[auto_1fr] lg:items-start">
          {/* Les chiffres, en colonne : ils servent d'index et de commande. */}
          {/* Les chiffres INDIQUENT, ils ne commandent plus : c'est le
              défilement qui mène, et un bouton qui prétendrait faire la même
              chose entrerait en conflit avec lui dès le geste suivant. */}
          <ul aria-hidden="true" className="flex gap-5 lg:flex-col lg:gap-4">
            {ENGAGEMENTS.map((cle, i) => (
              <li
                key={cle}
                className={`font-mono text-[0.85rem] tracking-[0.06em] transition-colors duration-500 ease-plan ${
                  i === actif ? 'text-[#C9A66B]' : 'text-[#F9F2E9]/25'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </li>
            ))}
          </ul>

          {/* LA ZONE DE TEXTE GARDE SA HAUTEUR.
              Les quatre engagements n'ont pas la même longueur ; sans
              `grid` superposée, la page sauterait à chaque changement et
              entraînerait tout ce qui suit. Ici les quatre occupent la même
              cellule, et c'est le plus long qui fixe la hauteur. */}
          <div className="grid">
            {ENGAGEMENTS.map((cle, i) => (
              <div
                key={cle}
                aria-hidden={i !== actif}
                className={`col-start-1 row-start-1 transition-all duration-700 ease-plan ${
                  i === actif
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-3 opacity-0'
                }`}
              >
                <h3 className="font-display text-[length:clamp(1.8rem,3vw,2.6rem)] font-normal tracking-[-0.03em]">
                  {t(`engagement.${cle}.titre`)}
                </h3>
                <p className="mt-5 max-w-[42rem] text-[1.02rem] leading-relaxed text-[#F9F2E9]/70">
                  {t(`engagement.${cle}.texte`)}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
      </div>
      </div>
    </section>
  )
}
