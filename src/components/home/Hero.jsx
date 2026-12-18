import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/motion'
import { useLangue } from '../../lib/langue'
import { RechercheHero } from './RechercheHero'

/**
 * LES DEUX PLANS D'ACCUEIL — un par forme d'écran, à remplacer tels quels.
 *
 * C'est le plan qui porte toute la page : un survol en drone, en boucle et
 * sans son. Il en existe deux versions, et ce ne sont pas deux encodages du
 * même film. Ce sont deux films, cadrés chacun pour la forme de l'écran qui
 * le reçoit.
 *
 *   • `accueil-drone.mp4` — 1280 × 720, 7,65 s, 6,4 Mo. Le parc en paysage,
 *     pour l'ordinateur et la tablette. Il ne change pas.
 *   • `accueil-drone-telephone.mp4` — 720 × 1280, 7,00 s, 168 images à
 *     24 im/s, 2,9 Mo. Tourné en portrait : la caméra recule au-dessus de la
 *     roseraie, passe la piscine et découvre la demeure. Pour le téléphone.
 *
 * ─── POURQUOI DEUX CADRES, ET NON DEUX TAILLES ──────────────────────────
 *
 * Le téléphone recevait le même plan paysage, réencodé en 960 × 540.
 * `object-cover` en faisait ce qu'il pouvait : sur un écran deux fois plus
 * haut que large, il gardait une colonne centrale et jetait le reste. On
 * servait quatre mégaoctets pour n'en montrer qu'un tiers, et ce tiers était
 * le milieu d'un cadre composé pour être vu en entier.
 *
 * Un plan tourné en portrait n'a pas ce défaut : il remplit l'écran du
 * téléphone sans rien perdre, et il pèse 2,9 Mo au lieu de 4,1.
 *
 * ─── CE QU'IL A FALLU EN FAIRE ──────────────────────────────────────────
 *
 * Le plan paysage était en HEVC, que Safari lit mais que Chrome et Firefox
 * ignorent sur la plupart des systèmes : il est en H.264, qui se lit partout.
 * Le plan portrait l'était déjà, mais à 12,9 Mbit/s et avec une piste audio,
 * soit 11,3 Mo pour sept secondes. Réencodé à CRF 24, sans le son et sans ses
 * métadonnées, il tombe à 2,9 Mo sans que la roseraie ni le gravier des
 * allées y perdent leur grain.
 *
 * La source n'est pas versionnée. Pour refaire le plan portrait à partir
 * d'un nouveau rush, et son affiche, deux commandes et rien d'autre :
 *
 *   ffmpeg -i rush.mp4 -an -map_metadata -1 -c:v libx264 -profile:v high \
 *     -level 4.0 -pix_fmt yuv420p -crf 24 -preset slow -movflags +faststart \
 *     public/videos/accueil-drone-telephone.mp4
 *   ffmpeg -i rush.mp4 -frames:v 1 -q:v 4 \
 *     public/videos/accueil-drone-telephone-poster.jpg
 *
 * `-an` jette le son, que personne n'entendra jamais : la balise est `muted`,
 * et sans ça un navigateur refuse la lecture automatique. `+faststart`
 * remonte l'index en tête de fichier, faute de quoi la lecture n'ouvre
 * qu'une fois les 2,9 Mo arrivés. Si le rush change de cadrage, refaire la
 * mesure de lisibilité du voile du haut, plus bas dans ce fichier : elle a
 * été relevée sur CE plan.
 *
 * ─── L'AFFICHE N'EST PAS UN DÉTAIL ──────────────────────────────────────
 *
 * `poster` est la PREMIÈRE IMAGE du plan servi, extraite de lui. Elle
 * s'affiche instantanément pendant que les méga-octets arrivent, et elle se
 * raccorde donc au plan sans rupture — une autre photographie aurait fait un
 * saut au démarrage. C'est aussi elle que voit quelqu'un dont le navigateur
 * refuse la lecture automatique, ou qui a coupé les vidéos.
 *
 * Chaque plan a donc la sienne. Servir l'affiche paysage devant le film
 * portrait aurait recréé exactement le saut qu'elle existe pour éviter, et en
 * pire : pas un changement de lumière, un changement de cadre.
 *
 * ─── L'ARRIVÉE N'ATTEND PAS LA VIDÉO ────────────────────────────────────
 *
 * La séquence d'arrivée se déroule sur un minuteur, pas sur le chargement du
 * fichier. C'est délibéré : la faire attendre aurait transformé une
 * connexion lente en écran figé. L'affiche couvre l'écran dès le premier
 * instant, la page se pose dessus, et la vidéo prend le relais quand elle
 * est prête — sans que personne n'ait attendu.
 */
const VIDEO = '/videos/accueil-drone.mp4'
const AFFICHE = '/videos/accueil-drone-poster.jpg'
const VIDEO_TELEPHONE = '/videos/accueil-drone-telephone.mp4'
const AFFICHE_TELEPHONE = '/videos/accueil-drone-telephone-poster.jpg'

/**
 * Le seuil du plan portrait, et c'est celui de `md` dans Tailwind.
 *
 * Ce n'est pas une commodité : le voile du haut change de densité au même
 * endroit, plus bas dans ce fichier, parce qu'il a été mesuré sur ce
 * plan-là. Deux nombres écrits séparément finiraient par diverger, et le
 * jour où ils divergeraient, un écran recevrait le film portrait avec le
 * voile prévu pour le paysage.
 */
const SEUIL_TELEPHONE = 768

/**
 * QUEL PLAN, ET QUAND LE CHOIX SE REFAIT.
 *
 * Le choix se faisait UNE FOIS, au montage, et c'était le bon arbitrage tant
 * que les deux fichiers montraient le même cadre : changer la source d'une
 * vidéo en cours de lecture la fait repartir de zéro, et personne ne veut
 * voir le plan redémarrer parce qu'il a tourné son téléphone.
 *
 * Les deux plans n'ont plus la même forme, et l'arbitrage s'inverse. Un
 * téléphone couché garde 390 px de haut pour 844 de large : le film portrait
 * y serait rogné au quart de sa hauteur, une bande de verdure étirée d'un
 * bord à l'autre. Un redémarrage dure le temps d'un chargement ; un mauvais
 * cadre dure tant que l'écran reste tourné.
 *
 * On réévalue donc, mais SEULEMENT au franchissement du seuil. C'est ce que
 * fait `matchMedia` et que ne ferait pas un écouteur de redimensionnement :
 * il ne se déclenche pas quand on passe de 400 à 420 px, uniquement quand on
 * change de côté. Une rotation vaut un franchissement ; un clavier qui
 * s'ouvre, non.
 *
 * `<source media>` aurait été plus déclaratif, mais les navigateurs ne
 * réévaluent pas ces conditions de façon fiable — c'est une mécanique prévue
 * pour les images, pas pour les vidéos.
 */
function planAdapte() {
  if (typeof window === 'undefined') return { src: VIDEO, affiche: AFFICHE }
  return window.innerWidth < SEUIL_TELEPHONE
    ? { src: VIDEO_TELEPHONE, affiche: AFFICHE_TELEPHONE }
    : { src: VIDEO, affiche: AFFICHE }
}

/**
 * La demi-largeur de la fenêtre de fondu, en secondes.
 *
 * 1,2 s de chaque côté de la coupure, soit 2,4 s sur une boucle de 7,6 : le
 * flou occupe un tiers du plan. Plus court, la montée serait perçue comme un
 * à-coup — c'est un flou de 26 px, il lui faut le temps de s'installer. Plus
 * long, le survol passerait son temps à être flou.
 */
const FONDU_S = 1.2

/** Le lissage classique : départ et arrivée sans angle, dérivée nulle aux deux bouts. */
const lisse = (x) => {
  const c = Math.min(1, Math.max(0, x))
  return c * c * (3 - 2 * c)
}

/**
 * Hero de la page d'accueil.
 *
 * CE QUI A ÉTÉ RETIRÉ, ET POURQUOI C'EST UN GAIN
 *
 * Le hero jouait une séquence de 240 images — on entrait dans la maison, on
 * traversait le couloir, on montait l'escalier — pilotée au défilement sur
 * trois hauteurs d'écran, puis fondue vers une boucle vidéo. C'était 10,8 Mo
 * d'images et 1,4 Mo de vidéo avant le premier mot lu, trois hauteurs de
 * défilement avant d'atteindre le contenu, et un accueil qui ne montrait le
 * bien qu'au bout du voyage.
 *
 * À la place : une photographie, et rien d'autre. C'est le parti des agences
 * de prestige — la photo porte le design, le texte est court et posé dessus —
 * et c'est aussi la page la plus rapide qu'on puisse servir.
 *
 * LA COMPOSITION est celle d'une couverture : l'accroche en bas à gauche,
 * grande, en serif, avec son emphase en italique ; la ligne de situation en
 * bas à droite ; le module de recherche en pleine largeur sous les deux. Rien
 * au centre — c'est la photo qui l'occupe.
 *
 * LE TEXTE POSÉ SUR LA PHOTO NE SUIT PAS LE THÈME. La photo est sombre dans
 * les deux modes, son encre reste donc ivoire : un titre qui basculerait au
 * noir en mode jour deviendrait illisible sur l'image.
 */
export function Hero() {
  const reduce = useReducedMotion()
  const { t } = useLangue()
  const [plan, setPlan] = useState(planAdapte)
  const videoRef = useRef(null)
  const sectionRef = useRef(null)
  const fonduRef = useRef(null)

  /*
     ════════════════════════════════════════════════════════════════════
     LA ROTATION CHANGE DE PLAN.

     Une seule requête, sur le seuil, et rien d'autre. Elle ne se déclenche
     pas sur un redimensionnement ordinaire : uniquement quand l'écran
     passe d'un côté à l'autre des 768 px, c'est-à-dire quand le cadre
     servi cesse d'être le bon.

     `applique()` est rappelé une fois au montage : entre l'état initial,
     calculé au premier rendu, et l'installation de l'écouteur, une
     rotation a le temps de passer. Elle est rare, mais elle laisserait
     alors un film portrait sur un écran couché jusqu'au franchissement
     suivant.
     ════════════════════════════════════════════════════════════════════
  */
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const requete = window.matchMedia(`(max-width: ${SEUIL_TELEPHONE - 0.02}px)`)
    // On garde l'objet précédent quand le fichier ne change pas : un nouvel
    // objet à chaque appel rendrait la section pour rien, et le jour où l'un
    // de ces attributs serait réécrit à l'identique, la vidéo repartirait de
    // zéro sans que personne ait rien demandé.
    const applique = () =>
      setPlan((actuel) => {
        const suivant = planAdapte()
        return suivant.src === actuel.src ? actuel : suivant
      })
    applique()
    requete.addEventListener('change', applique)
    return () => requete.removeEventListener('change', applique)
  }, [])

  /*
     ════════════════════════════════════════════════════════════════════
     ON DEMANDE LA LECTURE, ON NE SE CONTENTE PAS DE `autoPlay`.

     ─── CE QUE LE RIDEAU A CHANGÉ ───────────────────────────────────

     Tant que la vidéo n'était qu'un décor, un départ en retard ne coûtait
     rien : l'affiche tenait l'écran et la lecture prenait le relais quand
     elle pouvait. Le rideau supprime cette tolérance. Il COUPE sur la
     vidéo à 2,24 s, et couper sur une image figée qui se met en marche
     deux secondes plus tard, c'est perdre tout le bénéfice de la coupe.

     ─── CE QUI PEUT RETARDER LE DÉPART ──────────────────────────────

     Un navigateur met en pause une vidéo muette lue automatiquement dès
     que la PAGE n'est pas visible — onglet d'arrière-plan, fenêtre
     réduite, application masquée. C'est une économie d'énergie légitime,
     et elle ne se discute pas : on ne la contourne pas en relançant la
     lecture en boucle, ce qui dépenserait la batterie exactement là où le
     navigateur cherchait à l'économiser.

     Ce qu'on fait, c'est redemander la lecture AU BON MOMENT :

       — au montage, puis à chaque étape du chargement, parce que le
         premier appel peut tomber avant la moindre image disponible ;
       — au retour de la visibilité, pour que quelqu'un qui ouvre le site
         dans un onglet d'arrière-plan et y revient ensuite ne trouve pas
         un arrêt sur image.

     Un refus de lecture automatique n'est PAS une erreur à faire remonter :
     l'affiche reste à l'écran, ce qui est le bon repli. Sans ce `catch`, la
     promesse rejetée remonterait en erreur non interceptée dans la console.
     ════════════════════════════════════════════════════════════════════
  */
  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const lancer = () => {
      const lecture = video.play?.()
      if (lecture?.catch) lecture.catch(() => {})
    }
    const auRetour = () => {
      if (document.visibilityState === 'visible') lancer()
    }

    lancer()
    const etapes = ['loadeddata', 'canplay']
    etapes.forEach((e) => video.addEventListener(e, lancer))
    document.addEventListener('visibilitychange', auRetour)
    return () => {
      etapes.forEach((e) => video.removeEventListener(e, lancer))
      document.removeEventListener('visibilitychange', auRetour)
    }
  }, [])

  /*
     ════════════════════════════════════════════════════════════════════
     LE FONDU DE LA COUPURE.

     Une vidéo en `loop` saute de sa dernière image à la première. Ici le
     plan est un survol en drone : la coupure renvoie la caméra en arrière
     d'un coup, et c'est la seule chose qui trahisse une boucle sur un
     accueil par ailleurs continu.

     On ne touche ni au fichier, ni au `loop`. On POSE UN FLOU dessus, qui
     monte à l'approche de la fin et redescend juste après le retour à
     zéro — le pic tombe exactement sur la coupure, donc le raccord se
     fait au moment où l'image est la moins lisible. C'est le principe du
     fondu enchaîné : on ne cache pas le saut, on le rend inoffensif.

     ─── POURQUOI PAS D'ANIMATION CSS ───────────────────────────────────

     Une `@keyframes` calée sur la durée de la vidéo dériverait : la
     lecture se met en pause en arrière-plan, repart avec un décalage, et
     au bout de quelques minutes le flou ne tomberait plus sur la coupure.
     Le seul horloger fiable est `currentTime`, et il faut donc le lire.

     ─── CE QUI EST ÉCRIT, ET À QUELLE FRÉQUENCE ────────────────────────

     Une seule variable CSS, et seulement quand elle bouge de plus de
     0,005 : hors des deux fenêtres de 1,2 s, la boucle lit l'horloge et
     n'écrit rien. Le flou est un `backdrop-filter`, donc composé par le
     processeur graphique : aucun recalcul de mise en page.

     ─── PAS DE FLOU À L'OUVERTURE ──────────────────────────────────────

     La moitié descendante ne s'applique qu'APRÈS le premier retour. Sans
     cette précaution, le site s'ouvrirait sur un écran flou pendant
     1,2 seconde — l'exact contraire du but.

     `prefers-reduced-motion` ne le coupe pas : il adoucit une rupture, il
     ne crée pas de mouvement.
     ════════════════════════════════════════════════════════════════════
  */
  useEffect(() => {
    const video = videoRef.current
    const couche = fonduRef.current
    const section = sectionRef.current
    if (!video || !couche) return undefined

    let trame = 0
    let derniere = -1
    let precedent = 0
    // Le premier tour n'a pas de « juste après la coupure » : il n'y a pas
    // encore eu de coupure. On attend d'avoir vu l'horloge RECULER.
    let aBoucle = false
    let aLEcran = true

    const ecrire = (valeur) => {
      if (Math.abs(valeur - derniere) <= 0.005) return
      derniere = valeur
      couche.style.setProperty('--fondu', String(valeur))
    }

    const lire = () => {
      const duree = video.duration
      if (!Number.isFinite(duree) || duree <= 2 * FONDU_S) {
        ecrire(0)
        return
      }
      const t = video.currentTime
      if (t < precedent - 0.5) aBoucle = true
      precedent = t

      const fin = t > duree - FONDU_S ? lisse((t - (duree - FONDU_S)) / FONDU_S) : 0
      const debut = aBoucle && t < FONDU_S ? lisse((FONDU_S - t) / FONDU_S) : 0
      ecrire(Math.max(fin, debut))
    }

    const tourner = () => {
      lire()
      trame = requestAnimationFrame(tourner)
    }
    const arreter = () => {
      if (trame) cancelAnimationFrame(trame)
      trame = 0
    }
    const regler = () => {
      const doitTourner = aLEcran && document.visibilityState === 'visible'
      if (doitTourner && !trame) tourner()
      else if (!doitTourner) {
        arreter()
        ecrire(0)
      }
    }

    document.addEventListener('visibilitychange', regler)

    let guetteur
    if (section && typeof IntersectionObserver !== 'undefined') {
      guetteur = new IntersectionObserver(
        ([entree]) => {
          aLEcran = entree.isIntersecting
          regler()
        },
        { threshold: 0 },
      )
      guetteur.observe(section)
    }
    regler()

    return () => {
      arreter()
      document.removeEventListener('visibilitychange', regler)
      guetteur?.disconnect()
    }
  }, [])

  const apparait = (delai = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, ease: EASE, delay: reduce ? 0 : delai },
  })

  return (
    <section
      id="hero"
      // La photographie est sombre dans les deux thèmes : l'encre de la barre
      // doit y rester claire, quel que soit le mode.
      data-entete="sombre"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink"
    >
      {/* La photographie. `fetchPriority` haute et chargement immédiat : c'est
          le plus grand élément de l'écran, donc celui qui décide du temps
          d'affichage perçu. */}
      <video
        src={plan.src}
        poster={plan.affiche}
        autoPlay
        muted
        loop
        playsInline
        ref={videoRef}
        // `auto`, ET C'EST UN CHANGEMENT. Tant qu'il n'y avait pas de rideau,
        // l'affiche tenait l'écran et rien de la première seconde ne dépendait
        // de la vidéo : la laisser se précipiter sur le réseau l'aurait mise
        // en concurrence avec la police et le CSS, qui décident de ce que le
        // visiteur voit.
        //
        // Le rideau renverse ce calcul. Il tient l'écran pendant 2,24 s, et à
        // la fin il COUPE sur la vidéo. Celle-ci n'est donc plus un décor qui
        // peut arriver en retard : c'est le plan sur lequel on atterrit, et il
        // doit être chargé et en mouvement à l'instant précis de la coupe.
        // Pendant ces 2,24 s il n'y a rien d'autre à afficher, donc rien à qui
        // disputer la bande passante.
        preload="auto"
        aria-hidden="true"
        // `intro-plan` : l'image monte en exposition et recule dans son cadre
        // DERRIÈRE le rideau d'ouverture. Elle est donc déjà éclairée et déjà
        // en mouvement quand celui-ci tombe — on n'atterrit pas sur une image
        // fixe. Voir `Ouverture.jsx` et `index.css`.
        className="intro-plan absolute inset-0 -z-10 h-full w-full object-cover"
      />

      {/* LA COUCHE DU FONDU. Elle vient APRÈS la vidéo et AVANT les deux
          voiles : tous trois sont au même plan (`-z-10`), donc c'est l'ordre
          du document qui les empile. Le flou porte ainsi sur l'image seule,
          et les voiles gardent leur densité pleine — un dégradé flouté
          perdrait précisément ce qui tient le texte lisible. */}
      <div
        aria-hidden="true"
        ref={fonduRef}
        className="hero-fondu pointer-events-none absolute inset-0 -z-10"
      />

      {/* Les deux voiles. Celui du haut dégage la barre de navigation, celui du
          bas tient l'accroche et le module de recherche. Ils sont écrits en
          valeurs fixes, et non en jetons de thème : ils assombrissent une
          photographie, et une photographie ne s'éclaircit pas parce qu'on est
          passé en mode jour. */}
      {/* LE VOILE DU HAUT PORTE MAINTENANT LE SLOGAN, et il a grandi pour ça.

          Il dégageait la barre de navigation sur 176 px, ce qui suffisait tant
          que le texte vivait en bas. Le slogan étant remonté au quart supérieur
          de l'écran, il se pose désormais sur une partie de l'image que rien
          n'assombrissait — façade claire, ciel. Le voile descend donc jusqu'à
          46 % de la hauteur, en s'effaçant progressivement : dense sous la
          barre, presque nul à mi-écran. L'image garde son milieu. */}
      {/* IL DESCEND PLUS BAS ET PÈSE PLUS LOURD SUR TÉLÉPHONE, PARCE QUE LE
          PLAN N'Y EST PLUS LE MÊME.

          Le film portrait est un parc en plein soleil : pierre blonde, ciel
          pâle, gravier clair. Là où le plan paysage laissait l'accroche à
          4,07 : 1 — déjà court —, celui-ci la descend à 2,93 : 1. Mesuré sur
          les 168 images, en recomposant les deux voiles au-dessus de chacune
          et en lisant le 95e centile de luminance sous la boîte du texte,
          dans une fenêtre de 390 × 844.

          Le voile passe donc à 58 svh et son point médian à 50 % de noir, ce
          qui remonte l'accroche à 5,40 : 1 et la barre de navigation de
          4,74 à 6,32. Le bouton, les onglets et le champ n'avaient pas
          besoin d'aide : ils vivent sous le voile du bas, qui les tient déjà
          entre 9,7 et 14,8 : 1.

          Au-delà du seuil, les valeurs d'origine reprennent à l'identique :
          c'est le plan paysage qui s'affiche, et il n'a rien demandé. */}
      <div
        aria-hidden="true"
        className="intro-voile pointer-events-none absolute inset-x-0 top-0 -z-10 h-[58svh] bg-gradient-to-b from-black/70 via-black/50 to-transparent md:h-[46svh] md:via-black/30"
      />
      {/* Le voile du bas est dense, et c'est mesuré : la photographie est
          claire dans sa moitié basse — façade blanche, ciel, eau — et l'accroche
          ivoire y disparaissait. Il couvre les deux tiers inférieurs, là où
          vient le texte, et laisse le haut de l'image intact. */}
      <div
        aria-hidden="true"
        className="intro-voile pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[72%] bg-gradient-to-t from-black/90 via-black/65 to-transparent"
      />

      {/*
        LA COMPOSITION EST CELLE DE LA RÉFÉRENCE, RELEVÉE À 1440 PX.

        Le slogan est en bas à gauche, aligné sur la marge de 32 px, en
        64 px / 73,6 px d'interligne / −3,2 px d'interlettrage — soit −0,05 em,
        repris tel quel : c'est lui qui fait tenir une serif de cette taille au
        lieu de la laisser s'étaler. La ligne descriptive est à droite, en
        sans-serif 20 px. Le bloc de recherche est AU CENTRE, et non en pleine
        largeur : deux onglets, puis un champ de 474 px dont le milieu tombe à
        celui de l'écran.

        LE TITRE DE NIVEAU 1 EST LA LIGNE DE DROITE, PAS LE SLOGAN — et c'est
        aussi ce que fait la référence. « L'immobilier, avec exigence et
        proximité » ne dit ni le métier, ni le lieu ; « Vente, location et
        estimation… à Diebling et dans toute la Moselle » dit les deux. Le
        slogan reste le plus gros élément à l'écran, mais en `<p>` : la taille
        est une affaire de composition, le niveau de titre une affaire de sens.
      */}
      {/* LE SLOGAN REMONTE AU QUART SUPÉRIEUR, LA VIDÉO PREND LE MILIEU.

          Il était en bas à gauche, juste au-dessus de la recherche : trois
          blocs empilés dans le tiers bas, et un plan de drone dont on ne voyait
          vraiment que le haut. Il se pose maintenant à 22-24 % de la hauteur de
          la fenêtre, c'est-à-dire à peine sous la barre, et plus rien ne se
          pose au centre.

          IL A ENSUITE ÉTÉ REDESCENDU ET RÉDUIT. Posé si haut et à quatre
          rem, il se lisait comme une affiche collée sur la vidéo plutôt que
          comme une accroche : il occupait le premier tiers à lui seul. Il
          passe à 28-30 % de la hauteur et son corps plafonne à 3,05 rem au
          lieu de 4 — assez pour rester le plus gros texte de l'écran, assez
          peu pour que le plan respire autour.

          La valeur est écrite en `max()` et non en pourcentage seul : sur une
          fenêtre basse, 24 svh tomberait DERRIÈRE la barre — 94 px sur grand
          écran, 72 px sur téléphone. Le plancher garantit l'écart quelle que
          soit la hauteur ; au-delà, c'est la proportion qui mène. */}
      <div className="container-large flex flex-1 flex-col pb-6 pt-[max(6rem,28svh)] sm:pb-9 lg:pt-[max(7.5rem,30svh)]">
        <motion.p
          {...apparait(0.05)}
          style={{ '--rang': 0 }}
          // L'ombre portée est la ceinture, le voile du haut étant la bretelle :
          // très diffuse et sans décalage, elle détache l'ivoire d'un fond clair
          // sans se lire comme une ombre.
          className="intro-trace-bas max-w-[18ch] font-display text-[length:clamp(1.95rem,3.5vw,3.05rem)] font-normal leading-[1.18] tracking-[-0.04em] text-[#F2EBDF] [text-shadow:0_2px_28px_rgba(0,0,0,0.5)]"
        >
          <span className="block">{t('accueil.accrocheA')}</span>
          <span className="block">{t('accueil.accrocheB')}</span>
        </motion.p>

        {/* ════════════════════════════════════════════════════════
            LE TITRE DE NIVEAU 1 RESTE, MAIS NE SE VOIT PLUS.

            « Vente, location et estimation de biens d'exception, à
            Diebling et dans toute la Moselle » occupait le bas droit de
            la vidéo. Retirée à l'écran, la phrase ne pouvait pas
            disparaître pour autant : c'est le SEUL `<h1>` de la page
            d'accueil, et c'est la seule ligne du site qui nomme à la fois
            le métier et le lieu. La supprimer, c'est livrer la page
            d'accueil sans titre à un moteur de recherche, et sans point
            d'entrée à un lecteur d'écran qui navigue par titres.

            Elle passe donc en `sr-only` : lue, indexée, invisible.
            L'accroche reste un `<p>` — la taille est une affaire de
            composition, le niveau de titre une affaire de sens, et ce
            n'est pas parce qu'on cache le titre qu'un slogan en devient
            un.

            Le bouton d'estimation, qui avait pris sa place en bas à droite,
            est depuis descendu au centre, au-dessus des onglets.
            ════════════════════════════════════════════════════════ */}
        <h1 className="sr-only">
          {t('accueil.sousTitreA')}
          {t('accueil.sousTitreEm')}
          {t('accueil.sousTitreB')}
        </h1>

        {/* ════════════════════════════════════════════════════════
            LE BAS DU HÉRO EST UNE SEULE COLONNE CENTRÉE.

            « Estimer mon bien » tenait le bas droit, avec une flèche, pendant
            que les onglets et le champ étaient centrés : deux axes dans le même
            écran. Le bouton rejoint l'axe des onglets et se place juste
            au-dessus d'eux — bouton, un peu d'air, onglets, champ.

            La flèche part avec le déplacement. Elle disait « ça continue à
            droite » dans une composition qui se lisait de gauche à droite ;
            au-dessus d'une colonne, elle ne désigne plus rien. Les classes
            `group/est` qui ne servaient qu'à son glissement partent avec elle.

            Le libellé passe en capitales avec un interlettrage ouvert : c'est
            ce qui distingue l'action des deux onglets, maintenant qu'ils
            partagent la même géométrie et le même axe. La géométrie, elle, ne
            change pas — 47 px, rayon 10, même verre.
            ════════════════════════════════════════════════════════ */}
        <motion.div {...apparait(0.3)} className="mt-auto flex flex-col items-center pt-10 sm:pt-14">
          <motion.div {...apparait(0.18)} style={{ '--rang': 1 }} className="intro-trace-bas">
            <Link
              to="/estimer"
              className="verre-liquide verre-liquide-or lueur-appel-fort inline-flex h-[47px] items-center rounded-[10px] px-6 text-[1rem] uppercase tracking-[0.08em] text-[#F9F2E9] transition-colors duration-300 ease-plan"
            >
              {t('entete.estimerMonBien')}
            </Link>
          </motion.div>

          <div className="mt-[1.125rem] w-full">
            <RechercheHero />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
