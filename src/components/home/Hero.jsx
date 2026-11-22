import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { EASE } from '../../lib/motion'
import { ChevronDown } from 'lucide-react'
import { SearchBar } from './SearchBar'
import { EstimationCta } from './EstimationCta'
import { useDecorHero } from '../../lib/useDecorHero'

/**
 * La boucle d'ambiance, en deux versions comme la séquence.
 *
 * `complet` : la vidéo paysage d'origine, 1 920 × 1 080, 1,4 Mo.
 *
 * `mobile` : la même, RECADRÉE EN PORTRAIT à 498 × 1 080, 1,35 Mo. Servir la
 * version paysage sur un téléphone tenu droit aurait reproduit le défaut
 * corrigé sur la séquence : une bande centrale agrandie près de quatre fois,
 * donc floue. Le recadrage est centré, comme celui des images, et pour la
 * même raison — le mouvement est sur l'axe, et la baie vitrée qui fait la
 * scène est au milieu.
 *
 * Elle est encodée depuis la vidéo d'origine, pas depuis la version déjà
 * réduite : SSIM de 0,982, sans piste audio puisqu'elle est muette.
 */
const BOUCLES = {
  complet: { src: '/videos/hero-loop.mp4', poster: '/videos/hero-loop-poster.webp' },
  mobile: { src: '/videos/hero-loop-mobile.mp4', poster: null },
}


/**
 * Les deux jeux d'images de la séquence, et ce qui les sépare.
 *
 * `complet` : 240 images de 1600 px en paysage, 10,8 Mo. Le parcours tel
 * qu'il a été tourné.
 *
 * `mobile` : 121 images RECADRÉES EN PORTRAIT, 498 × 1080, 5,2 Mo.
 *
 * LE RECADRAGE EST TOUT L'INTÉRÊT DE CE JEU. Un téléphone tenu droit présente
 * un canvas de 750 × 1624 px. Une image paysage de 750 px de large y était
 * agrandie 3,85 fois pour couvrir la hauteur, et seuls 195 px de sa largeur —
 * 26 % — restaient visibles : une bande centrale floue où la scène n'était
 * plus reconnaissable. Les images sont donc recoupées au format du téléphone,
 * 9:19,5, en gardant toute la hauteur d'origine. Le facteur d'agrandissement
 * tombe à 1,5, et la scène entière reste dans le cadre.
 *
 * Le recadrage est CENTRÉ, parce que le travelling l'est : la caméra avance
 * sur l'axe porte d'entrée → couloir → escalier → chambre → baie vitrée, et ce
 * qu'il faut voir est au milieu du premier plan au dernier.
 *
 * Les images viennent de la vidéo source relue sans perte, et non des WebP
 * déjà compressés : une génération de compression en moins avant un
 * agrandissement.
 *
 * La première image du jeu mobile tient lieu d'image fixe : la séquence
 * démarre donc exactement sur ce qui est déjà affiché.
 */
const SEQUENCES = {
  complet: { nombre: 240, dossier: 'hero-walkthrough' },
  mobile: { nombre: 121, dossier: 'hero-mobile' },
}

const cheminFrame = (dossier, n) =>
  `/frames/${dossier}/frame-${String(n).padStart(3, '0')}.webp`

const POSTER_MOBILE = cheminFrame(SEQUENCES.mobile.dossier, 1)

/**
 * Poster de la boucle mobile : la DERNIÈRE image de la séquence.
 *
 * Ce n'est pas un choix d'habillage. La séquence s'achève sur la chambre et sa
 * baie vitrée, et la boucle commence sur le même plan — vérifié image contre
 * image, les deux sont indiscernables. En prenant cette image-là comme poster,
 * le fondu de la séquence vers la vidéo part de ce qui est déjà à l'écran, et
 * il reste invisible même tant que la vidéo n'a pas commencé à jouer.
 */
BOUCLES.mobile.poster = cheminFrame(SEQUENCES.mobile.dossier, SEQUENCES.mobile.nombre)

/**
 * Densité du voile Ink, par mode de décor.
 *
 * Elle n'est pas décorative : c'est elle qui tient la lisibilité de l'accroche
 * blanche posée par-dessus. Mesurée sur la bande centrale des images, la
 * luminance de la séquence mobile va de 70 à 108 sur 255 selon l'endroit du
 * parcours — la baie vitrée de la fin est nettement plus claire que la façade
 * du début. À 20 % de voile, le titre passait sur les images sombres et
 * s'effaçait sur les claires ; à 35 %, il tient sur toute la séquence.
 *
 * `complet` garde ses 20 % : le rendu sur grand écran ne change pas.
 * `fixe` reste le plus dense, l'image ne bougeant jamais.
 */
const VOILE = {
  complet: 'bg-ink/20',
  mobile: 'bg-ink/35',
  fixe: 'bg-ink/45',
}

// Répartition du scroll sur la section.
const SCRUB_END = 0.68 // fin du parcours (dernière frame)
const CROSSFADE_END = 0.8 // fin du fondu parcours (canvas) → boucle (vidéo)

// Apparition du panneau de recherche. Il chevauche volontairement la fin du
// fondu vers la boucle vidéo : c'est ce chevauchement qui le fait arriver plus
// tôt sans qu'on le voie surgir.
const RECHERCHE_DEBUT = 0.74
const RECHERCHE_FIN = 0.84

// Seuil à partir duquel le panneau redevient cliquable — placé juste après le
// milieu de sa montée, pour qu'on ne puisse pas cliquer sur ce qu'on distingue
// à peine.
const RECHERCHE_ACTIVE = 0.78

export function Hero() {
  const reduce = useReducedMotion()

  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const loopRef = useRef(null)
  const imagesRef = useRef([])
  // Redimensionné à chaque changement de jeu d'images (voir le chargement).
  const loadedRef = useRef(new Uint8Array(0))
  const currentFrameRef = useRef(0)

  const [searchActive, setSearchActive] = useState(reduce)
  // 'complet' | 'mobile' | 'fixe' — voir `useDecorHero` pour la règle, qui ne
  // refuse l'animation que sur `prefers-reduced-motion` ou une économie de
  // données explicitement signalée.
  const decor = useDecorHero()
  const anime = decor !== 'fixe'
  const sequence = anime ? SEQUENCES[decor] : null
  const nombreFrames = sequence?.nombre ?? 0

  // LA SECTION NE FAIT 300 vh QU'APRÈS LE PREMIER AFFICHAGE.
  //
  // Elle les faisait d'emblée, et le navigateur devait donc calculer une page
  // trois fois plus haute que l'écran — avec son canvas et sa vidéo — avant de
  // pouvoir peindre quoi que ce soit. Rien de visible ne change : l'enfant est
  // en `sticky` et occupe 100 vh dans les deux cas, seule la longueur à
  // faire défiler arrive une image plus tard.
  // `useEffect` s'exécute déjà après la première peinture : c'est tout ce qu'il
  // fallait. La version précédente passait en plus par `requestAnimationFrame`,
  // qui ne tourne pas tant que la page n'est pas composée — onglet ouvert en
  // arrière-plan, fenêtre masquée — et laissait alors la section à 100 vh,
  // c'est-à-dire une course de défilement nulle et tout le hero figé.
  const [deroule, setDeroule] = useState(false)
  useEffect(() => setDeroule(true), [])

  // La hauteur de la section vient de changer : `useScroll` l'avait mesurée à
  // 100 vh, c'est-à-dire une course de défilement nulle, et rendait donc une
  // progression de 1 — le hero s'affichait d'emblée dans son état de fin,
  // canvas éteint et boucle vidéo en pleine lumière. Un `resize` le force à
  // reprendre ses mesures sur la section déroulée.
  useEffect(() => {
    if (!deroule) return
    window.dispatchEvent(new Event('resize'))
  }, [deroule])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Fondu Phase 1 (canvas) ↔ Phase 2 (boucle).
  const canvasOpacity = useTransform(scrollYProgress, [SCRUB_END, CROSSFADE_END], [1, 0])
  const loopOpacity = useTransform(scrollYProgress, [SCRUB_END, CROSSFADE_END], [0, 1])
  // Accroche visible au repos, s'efface dès le scroll ; recherche révélée en Phase 2.
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0])
  // LA RECHERCHE ARRIVE PLUS TÔT, ET S'INSTALLE PLUS VITE.
  //
  // Elle partait à 0,80 pour n'être pleinement colorée qu'à 0,92 : le visiteur
  // atteignait le bas du parcours avant que le panneau n'ait fini de prendre
  // ses couleurs. Le départ remonte de six centièmes, et la montée se resserre
  // de douze à dix centièmes — assez pour que le panneau soit net plus tôt,
  // trop peu pour qu'il apparaisse d'un coup.
  const searchOpacity = useTransform(scrollYProgress, [RECHERCHE_DEBUT, RECHERCHE_FIN], [0, 1])
  // Indicateur de scroll : présent sur la première frame, s'efface dès le scroll.
  const cueOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0])

  // --- Rendu canvas (séquence d'images, pas de scrubbing vidéo) ---

  /**
   * Remplit le canvas avec l'image, centrée, sans la déformer — l'équivalent
   * d'un `object-fit: cover`.
   *
   * `imageSmoothingQuality` à `'high'` : le jeu mobile reste agrandi d'un
   * facteur 1,5, et c'est le seul réglage qui distingue un rééchantillonnage
   * correct d'un escalier de pixels sur les arêtes de l'escalier et des
   * menuiseries.
   */
  const drawCover = (canvas, img) => {
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const cw = canvas.width
    const ch = canvas.height
    const iw = img.naturalWidth
    const ih = img.naturalHeight
    if (!iw || !ih) return

    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    const scale = Math.max(cw / iw, ch / ih)
    const dw = iw * scale
    const dh = ih * scale
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh)
  }

  /** L'image chargée la plus proche d'un rang, ou -1 si aucune ne l'est. */
  const plusProcheChargee = (rang) => {
    const chargees = loadedRef.current
    if (chargees[rang]) return rang
    for (let d = 1; d < nombreFrames; d += 1) {
      const bas = rang - d
      const haut = rang + d
      if (bas >= 0 && chargees[bas]) return bas
      if (haut < nombreFrames && chargees[haut]) return haut
    }
    return -1
  }

  /**
   * Dessine l'image la plus proche de la position courante. Une seule, jamais
   * deux superposées.
   *
   * POURQUOI LE FONDU A DISPARU
   *
   * La version précédente superposait l'image suivante avec une opacité égale
   * à la partie fractionnaire du rang, pour lisser un jeu de 81 images. Sur un
   * travelling avant, deux images consécutives ne se ressemblent pas : elles
   * montrent le même décor à deux distances. Les superposer ne lissait rien,
   * cela dédoublait les arêtes — un fantôme sur chaque marche et chaque
   * montant de porte, d'autant plus visible que l'image était déjà agrandie.
   *
   * La fluidité est désormais obtenue en amont, sur la position elle-même
   * (voir `avance`), et non sur ce qui est peint.
   */
  const dessine = () => {
    const canvas = canvasRef.current
    if (!canvas || nombreFrames === 0) return

    const position = Math.min(Math.max(currentFrameRef.current, 0), nombreFrames - 1)
    const rang = plusProcheChargee(Math.round(position))
    if (rang < 0) return

    const img = imagesRef.current[rang]
    if (img) drawCover(canvas, img)
  }

  const resizeCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const rect = canvas.getBoundingClientRect()
    canvas.width = Math.max(1, Math.round(rect.width * dpr))
    canvas.height = Math.max(1, Math.round(rect.height * dpr))
    dessine()
  }

  /**
   * Chargement de la séquence : la première image tout de suite, le reste
   * ensuite, par lots.
   *
   * La première est demandée seule et en priorité haute, parce qu'elle est ce
   * que le visiteur a sous les yeux — sur téléphone, c'est aussi le poster. Les
   * quatre-vingts suivantes arrivent derrière, six à la fois, pendant que la
   * page est déjà utilisable. Rien n'est jamais tiré d'un bloc.
   */
  useEffect(() => {
    if (!deroule || !anime || !sequence) return undefined

    const { nombre, dossier } = sequence
    const images = new Array(nombre)
    const chargees = new Uint8Array(nombre)
    imagesRef.current = images
    loadedRef.current = chargees

    resizeCanvas()
    const surRedimensionnement = () => resizeCanvas()
    window.addEventListener('resize', surRedimensionnement)

    let annule = false
    let suivante = 0
    let enCours = 0
    const SIMULTANEES = 6

    const demande = (i, prioritaire = false) => {
      const img = new Image()
      img.decoding = 'async'
      if (prioritaire) img.fetchPriority = 'high'
      img.onload = () => {
        if (annule) return
        chargees[i] = 1
        enCours -= 1
        dessine()
        pompe()
      }
      img.onerror = () => {
        if (annule) return
        enCours -= 1
        pompe()
      }
      img.src = cheminFrame(dossier, i + 1)
      images[i] = img
    }

    const pompe = () => {
      while (!annule && enCours < SIMULTANEES && suivante < nombre) {
        const i = suivante
        suivante += 1
        enCours += 1
        demande(i)
      }
    }

    // La première, seule et devant.
    enCours += 1
    suivante = 1
    demande(0, true)
    pompe()

    return () => {
      annule = true
      window.removeEventListener('resize', surRedimensionnement)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deroule, anime, decor])

  /**
   * Rapproche la position affichée de la position visée, par petits pas.
   *
   * C'EST ICI QUE SE JOUE LA FLUIDITÉ, et non plus dans le dessin. Le
   * défilement d'un téléphone arrive par à-coups — quelques dizaines de pixels
   * d'un coup — et suivre cette valeur telle quelle ferait sauter la séquence
   * d'une image à l'autre. En avançant d'une fraction de l'écart à chaque
   * rafraîchissement, la position traverse les images intermédiaires au lieu
   * de les enjamber : le mouvement se lit comme un travelling, une image à la
   * fois, sans qu'aucune ne soit mélangée à une autre.
   *
   * La boucle s'arrête d'elle-même une fois l'écart négligeable, pour ne pas
   * faire tourner une image par trame sur une page immobile.
   */
  const SUIVI = 0.22
  const cibleRef = useRef(0)
  const boucleRef = useRef(0)

  const avance = () => {
    const ecart = cibleRef.current - currentFrameRef.current

    if (Math.abs(ecart) < 0.01) {
      currentFrameRef.current = cibleRef.current
      dessine()
      boucleRef.current = 0
      return
    }

    currentFrameRef.current += ecart * SUIVI
    dessine()
    boucleRef.current = requestAnimationFrame(avance)
  }

  // Arrêt de la boucle au démontage : sans cela elle survit à la navigation.
  useEffect(() => () => cancelAnimationFrame(boucleRef.current), [])

  /**
   * Quand va-t-on chercher la vidéo d'ambiance ?
   *
   * Pas au chargement de la page : c'est 1,35 Mo pour un décor que le visiteur
   * ne verra qu'après avoir fait défiler les deux tiers de la section, et sur
   * un téléphone ce mégaoctet entre en concurrence avec les images de la
   * séquence, qui, elles, sont visibles tout de suite.
   *
   * Deux déclencheurs, le premier qui vient l'emporte : la séquence arrive aux
   * sept dixièmes de sa course, ou la page devient inactive. Le seuil est
   * calculé sur la séquence et non sur la section entière — le fondu vers la
   * vidéo démarre à `SCRUB_END`, et il faut que le téléchargement ait commencé
   * avant, pas pendant.
   *
   * CE DIFFÉRÉ NE VAUT QUE POUR LE TÉLÉPHONE. Sur grand écran, la source est
   * posée au montage comme elle l'a toujours été : le comportement d'ordinateur
   * ne change pas d'un iota.
   */
  const [boucleDemandee, setBoucleDemandee] = useState(false)
  const SEUIL_BOUCLE = SCRUB_END * 0.7

  useEffect(() => {
    if (decor !== 'mobile' || boucleDemandee) return undefined

    const auRepos = window.requestIdleCallback
      ? window.requestIdleCallback(() => setBoucleDemandee(true), { timeout: 6000 })
      : window.setTimeout(() => setBoucleDemandee(true), 4000)

    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(auRepos)
      else window.clearTimeout(auRepos)
    }
  }, [decor, boucleDemandee])

  /**
   * Lance la lecture dès que la source est posée.
   *
   * `play()` rend une promesse, et iOS la rejette quand l'appareil est en mode
   * économie d'énergie : la lecture automatique y est refusée même pour une
   * vidéo muette. Ce refus est NORMAL et ne doit rien casser — on le laisse
   * passer en silence, le poster reste affiché, et le visiteur voit une image
   * fixe au lieu d'un mouvement. Sans ce `catch`, la promesse rejetée
   * remonterait en erreur non interceptée dans la console.
   */
  /**
   * Demande la lecture, et avale un refus.
   *
   * `play()` rend une promesse qu'iOS rejette quand l'appareil est en économie
   * d'énergie : la lecture automatique y est refusée même pour une vidéo
   * muette. C'est un cas NORMAL — le poster reste affiché, le visiteur voit
   * une image fixe. Sans ce `catch`, la promesse rejetée remonterait en erreur
   * non interceptée dans la console.
   */
  const tenteLecture = () => {
    const video = loopRef.current
    if (!video || !video.paused) return
    const lecture = video.play()
    if (lecture?.catch) lecture.catch(() => {})
  }

  useEffect(() => {
    const video = loopRef.current
    if (!video || decor !== 'mobile' || !boucleDemandee) return undefined

    const tente = () => tenteLecture()

    // PAS DE `load()` ICI. L'attribut `autoPlay` suffit : poser la source
    // déclenche le chargement puis la lecture. Un `load()` par-dessus
    // réinitialise l'élément au moment précis où le navigateur démarrait, et
    // la vidéo restait figée à la seconde où elle en était — c'est ce qui
    // l'empêchait de tourner sur téléphone alors qu'elle tournait sur
    // ordinateur, où ce code ne passe pas.
    //
    // Reste le relais sur `canplay`, pour le cas où la lecture automatique a
    // été refusée au premier essai.
    video.addEventListener('canplay', tente)
    return () => video.removeEventListener('canplay', tente)
  }, [boucleDemandee, decor])

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const borne = Math.min(Math.max(p / SCRUB_END, 0), 1)

    if (anime && nombreFrames > 0) {
      cibleRef.current = borne * (nombreFrames - 1)
      if (!boucleRef.current) boucleRef.current = requestAnimationFrame(avance)
    }

    if (decor === 'mobile' && !boucleDemandee && p > SEUIL_BOUCLE) setBoucleDemandee(true)

    // Relance au moment où la boucle entre en scène. Un navigateur met en
    // pause une vidéo qu'il juge invisible — et celle-ci démarre justement
    // alors qu'elle est encore à opacité nulle, deux secondes avant le fondu.
    // Plutôt que de deviner laquelle des politiques d'économie l'a arrêtée, on
    // redemande la lecture quand elle doit être vue. Sans effet si elle tourne
    // déjà.
    if (decor === 'mobile' && p > SCRUB_END) tenteLecture()

    const actif = p > RECHERCHE_ACTIVE
    setSearchActive((prev) => (prev === actif ? prev : actif))
  })

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative bg-ink"
      style={{ height: reduce || !deroule ? '100vh' : '300vh' }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {anime ? (
          <>
            {/* Phase 1 — séquence d'images rendue sur canvas (façade → chambre).
                Jouée dans les deux modes animés ; seul le jeu d'images change,
                1600 px sur grand écran, 750 px sur téléphone. */}
            <motion.canvas
              ref={canvasRef}
              style={{ opacity: canvasOpacity }}
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            />

            {/* Phase 2 — boucle d'ambiance, dans les deux modes animés.

                Chaque mode a sa version : paysage sur grand écran, recadrée en
                portrait sur téléphone (voir `BOUCLES`).

                L'ÉLÉMENT EST MONTÉ TOUT DE SUITE, SA SOURCE NON. Il n'affiche
                d'abord que son poster, qui ne coûte rien puisque c'est une
                image déjà chargée par la séquence. La source n'arrive qu'au
                déclenchement, et jusque-là rien n'est téléchargé. Sans ce
                montage anticipé, l'élément apparaîtrait au milieu du fondu et
                laisserait un trou noir le temps de se peindre.

                `preload="metadata"` et non `auto` : même sans source, c'est ce
                qui dit au navigateur de ne pas se précipiter. */}
            <motion.video
              ref={loopRef}
              style={{ opacity: loopOpacity }}
              className="absolute inset-0 h-full w-full object-cover"
              src={decor === 'complet' || boucleDemandee ? BOUCLES[decor].src : undefined}
              poster={BOUCLES[decor].poster}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
            />
          </>
        ) : (
          /* Mouvement réduit ou économie de données demandés : une image fixe,
             et rien d'autre. C'est la première image de la séquence mobile —
             celle par laquelle le parcours commence — à pleine opacité et sans
             dépendre du défilement. */
          <img
            src={POSTER_MOBILE}
            width={498}
            height={1080}
            alt=""
            aria-hidden="true"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Voile Ink Navy — unifie le visuel et soutient la lisibilité.

            Plus dense quand le fond est le poster seul : la séquence s'ouvre
            sur une façade sombre, le poster sur une baie vitrée en plein jour,
            et l'accroche blanche y devenait illisible. Le voile du parcours
            complet, lui, ne bouge pas. */}
        <div
          className={`pointer-events-none absolute inset-0 ${VOILE[decor]}`}
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />

        {/* Accroche — centrée sur la première frame, disparaît dès le scroll */}
        <motion.div
          style={{ opacity: reduce ? 1 : headlineOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-6"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(62% 48% at 50% 50%, rgba(16,20,28,0.55) 0%, rgba(16,20,28,0) 72%)',
            }}
          />
          {/* Composition en deux lignes, césure imposée après « avec ». Les
              deux lignes refusent de se replier (`whitespace-nowrap`) ; la
              taille descend donc en dessous de `display-xl` sur les écrans
              trop étroits pour la ligne la plus longue. */}
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="relative max-w-4xl text-center font-display text-[length:clamp(1.4rem,7vw,6rem)] font-normal leading-[0.98] tracking-[-0.02em] text-stone"
          >
            <span className="block whitespace-nowrap">L'immobilier, avec</span>
            <span className="block whitespace-nowrap">exigence et proximité.</span>
          </motion.h1>
        </motion.div>

        {/* Recherche — apparaît en Phase 2, en surimpression sur la boucle */}
        <motion.div
          style={{ opacity: reduce ? 1 : searchOpacity }}
          className={`absolute inset-x-0 bottom-0 ${searchActive ? '' : 'pointer-events-none'}`}
        >
          <div className="container-page pb-14 sm:pb-20">
            {/* État final — accroche alignée à gauche + CTA Estimer, au-dessus de la recherche */}
            <div className="mb-8 flex flex-col items-start gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
              {reduce ? null : (
                <p className="max-w-xl font-display text-display-md text-stone">
                  L'immobilier, avec exigence et proximité.
                </p>
              )}
              <EstimationCta />
            </div>
            <SearchBar />
          </div>
        </motion.div>

        {/* Indicateur de scroll — discret, uniquement sur la première frame.
            La flèche descend puis remonte en boucle lente : assez pour signaler
            qu'il faut faire défiler, pas assez pour attirer l'œil loin du
            titre. `useReducedMotion` coupe le mouvement quand le système le
            demande — l'indicateur reste alors simplement posé là. */}
        <motion.div
          style={{ opacity: reduce ? 1 : cueOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-1 text-stone/70"
          aria-hidden="true"
        >
          <span className="font-mono text-[0.58rem] uppercase tracking-micro">Défiler</span>
          <motion.span
            className="block"
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={
              reduce
                ? undefined
                : { duration: 2.6, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.5 }
            }
          >
            <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
