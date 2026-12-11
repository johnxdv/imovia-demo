import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useLangue } from '../../lib/langue'
import { useParallaxe } from '../../lib/useParallaxe'
import { useRevele } from '../../lib/useRevele'
import { photosAgence } from '../../data/photos'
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
 * 120 vh, descendus de 165. En dessous d'environ 118 vh, la course de ±15 %
 * découvrirait un liseré en bas de l'image : la démonstration est dans
 * `useParallaxe`. La marge restante est donc mince — ne pas baisser davantage
 * sans réduire l'amplitude, c'est-à-dire sans refaire le calcul.
 */

/** Ce qu'IMMOVIA met en avant — les engagements que le site porte déjà. */
const ENGAGEMENTS = ['proximite', 'confiance', 'exigence']

/**
 * Le rang où démarre la montée du bloc.
 *
 * Il valait 14 : la phrase d'ouverture occupait les rangs 1 à n, un par mot,
 * et la marque reprenait au-delà de la plus longue des deux traductions. La
 * phrase retirée, ces quatorze rangs ne comptaient plus que du vide — à
 * 90 ms le rang, c'était 1,3 seconde d'attente devant une photographie déjà
 * entièrement lue. Le bloc part donc en tête, la zone un cran derrière.
 */
const RANG_MARQUE = 0

/**
 * Le lissage des paliers de la roue.
 *
 * Une progression linéaire ferait tourner la roue à vitesse constante : les
 * mots passeraient sans jamais se poser, et on lirait trois titres en
 * mouvement plutôt que trois titres. `lisse(0,25 → 0,75)` donne à chaque mot
 * une MOITIÉ de son intervalle à l'arrêt, face au lecteur, et concentre la
 * rotation sur l'autre moitié. La roue avance autant, mais elle marque.
 */
const PALIER_DEBUT = 0.25
const PALIER_FIN = 0.75

const lisse = (x, a, b) => {
  const c = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return c * c * (3 - 2 * c)
}

export function ArtDeVivre() {
  const { t } = useLangue()
  const reduire = useReducedMotion()
  const { sectionRef, coucheRef } = useParallaxe()
  const photo = photosAgence.maisonNuit
  const [actif, setActif] = useState(0)
  /* Les faces de la roue, tenues une à une : la boucle leur écrit deux
     variables CSS à chaque image, et passer par l'état React ferait rendre
     toute la section à chaque pixel de défilement pour déplacer une
     transformation que le processeur graphique compose seul. */
  const facesRef = useRef([])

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

  /**
   * ════════════════════════════════════════════════════════════════════
   * LA SECTION ARRIVE COMME LES AUTRES.
   *
   * Elle ne le faisait pas. « Une équipe engagée à vos côtés » et
   * « Parlons de votre projet » écrivent leur titre mot à mot et révèlent
   * leurs blocs sur un décalage ; ce chapitre-ci était simplement LÀ,
   * posé, et seuls les engagements bougeaient — au défilement, dans une
   * grammaire qui n'était celle de personne.
   *
   * Même crochet, même vocabulaire, mêmes rangs qui s'enchaînent : le
   * filet, puis les mots de la phrase, puis la marque, puis les
   * engagements. Une seule montée pour toute la colonne.
   *
   * La marge est à −15 % et non au défaut : le texte vit dans le premier
   * tiers d'une carte de 165 vh, et un déclenchement plus tardif le ferait
   * arriver alors qu'on le lit déjà.
   * ════════════════════════════════════════════════════════════════════
   */
  const reveleRef = useRevele('0px 0px -15% 0px')

  useEffect(() => {
    const zone = zoneRef.current
    // Sous « mouvement réduit », la roue n'existe pas : les trois
    // engagements sont empilés et tous visibles. Rien à piloter.
    if (!zone || reduire) return undefined

    let enAttente = false
    const relire = () => {
      enAttente = false
      const rect = zone.getBoundingClientRect()
      const fenetre = window.innerHeight
      const debut = fenetre * 0.95
      const fin = fenetre * 0.05
      const p = Math.min(0.9999, Math.max(0, (debut - rect.top) / (debut - fin)))

      /*
       * L'AVANCÉE CONTINUE EST ÉCRITE DANS LE DOM, PAS DANS UN ÉTAT.
       *
       * Le rail doré se remplit en continu pendant qu'on descend, alors que
       * l'engagement actif ne change que trois fois. Passer `p` par un état
       * React provoquerait un rendu complet de la section à chaque pixel de
       * défilement, pour déplacer un dégradé que le processeur graphique
       * compose tout seul. C'est exactement l'arbitrage déjà fait dans
       * `useParallaxe`.
       *
       * `setActif` reste un état parce que lui commande des classes — et
       * React abandonne le rendu quand la valeur est identique, donc il ne
       * coûte rien entre deux changements.
       */
      zone.style.setProperty('--avancee', p.toFixed(4))

      /*
       * LA POSITION DE LA ROUE EST CONTINUE, LES PALIERS SONT DEDANS.
       *
       * `k` va de 0 à n−1 : c'est la progression brute. `pos` la reprend en
       * gardant sa partie entière et en lissant sa fraction, ce qui donne une
       * suite de pauses reliées par des rotations. La roue ne saute jamais —
       * elle ralentit, se pose, repart.
       */
      const n = ENGAGEMENTS.length
      const k = p * (n - 1)
      const palier = Math.floor(k)
      const pos = palier + lisse(k - palier, PALIER_DEBUT, PALIER_FIN)

      facesRef.current.forEach((face, i) => {
        if (!face) return
        const d = i - pos
        face.style.setProperty('--d', d.toFixed(4))
        face.style.setProperty('--ad', Math.abs(d).toFixed(4))
      })

      setActif(Math.round(pos))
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
  }, [reduire])

  return (
    /*
      LE CHAPITRE EST DEVENU UNE CARTE, LUI AUSSI.

      Il courait d'un bord à l'autre de l'écran. C'était la seule grande
      surface de la page à le faire — les communes, l'équipe et le pied de
      page sont tous des cartes encastrées —, et une photographie pleine
      largeur au milieu d'une pile de cartes ne se lit pas comme un chapitre :
      elle se lit comme une fuite.

      Le même `encart-page` que les autres, le même rayon, la même largeur. On
      voit l'ivoire de la page passer de chaque côté, et la pile tient enfin
      debout.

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
        className="relative isolate mx-auto min-h-[120vh] w-full max-w-large overflow-hidden rounded-[10px] bg-[#1A1613] text-[#F9F2E9]"
      >
      {/* ---- La fenêtre, puis la couche mobile, puis l'image ---------- */}
      <div className="absolute inset-0 -z-10 overflow-clip">
        <div ref={coucheRef} className="relative h-full w-full will-change-transform">
          <img
            src={photo.src}
            alt={photo.alt}
            width={1493}
            height={2000}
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

      {/* LA CARTE A RACCOURCI, ET LE PROPOS EST REMONTÉ.

          Elle faisait 165 vh, et le bloc des trois engagements avait été
          poussé dans son dernier tiers : il fallait traverser près de deux
          écrans d'image avant d'atteindre une seule ligne de texte. C'était
          trop long, et la photographie finissait par se faire attendre plutôt
          que regarder.

          Elle passe à 120 vh — un quart de moins — et le bloc revient dans le
          premier tiers, à 8 vh sous le haut du cadre.

          120 ET PAS MOINS : la parallaxe ne tient sans découvrir de liseré que
          tant que la section vaut au moins 1,18 fois la fenêtre, et c'est
          démontré dans `useParallaxe`. 120 vh laisse la marge, 110 l'aurait
          mangée. Pour descendre plus bas il faudrait réduire l'amplitude de la
          course, donc retoucher la loi du mouvement.

          LA PROGRESSION SUIT SANS RÉGLAGE : `relire()` mesure la position de
          la ZONE dans la fenêtre, pas dans la section. Sa course — du moment
          où le haut de la zone passe sous 95 % de l'écran à celui où il
          atteint 5 % — se déroule entièrement pendant qu'elle est visible, où
          qu'elle soit posée dans la carte. Les bornes restent inchangées. */}
      <div
        ref={reveleRef}
        className="revele mx-auto flex min-h-[120vh] w-full max-w-large flex-col px-6 py-24 sm:px-10 sm:py-32"
      >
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
      <div className="mt-[8vh]">
        {/* L'INTITULÉ EST LE LOGO, et non son nom écrit. « À propos
            d'IMMOVIA » en petites capitales disait le mot ; la marque, elle,
            se reconnaît. `logo-adapte` n'est pas appliqué : le logo est
            dessiné pour les fonds sombres, et il est ici sur une
            photographie assombrie. */}
        <p className="revele-bloc flex items-center gap-3" style={{ '--rang': RANG_MARQUE }}>
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A66B]" />
          <picture>
            <source type="image/webp" srcSet={logoWebp} />
            <img src={logoUrl} alt={t('accueil.aProposIntitule')} width={520} height={84} className="h-5 w-auto" />
          </picture>
        </p>

        <div
          ref={zoneRef}
          className="revele-bloc mt-10 grid gap-x-16 gap-y-8 lg:grid-cols-[auto_1fr] lg:items-start"
          style={{ '--rang': RANG_MARQUE + 1 }}
        >
          {/* Les chiffres, en colonne : ils servent d'index et de commande. */}
          {/* Les chiffres INDIQUENT, ils ne commandent plus : c'est le
              défilement qui mène, et un bouton qui prétendrait faire la même
              chose entrerait en conflit avec lui dès le geste suivant. */}
          {/* LE RAIL REND VISIBLE CE QUI COMMANDE.

              Les chiffres s'allumaient l'un après l'autre sans qu'on
              comprenne POURQUOI : trois sauts secs, et rien entre eux.
              Le rail se remplit en continu pendant qu'on descend, donc il
              montre la mécanique — c'est le défilement qui mène, et les
              chiffres ne sont que ses paliers.

              Il ne vit qu'à partir de `lg` : en dessous, les chiffres sont
              en ligne et un rail horizontal sous trois nombres ressemble à
              une barre de chargement, ce qu'il n'est pas. */}
          <div className="relative lg:pl-5">
            <span aria-hidden="true" className="rail-engagement" />
            <ul aria-hidden="true" className="flex gap-5 lg:flex-col lg:gap-4">
              {ENGAGEMENTS.map((cle, i) => (
                <li
                  key={cle}
                  className={`font-mono text-[0.85rem] tracking-[0.06em] transition-colors duration-[620ms] ease-plan ${
                    reduire || i === actif ? 'text-[#C9A66B]' : 'text-[#F9F2E9]/25'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </li>
              ))}
            </ul>
          </div>

          {/* ════════════════════════════════════════════════════════════
              LA ROUE.

              Les trois engagements se remplaçaient en fondu, à la taille
              d'un sous-titre, dans un coin de la carte. C'était lisible et
              sans conséquence : rien ne disait que ces trois mots sont ce
              que l'agence met en avant.

              Ils tournent maintenant sur un cylindre, en très grand. Les
              trois faces sont posées sur sa circonférence — 42° d'écart, un
              rayon d'une fois et demie le corps du texte — et le cylindre
              est reculé d'autant pour que la face de devant tombe à plat,
              nette, à la profondeur zéro. Les voisines s'inclinent vers
              l'arrière et s'effacent : on voit d'où le mot vient et où il va.

              C'est le défilement qui la tourne, pas une horloge. Le visiteur
              n'a rien à apprendre et rien à attendre : il descend, la roue
              avance ; il remonte, elle revient.

              ─── CE QUI EST À L'ÉCRAN ET CE QUI EST LU ──────────────────

              La roue est `aria-hidden`. Trois mots qui tournent n'ont aucun
              sens pour un lecteur d'écran, et le paragraphe affiché change
              sous lui au gré du défilement. La liste `sr-only` juste en
              dessous porte les trois engagements en entier, titre et texte,
              dans l'ordre et sans mouvement.
              ════════════════════════════════════════════════════════════ */}
          <div>
            {reduire ? (
              /* MOUVEMENT RÉDUIT : pas de cylindre, pas de script. Les trois
                 engagements s'empilent, à la même taille qu'à l'écran
                 normal, chacun avec son paragraphe, tous visibles. On ne
                 perd rien — c'est la même page, à plat. */
              <div className="flex flex-col gap-12">
                {ENGAGEMENTS.map((cle) => (
                  <div key={cle}>
                    <h3 className="roue-mot">{t(`engagement.${cle}.titre`)}</h3>
                    <p className="mt-5 max-w-[42rem] text-[1.02rem] leading-relaxed text-[#F9F2E9]/70">
                      {t(`engagement.${cle}.texte`)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="roue" aria-hidden="true">
                  <div className="roue-scene">
                    {ENGAGEMENTS.map((cle, i) => (
                      <span
                        key={cle}
                        ref={(el) => {
                          facesRef.current[i] = el
                        }}
                        /* `--d` et `--ad` sont posées dès le rendu : sans
                           elles, les trois faces partiraient superposées à
                           la distance zéro le temps de la première image. */
                        style={{ '--d': i, '--ad': i }}
                        className="roue-face roue-mot"
                      >
                        {t(`engagement.${cle}.titre`)}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="sr-only">
                  {ENGAGEMENTS.map((cle) => (
                    <li key={cle}>
                      <h3>{t(`engagement.${cle}.titre`)}</h3>
                      <p>{t(`engagement.${cle}.texte`)}</p>
                    </li>
                  ))}
                </ul>

                {/* LE PARAGRAPHE GARDE SA HAUTEUR.
                    Les trois n'ont pas la même longueur ; superposés dans
                    une même cellule de grille, c'est le plus long qui fixe
                    la hauteur et rien ne saute sous la roue. */}
                <div className="mt-8 grid" aria-hidden="true">
                  {ENGAGEMENTS.map((cle, i) => (
                    <p
                      key={cle}
                      className={`col-start-1 row-start-1 max-w-[42rem] text-[1.02rem] leading-relaxed text-[#F9F2E9]/70 transition-all duration-[620ms] ease-plan ${
                        i === actif
                          ? 'translate-y-0 opacity-100'
                          : 'pointer-events-none translate-y-[18px] opacity-0'
                      }`}
                    >
                      {t(`engagement.${cle}.texte`)}
                    </p>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

      </div>
      </div>
      </div>
    </section>
  )
}
