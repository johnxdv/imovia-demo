import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Heart, Instagram, Linkedin, Menu, X } from 'lucide-react'
import { secondaryNav } from '../../lib/nav'
import { useFavorites } from '../../lib/favorites'
import { useLangue } from '../../lib/langue'
import { SOMBRE, useSurfaceSousEntete } from '../../lib/useSurfaceSousEntete'
import { EASE } from '../../lib/motion'
import {
  budgetsLocation,
  budgetsVente,
  nombreLocation,
  nombreVente,
  typesLocation,
  typesVente,
} from '../../lib/sousMenus'
import {
  BANDES,
  communesAvecBiens,
  communesDeLaBande,
  nombreCommunes,
  villesHorsSecteur,
} from '../../lib/secteurGroupes'
import { COMMUNE_QUARTIERS, quartiersSarreguemines } from '../../data/quartiers'
import { photosAgence } from '../../data/photos'
import { agency } from '../../data/agency'
import { ThemeToggle } from '../ui/ThemeToggle'
import { SelecteurLangue } from '../ui/SelecteurLangue'
import logoUrl from '../../assets/logo.png'
import logoWebp from '../../assets/logo.webp'

/**
 * LES SOUS-MENUS SONT DES VUES SUR LE PORTEFEUILLE, PAS UNE ARBORESCENCE.
 *
 * Trois entrées de la barre en ouvrent un : Acheter, Louer, Vendre. Leur
 * contenu est calculé dans `src/lib/sousMenus.js` à partir des annonces
 * réellement diffusées — les types présents, les tranches de prix où il y a
 * quelque chose, les communes où il y a un bien. Une catégorie vide ne
 * s'affiche jamais, et aucune de ces entrées ne crée de route : elles mènent à
 * `/acheter` ou `/louer` avec les paramètres que la liste lit déjà.
 *
 * L'entrée principale reste cliquable. Un visiteur qui veut simplement « voir
 * les biens à vendre » clique sur « Acheter » et y arrive ; le panneau est un
 * raccourci pour celui qui sait déjà ce qu'il cherche, pas un péage.
 */
/**
 * ─── LES PHOTOGRAPHIES DES PANNEAUX ─────────────────────────────────────
 *
 * Elles viennent de `photosAgence` — les vues fournies par l'agence — et non
 * de `photosSecteur`, qui sert les communes et la page des crédits.
 *
 * UNE MÊME DESTINATION PORTE LA MÊME VUE. « Estimer mon bien » apparaît dans
 * deux panneaux, et montre la demeure dans les deux. C'est la seule règle qui
 * rende ces vignettes utiles : on finit par reconnaître la destination à son
 * image avant d'avoir lu l'intitulé, ce qu'une distribution au hasard
 * empêche définitivement.
 *
 * AUCUNE VUE N'EST RÉPÉTÉE À L'INTÉRIEUR D'UN MÊME PANNEAU — trois vignettes
 * côte à côte dont deux sont identiques se lisent comme une erreur de
 * chargement.
 */
const sousMenu = (t) => ({
  '/acheter': {
    intitule: t('menu.parCommune'),
    colonnes: [
      { titre: t('menu.parType'), entrees: typesVente },
      { titre: t('menu.parBudget'), entrees: budgetsVente },
    ],
    sortie: { label: t('menu.voirTout'), href: '/acheter' },
    cartes: [
      {
        photo: photosAgence.villageCanal,
        label: `${COMMUNE_QUARTIERS} — ${quartiersSarreguemines.length} ${t('menu.quartiersCourt')}`,
        href: '/quartiers-sarreguemines',
        grand: true,
      },
      { photo: photosAgence.sommetNuages, label: t('menu.toutLeSecteur'), href: '/acheter' },
      { photo: photosAgence.demeure, label: t('entete.estimerMonBien'), href: '/estimer' },
    ],
  },
  '/louer': {
    colonnes: [
      { titre: t('menu.parType'), entrees: typesLocation },
      { titre: t('menu.parBudget'), entrees: budgetsLocation },
    ],
    sortie: { label: t('menu.voirTout'), href: '/louer' },
    cartes: [
      { photo: photosAgence.villaPiscine, label: t('menu.toutesLocations'), href: '/louer', grand: true },
      { photo: photosAgence.maisonNuit, label: t('nav.favoris'), href: '/favoris' },
      { photo: photosAgence.etangAube, label: t('menu.contacter'), href: '/contact' },
    ],
  },
  '/vendre': {
    colonnes: [
      {
        titre: t('menu.vendre'),
        entrees: [
          { label: t('entete.estimerMonBien'), href: '/estimer' },
          { label: t('menu.accompagnement'), href: '/vendre' },
          { label: t('nav.espaceVendeur'), href: '/espace-vendeur' },
        ],
      },
    ],
    cartes: [
      { photo: photosAgence.demeure, label: t('entete.estimerMonBien'), href: '/estimer', grand: true },
      { photo: photosAgence.rocherChapelle, label: t('menu.accompagnement'), href: '/vendre' },
      { photo: photosAgence.villaPiscine, label: t('nav.espaceVendeur'), href: '/espace-vendeur' },
    ],
  },
  '/equipe': {
    colonnes: [
      {
        titre: t('menu.agence'),
        entrees: [
          { label: t('nav.equipe'), href: '/equipe' },
          { label: t('menu.rejoindre'), href: '/recrutement' },
          { label: t('menu.contacter'), href: '/contact' },
          { label: t('nav.journal'), href: '/blog' },
        ],
      },
    ],
    cartes: [
      { photo: photosAgence.etangAube, label: t('nav.equipe'), href: '/equipe', grand: true },
      { photo: photosAgence.villageCanal, label: t('nav.journal'), href: '/blog' },
      { photo: photosAgence.sommetNuages, label: t('menu.rejoindre'), href: '/recrutement' },
    ],
  },
})

/**
 * LES QUATRE ENTRÉES DE GAUCHE.
 *
 * La référence en aligne quatre — Acheter, Louer, À propos, Estimation — et
 * renvoie Journal et Contact à droite, après un filet. La barre d'IMMOVIA
 * reprend ce découpage : les quatre intentions à gauche, les deux
 * destinations de lecture à droite.
 *
 * Elle n'est plus dérivée de `primaryNav` par soustraction. Ce filtre laissait
 * passer « Contact » et « Recrutement », qui se retrouvaient à gauche ALORS
 * QUE Contact venait d'être posé à droite — la même destination deux fois dans
 * la même barre. `primaryNav` reste la table du plan du site et du volet
 * mobile ; la barre, elle, a ses propres entrées, parce qu'elle n'a pas le
 * même travail à faire.
 */
/**
 * LES QUATRE ENTRÉES, ET LA LIGNE DE PARTAGE.
 *
 * Les trois premières nomment une TRANSACTION — acheter, louer, vendre. La
 * quatrième nomme la MAISON. Ce n'est pas la même chose, et sur l'accueil la
 * barre le montre : les trois verbes restent à gauche, « L'agence » passe à
 * droite du logo, avec « Contact ».
 *
 * Trois éléments de même nature à gauche, trois de même nature à droite, le
 * logo entre les deux : la barre se lit alors comme une balance. À quatre
 * contre deux, elle penchait.
 *
 * Dès qu'on quitte la vidéo, les quatre se regroupent à gauche. Sur une page
 * intérieure, la barre doit tenir le moins de place possible — ce n'est plus
 * un décor, c'est un outil.
 */
const navTransaction = [
  { to: '/acheter', cle: 'nav.acheter' },
  { to: '/louer', cle: 'nav.louer' },
  { to: '/vendre', cle: 'nav.vendre' },
]

const navAgence = { to: '/equipe', cle: 'menu.agence' }

const navBarre = [...navTransaction, navAgence]

const CLE_NAV = Object.fromEntries(navBarre.map((i) => [i.to, i.cle]))

const ICONES_RESEAU = { Instagram, LinkedIn: Linkedin }

/**
 * UNE ENTRÉE DE LA BARRE — lien, panneau déroulant, soulignement.
 *
 * Extraite parce qu'elle est désormais rendue à DEUX ENDROITS : dans le
 * groupe de gauche, et — sur la vidéo d'accueil — dans celui de droite pour
 * « L'agence ». L'écrire deux fois aurait garanti que les deux versions
 * divergent au premier réglage.
 *
 * Le survol ouvre le panneau quand il y en a un, et le FOCUS aussi : au
 * clavier, on doit pouvoir atteindre le contenu d'un menu sans souris.
 * `annulerFermeture` arrête la fermeture différée déclenchée en quittant la
 * barre — sans elle, traverser un trou de deux pixels entre deux entrées
 * refermerait le panneau sous le curseur.
 */
function EntreeBarre({ item, rang, t, panneaux, panneau, setPanneau, annulerFermeture, encreSombre }) {
  // `panneaux` est passé en argument et non lu d'une constante de module :
  // la table des panneaux est construite à partir de `t`, donc elle dépend de
  // la langue et ne peut pas vivre hors du composant.
  const aUnPanneau = Boolean(panneaux[item.to])
  const label = CLE_NAV[item.to] ? t(CLE_NAV[item.to]) : item.label

  return (
    <div
      className="intro-trace-haut"
      style={{ '--rang': rang }}
      onMouseEnter={() => {
        annulerFermeture()
        setPanneau(aUnPanneau ? item.to : null)
      }}
    >
      <NavLink
        to={item.to}
        end={item.end}
        onFocus={() => setPanneau(aUnPanneau ? item.to : null)}
        aria-expanded={aUnPanneau ? panneau === item.to : undefined}
        className={({ isActive }) =>
          [
            'relative inline-flex items-center gap-1.5 whitespace-nowrap py-1 text-[0.95rem]',
            // Courbe relevée chez la référence : color .35s
            // cubic-bezier(.32,.72,0,1).
            'transition-colors duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)]',
            'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left',
            'after:scale-x-0 after:bg-brass after:transition-transform after:duration-300 after:ease-plan',
            'hover:after:scale-x-100',
            isActive || panneau === item.to
              ? `after:scale-x-100 ${encreSombre ? 'text-brass' : 'text-[#C9A66B]'}`
              : encreSombre
                ? 'text-stone/80 hover:text-stone'
                : 'text-[#F2EBDF]/85 hover:text-[#F2EBDF]',
          ].join(' ')
        }
      >
        {label}
        {aUnPanneau ? (
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-300 ease-plan ${
              panneau === item.to ? 'rotate-180' : ''
            }`}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        ) : null}
      </NavLink>
    </div>
  )
}

function Wordmark({ onClick, surFond }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="group relative z-10 inline-flex items-center"
      aria-label={`${agency.name} — accueil`}
    >
      <picture>
        <source type="image/webp" srcSet={logoWebp} />
        <img
          src={logoUrl}
          alt={agency.name}
          width={520}
          height={84}
          className={`h-7 w-auto shrink-0 ${surFond ? 'logo-adapte' : ''}`}
        />
      </picture>
    </Link>
  )
}

/** Une entrée de sous-menu : libellé, et le nombre de biens quand il existe. */
function EntreeSousMenu({ entree, onNavigate }) {
  return (
    <li>
      <Link
        to={entree.href}
        onClick={onNavigate}
        className="group/e flex items-baseline justify-between gap-4 py-1.5 text-[0.95rem] text-[#F9F2E9]/75 transition-colors duration-200 ease-plan hover:text-[#F9F2E9]"
      >
        <span>{entree.label}</span>
        {typeof entree.biens === 'number' ? (
          <span className="font-mono text-[0.7rem] text-[#F9F2E9]/40 transition-colors group-hover/e:text-[#C9A66B]">
            {entree.biens}
          </span>
        ) : null}
      </Link>
    </li>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  // Le sous-menu ouvert, désigné par la route de son entrée — `null` si aucun.
  const [panneau, setPanneau] = useState(null)
  const { count } = useFavorites()
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const { t } = useLangue()

  const barreRef = useRef(null)
  const fermetureRef = useRef(null)
  const PANNEAUX = sousMenu(t)

  // Ferme tout à chaque navigation.
  useEffect(() => {
    setOpen(false)
    setPanneau(null)
  }, [pathname])

  // Verrouille le défilement de la page quand le volet mobile est ouvert.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  /**
   * FERMETURE DIFFÉRÉE DU SOUS-MENU.
   *
   * Entre le bouton et son panneau, le curseur traverse quelques pixels où il
   * n'est ni sur l'un ni sur l'autre. Une fermeture immédiate au `mouseleave`
   * ferait disparaître le panneau pendant ce trajet — le défaut classique des
   * menus déroulants. Un délai de 140 ms suffit : assez pour couvrir le
   * trajet, trop court pour qu'un panneau reste ouvert par accident.
   */
  const programmerFermeture = useCallback(() => {
    clearTimeout(fermetureRef.current)
    fermetureRef.current = setTimeout(() => setPanneau(null), 140)
  }, [])

  const annulerFermeture = useCallback(() => clearTimeout(fermetureRef.current), [])

  useEffect(() => () => clearTimeout(fermetureRef.current), [])

  // Échap ferme le sous-menu, et le clic hors de la barre aussi.
  useEffect(() => {
    if (!panneau) return undefined
    const surTouche = (e) => {
      if (e.key === 'Escape') setPanneau(null)
    }
    const surClic = (e) => {
      if (barreRef.current && !barreRef.current.contains(e.target)) setPanneau(null)
    }
    document.addEventListener('keydown', surTouche)
    document.addEventListener('pointerdown', surClic)
    return () => {
      document.removeEventListener('keydown', surTouche)
      document.removeEventListener('pointerdown', surClic)
    }
  }, [panneau])

  /**
   * LA BARRE N'A PLUS DE FOND DU TOUT.
   *
   * Elle en avait un : pleine et floutée dès qu'on quittait la photographie
   * d'accueil, une bande ivoire en travers du haut de l'écran. J'ai mesuré la
   * référence sur toute la hauteur de sa page — dix-sept relevés — en
   * m'attendant à trouver un fond translucide qui apparaît par endroits. Il
   * n'y en a aucun : la couche de fond de leur barre reste à `opacity: 0` du
   * premier au dernier pixel, et il n'y a pas de `mix-blend-mode`.
   *
   * Leur barre est transparente en permanence. La page passe librement
   * derrière elle, et SEULE L'ENCRE CHANGE — claire sur une surface sombre,
   * sombre sur une surface claire — avec une transition de 0,35 s sur la
   * couleur, courbe relevée chez eux.
   *
   * C'est plus exigeant qu'une barre pleine : il faut que chaque surface du
   * site supporte un texte sans support. C'est aussi ce qui fait tout l'effet
   * — pas de bandeau, pas de filet, pas de flou, rien qu'un texte qui flotte.
   *
   * `useSurfaceSousEntete` dit ce qui passe dessous ; le menu ouvert force
   * l'encre claire, parce que son panneau est brun.
   */
  /**
   * « ESTIMER MON BIEN » N'EST PAS À DEUX ENDROITS À LA FOIS.
   *
   * Sur l'accueil, tant qu'on est devant la vidéo, le bouton vit AU MILIEU
   * DU PLAN — grand, doré, avec sa lueur qui respire (voir `Hero`). Le
   * mettre en même temps en haut à droite de la barre aurait fait deux
   * appels identiques dans le même écran, dont le plus petit aurait gagné :
   * c'est celui qu'on voit en premier, et il désamorce l'autre.
   *
   * Dès qu'on descend sous la vidéo, le grand bouton sort de l'écran et
   * celui de la barre prend le relais. On n'est jamais sans, on n'en a
   * jamais deux.
   *
   * ─── POURQUOI UNE MESURE ET PAS UN OBSERVATEUR ────────────────────────
   *
   * Le hero fait une hauteur d'écran. La barre en couvre 94 px, et on veut
   * que la bascule ait lieu un peu AVANT que le bouton du plan ne
   * disparaisse — sans quoi il y aurait un moment sans aucun des deux. Un
   * `IntersectionObserver` sur le hero aurait basculé exactement au bord ;
   * ici on choisit le point.
   */
  const [heroVisible, setHeroVisible] = useState(pathname === '/')

  useEffect(() => {
    if (pathname !== '/') {
      setHeroVisible(false)
      return undefined
    }
    const relire = () => setHeroVisible(window.scrollY < window.innerHeight - 180)
    relire()
    window.addEventListener('scroll', relire, { passive: true })
    window.addEventListener('resize', relire)
    return () => {
      window.removeEventListener('scroll', relire)
      window.removeEventListener('resize', relire)
    }
  }, [pathname])

  /**
   * LA PAGE A-T-ELLE BOUGÉ ?
   *
   * C'est la seule condition du fond flou. Pas `heroVisible`, qui ne vaut
   * que sur l'accueil : une page intérieure défile elle aussi sous la barre,
   * et c'est là que le besoin est le plus net — un tableau de biens, des
   * photographies, des aplats clairs et sombres qui se succèdent.
   *
   * Le seuil est à huit pixels et non à zéro : sur iOS, un rebond d'élastique
   * en haut de page renvoie des valeurs négatives puis positives, et un seuil
   * à zéro ferait clignoter le fond au moindre frôlement.
   */
  const [defile, setDefile] = useState(false)

  useEffect(() => {
    const relire = () => setDefile(window.scrollY > 8)
    relire()
    window.addEventListener('scroll', relire, { passive: true })
    return () => window.removeEventListener('scroll', relire)
  }, [pathname])

  const surfaceSombre = useSurfaceSousEntete(pathname) === SOMBRE
  const menuOuvert = Boolean(panneau)
  // L'encre est sombre quand la surface dessous est claire. Le menu ouvert
  // et le volet mobile imposent l'encre claire : leurs fonds sont sombres.
  const encreSombre = !surfaceSombre && !menuOuvert && !open

  const linkVariants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <>
      {/*
        L'EN-TÊTE, À LA GÉOMÉTRIE RELEVÉE SUR LA RÉFÉRENCE.
        Mesurée à 1440 px : barre fixe de 94 px, marges de 32 px, navigation
        qui commence à 32, logo dont le centre tombe à 720 — le milieu exact
        de l'écran —, et groupe de droite qui part de 1028.

        `container-large` donne 1 376 px à cette largeur, soit très exactement
        la leur ; `container-page` aurait plafonné à 1 320 et décalé tout le
        monde vers l'intérieur.

        LES DEUX GROUPES SE TIENNENT PRÈS DU LOGO, ET NON AUX BORDS. Ils
        étaient calés sur les marges, le logo seul au centre : trois îlots
        séparés par deux grands vides, et un logo qui ne se rattachait à rien.
        Le groupe de gauche s'aligne donc vers lui (`justify-end`), celui de
        droite part de lui (`justify-start`), et chacun garde 2,5 à 3,5 rem
        d'écart — assez pour que le logo respire, trop peu pour qu'il dérive.

        UNE GRILLE EN TROIS COLONNES, ET PAS LEUR `space-between`. Chez eux,
        les deux groupes pèsent le même poids, et répartir l'espace suffit à
        poser le logo au milieu. IMMOVIA garde son bouton « Estimer mon bien »
        à droite : avec `space-between`, ce bouton pousserait le logo hors du
        centre. Les colonnes `1fr auto 1fr` tiennent le logo au milieu quoi
        qu'il arrive de part et d'autre — c'est leur RÉSULTAT qui est reproduit,
        pas la mécanique qui ne tient que chez eux.
      */}
      <header
        ref={barreRef}
        onMouseLeave={programmerFermeture}
        // L'en-tête lui-même reste sans fond : le voile flou est une couche
        // séparée, juste au-dessus (voir plus bas). Il ne doit RIEN porter
        // qui crée un bloc conteneur, sous peine d'emporter les panneaux.
        className="fixed inset-x-0 top-0 z-50 bg-transparent"
      >
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-brass focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-sur-or"
        >
          Aller au contenu
        </a>

        {/*
          LE FOND FLOU, SUR SA PROPRE COUCHE ET PAS SUR L'EN-TÊTE.

          ─── POURQUOI IL EXISTE ───────────────────────────────────────

          La barre n'avait jamais de fond : rien qu'une encre qui basculait
          du brun à l'ivoire selon la surface qui passait dessous. C'est élégant
          tant que chaque surface a été pensée pour porter un texte nu — et le
          site en a maintenant trop pour que ce soit vrai partout. Une
          photographie dont le haut est clair à gauche et sombre à droite ne
          peut recevoir aucune encre unique.

          ─── POURQUOI IL N'EST PAS POSÉ SUR LE `<header>` ─────────────

          Un `backdrop-filter` crée un bloc conteneur pour tout descendant en
          `position: fixed`. Posé sur l'en-tête, il emporterait avec lui tout
          ce qui s'y ancre, à commencer par les panneaux déroulants, qui se
          repositionneraient sur la barre au lieu de la fenêtre. La couche est
          donc une SŒUR du contenu : elle couvre la hauteur de la barre, et
          rien d'autre — surtout pas la zone du panneau, qui descend sous elle.

          ─── LA TEINTE SUIT L'ENCRE, PAS LA SURFACE ───────────────────

          `encreSombre` porte déjà l'arbitrage complet — surface claire, mais
          aussi menu ouvert et volet mobile, qui imposent l'encre claire. En
          accrochant le voile à cette même valeur, le contraste est garanti par
          construction dans les quatre cas : voile clair sous encre sombre,
          voile sombre sous encre ivoire, de jour comme de nuit.
        */}
        <div
          aria-hidden="true"
          className={[
            'pointer-events-none absolute inset-x-0 top-0 h-[72px] lg:h-[94px]',
            'backdrop-blur-[16px] backdrop-saturate-[1.4]',
            encreSombre ? 'bg-fond/70' : 'bg-black/40',
            reduce ? '' : 'transition-opacity duration-300 ease-plan',
            defile ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        />

        <div className="container-large">
          <div className="relative z-10 grid h-[72px] grid-cols-[auto_1fr_auto] items-center gap-4 lg:h-[94px] lg:grid-cols-[1fr_auto_1fr]">
            {/* ---- Gauche : les transactions ---------------------------
                Sur la vidéo, « L'agence » n'est pas ici : elle est passée de
                l'autre côté du logo (voir `navAgence` plus haut). Les gabarits
                d'écart sont plus larges aussi — le hero a de la place, et une
                barre qui respire sur une image de drone n'est pas la même
                chose qu'une barre posée sur un tableau de biens. */}
            <nav
              aria-label="Navigation principale"
              className={`hidden items-center lg:flex lg:justify-end lg:pr-10 xl:pr-14 ${
                // LES ENTRÉES SE TIENNENT, LE LOGO RESPIRE.
                //
                // J'avais réparti les trois verbes sur toute la colonne
                // (`justify-between`) pour obtenir une barre symétrique : elle
                // l'était, au pixel. Mais la symétrie se payait d'un
                // délitement — deux cent cinquante pixels entre « Acheter » et
                // « Louer », et « Vendre » qui venait frôler le logo. Trois
                // mots espacés de la sorte ne forment plus un groupe, et le
                // logo n'avait plus de marge à lui.
                //
                // Les entrées sont donc regroupées, écart serré, calées sur la
                // marge de gauche. Le vide qui reste est celui du logo, et il
                // n'appartient qu'à lui.
                // LES ÉCARTS S'OUVRENT, PAR PALIER ET PAS D'UN BLOC.
                //
                // À 1024 px la barre est au plus serré : hors héro elle porte
                // quatre entrées ET le bouton doré, et un écart de moitié plus
                // large la ferait déborder. L'ouverture est donc modérée à
                // `lg`, franche à partir de `xl`, où la place existe.
                heroVisible
                  ? 'gap-8 lg:gap-12 xl:gap-16'
                  : 'gap-10 lg:gap-11 xl:gap-[6rem] 2xl:gap-[7.5rem]'
              }`}
            >
              {(heroVisible ? navTransaction : navBarre).map((item, i) => (
                <EntreeBarre
                  key={item.to}
                  item={item}
                  rang={i}
                  t={t}
                  panneaux={PANNEAUX}
                  panneau={panneau}
                  setPanneau={setPanneau}
                  annulerFermeture={annulerFermeture}
                  encreSombre={encreSombre}
                />
              ))}
            </nav>

            {/* ---- Centre : le logo --------------------------------------
                Il passe à gauche sous le gabarit ordinateur : au téléphone, la
                navigation disparaît et il ne reste rien à sa gauche pour le
                tenir au milieu. */}
            <div className="intro-trace-haut justify-self-start lg:justify-self-center" style={{ '--rang': 4 }}>
              <Wordmark onClick={() => setOpen(false)} surFond={encreSombre} />
            </div>

            {/* ---- Droite : l'agence, le contact, les réglages ----------

                SUR LA VIDÉO, « L'agence » rejoint ce groupe : les trois
                verbes restent ensemble à gauche, le reste est ici. Le groupe
                se tasse contre le bord droit dans les deux cas — c'est ce qui
                dégage le milieu, et le milieu est au logo.

                L'écart est un peu plus large sur la vidéo qu'ailleurs : cinq
                entrées serrées sur une photographie font un pâté ; sur une
                page de contenu, elles font une barre d'outils, ce qui est très
                bien. */}
            <div
              className={`intro-trace-haut flex items-center justify-end lg:justify-start lg:pl-10 xl:pl-14 ${
                heroVisible
                  ? 'gap-5 sm:gap-7 lg:gap-9 xl:gap-11'
                  : 'gap-3 sm:gap-5 lg:gap-7 xl:gap-9'
              }`}
              style={{ '--rang': 5 }}
            >
              {/* « L'agence », à droite du logo — mais seulement sur la
                  vidéo. Rendue ici plutôt que déplacée par CSS : l'ordre du
                  DOM est l'ordre de tabulation, et un lien qui se lirait au
                  clavier à gauche alors qu'il s'affiche à droite est
                  exactement le genre de piège qu'on ne voit jamais à l'œil. */}
              {heroVisible ? (
                <nav aria-label="L’agence" className="hidden lg:block">
                  <EntreeBarre
                    item={navAgence}
                    rang={3}
                    t={t}
                    panneaux={PANNEAUX}
                    panneau={panneau}
                    setPanneau={setPanneau}
                    annulerFermeture={annulerFermeture}
                    encreSombre={encreSombre}
                  />
                </nav>
              ) : null}

              {/* LE JOURNAL ET LES FAVORIS ONT QUITTÉ LA BARRE.
                  Le journal reste atteignable depuis le panneau « L'agence »
                  et le pied de page ; les favoris depuis le volet mobile et le
                  pied de page. Aucune destination n'est perdue — c'est leur
                  mise en avant qui l'est, et elle ne se justifiait pas : un
                  cœur vide occupe la même place qu'un cœur plein, pour ne rien
                  dire tant que le visiteur n'a rien retenu.

                  Ce qui reste à droite est ce qui sert à TOUT LE MONDE,
                  TOUT LE TEMPS : contact, réglages, et l'action principale. */}
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  [
                    'hidden whitespace-nowrap text-[0.95rem] transition-colors duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)] lg:inline',
                    isActive
                      ? encreSombre
                        ? 'text-brass'
                        : 'text-[#C9A66B]'
                      : encreSombre
                        ? 'text-stone/80 hover:text-stone'
                        : 'text-[#F2EBDF]/85 hover:text-[#F2EBDF]',
                  ].join(' ')
                }
              >
                {t('nav.contact')}
              </NavLink>

              <span
                aria-hidden="true"
                className={`hidden h-5 w-px lg:block ${encreSombre ? 'bg-ink/15' : 'bg-[#F2EBDF]/25'}`}
              />

              <ThemeToggle surPhoto={!encreSombre} />
              <SelecteurLangue className="hidden sm:flex" surPhoto={!encreSombre} />

              {/* « Estimer mon bien » reste : c'est l'entrée du tunnel
                  d'estimation, et la référence n'a pas d'équivalent à préserver
                  — chez elle, « Estimation » n'est qu'un lien de navigation.

                  Il s'efface tant que la vidéo d'accueil tient l'écran : le
                  grand bouton posé au milieu du plan dit déjà la même chose,
                  en plus fort. Voir `heroVisible` plus haut.

                  L'effacement est une OPACITÉ accompagnée de
                  `pointer-events`, pas un démontage : retirer le bouton du
                  DOM ferait sauter la grille de la barre à chaque bascule,
                  et le logo, qui tient le milieu, tremblerait. */}
              <Link
                to="/estimer"
                tabIndex={heroVisible ? -1 : undefined}
                aria-hidden={heroVisible || undefined}
                className={[
                  'group/est items-center gap-2 rounded-[4px] bg-brass px-5 py-2.5 text-[0.85rem] text-sur-or',
                  'transition-[opacity,transform,background-color] duration-500 ease-plan hover:bg-brass/90',
                  // Sur la vidéo il sort DE LA MISE EN PAGE, et pas seulement
                  // de la vue : laissé en `opacity-0`, il occupait encore sa
                  // largeur et poussait tout le groupe de droite vers le
                  // logo, jusqu'à coller « L'agence » contre lui.
                  //
                  // Le logo, lui, ne bouge pas pour autant : la grille est en
                  // `1fr auto 1fr`, et deux colonnes souples restent égales
                  // quoi qu'on mette dedans.
                  heroVisible ? 'hidden' : 'hidden opacity-100 md:inline-flex',
                ].join(' ')}
              >
                {t('entete.estimerMonBien')}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/est:translate-x-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </Link>

              {/* Le volet n'existe plus que sous le gabarit ordinateur : la
                  référence n'a pas de bouton « Menu » sur grand écran, tout y
                  passe par les panneaux déroulants. */}
              <button
                type="button"
                onClick={() => {
                  setPanneau(null)
                  setOpen((v) => !v)
                }}
                className={[
                  'relative z-10 -m-2 inline-flex touch-manipulation items-center gap-2.5 p-2 lg:hidden',
                  'transition-colors hover:text-brass',
                  encreSombre ? 'text-stone' : 'text-[#F2EBDF]',
                ].join(' ')}
                aria-expanded={open}
                aria-controls="menu-principal"
              >
                <span className="sr-only">{open ? t('entete.fermer') : t('entete.menu')}</span>
                {open ? (
                  <X className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/*
          LE PANNEAU DÉROULANT, À LA MATIÈRE DE LA RÉFÉRENCE.

          Relevé à 1440 px : un pavé de 1 376 × 640 px posé juste sous la barre
          de 94, aux marges de 32, au rayon de 8 px, et surtout D'UNE AUTRE
          COULEUR QUE LA PAGE. C'est ce basculement qui fait l'effet : le menu
          n'est pas un volet de plus sur le fond du site, c'est un autre lieu,
          et on voit qu'on y est entré avant d'avoir lu un seul mot.

          LA COULEUR EST CELLE DE LA MAISON, PAS CELLE DU RELEVÉ. Chez eux
          c'est un brun profond, `#320603` ; c'était la valeur ici aussi, et
          c'était la dernière surface du site à ne pas parler la langue des
          autres. Le panneau porte maintenant `fond-nuit` — le bleu nuit et
          ses halos d'or dilués, exactement l'aplat des communes, des réseaux,
          de l'équipe et du pied de page. Le basculement de couleur reste
          entier, puisque la page, elle, est ivoire.

          À droite, une mosaïque de cartes photographiques occupant 510 px de
          large — chez eux les réseaux, le journal, le recrutement. Ici ce sont
          des vues du secteur, et elles mènent où le menu promet.

          LA DESCENTE EST UN DÉPLIAGE, PAS UN GLISSEMENT. Le panneau ne descend
          pas depuis le haut en translation : il s'ouvre en hauteur, de zéro à
          sa taille, comme un store. `grid-template-rows` de 0fr à 1fr fait
          cela sans qu'on ait à mesurer sa hauteur — et elle change d'un menu à
          l'autre.
        */}
        <AnimatePresence>
          {panneau && PANNEAUX[panneau] ? (
            <motion.div
              key={panneau}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              onMouseEnter={annulerFermeture}
              className="absolute inset-x-0 top-full hidden px-5 sm:px-8 lg:block"
            >
              <motion.div
                initial={reduce ? { opacity: 0 } : { gridTemplateRows: '0fr' }}
                animate={reduce ? { opacity: 1 } : { gridTemplateRows: '1fr' }}
                exit={reduce ? { opacity: 0 } : { gridTemplateRows: '0fr' }}
                transition={{ duration: 0.42, ease: EASE }}
                className="fond-nuit grid overflow-hidden rounded-b-[8px] text-[#F9F2E9]"
              >
                <div className="min-h-0">
                  <div className="flex gap-10 p-8">
                    {/* ---- La colonne de gauche : les listes ------------- */}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex flex-1 flex-wrap gap-x-14 gap-y-8">
                        {PANNEAUX[panneau].colonnes.map((colonne) => (
                          <div key={colonne.titre} className="min-w-[13rem]">
                            <p className="mb-5 inline-flex items-center gap-2.5 font-sans text-[0.75rem] uppercase tracking-[0.1em] text-[#F9F2E9]/55 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-[#C9A66B] before:content-['']">
                              {colonne.titre}
                            </p>
                            <ul className="space-y-1">
                              {colonne.entrees.map((entree) => (
                                <EntreeSousMenu
                                  key={entree.href + entree.label}
                                  entree={entree}
                                  onNavigate={() => setPanneau(null)}
                                />
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* Le filet, puis la sortie et les réseaux — la bande
                          basse de leur panneau. */}
                      <div className="mt-8 border-t border-[#F9F2E9]/15 pt-6">
                        {PANNEAUX[panneau].sortie ? (
                          <Link
                            to={PANNEAUX[panneau].sortie.href}
                            onClick={() => setPanneau(null)}
                            className="group/s flex w-fit items-center gap-2 font-display text-[1.25rem] tracking-[-0.02em] text-[#F9F2E9] transition-colors hover:text-[#C9A66B]"
                          >
                            {PANNEAUX[panneau].sortie.label}
                            <ArrowRight
                              className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/s:translate-x-1"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </Link>
                        ) : null}

                        {/* Bloc à part : un `inline-flex` placé juste après
                            le lien de sortie restait sur sa ligne. */}
                        <p className="mt-7 flex items-center gap-2.5 font-sans text-[0.72rem] uppercase tracking-[0.1em] text-[#F9F2E9]/55 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-[#C9A66B] before:content-['']">
                          {t('menu.nosReseaux')}
                        </p>
                        <ul className="mt-3 flex flex-wrap items-center gap-x-7 gap-y-2">
                          {agency.social.map((reseau) => (
                            <li key={reseau.label}>
                              <a
                                href={reseau.href}
                                target="_blank"
                                rel="noreferrer noopener"
                                className="inline-flex items-center gap-2 text-[0.9rem] text-[#F9F2E9]/75 transition-colors hover:text-[#F9F2E9]"
                              >
                                {ICONES_RESEAU[reseau.label] ? (
                                  (() => {
                                    const Icone = ICONES_RESEAU[reseau.label]
                                    return <Icone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                                  })()
                                ) : null}
                                {reseau.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* ---- La mosaïque de cartes, à droite ---------------
                        Une grande à gauche sur deux rangées, deux petites
                        empilées à droite : leur découpage exact. */}
                    <div className="relative h-[420px] w-[510px] shrink-0">
                      {/* ════════════════════════════════════════════════════
                          LA LUEUR D'OR DERRIÈRE LA MOSAÏQUE.

                          Un halo doré posé SOUS les quatre cartes et débordant
                          de 40 px tout autour. Les photographies sont des
                          rectangles nets sur un aplat uni : sans rien derrière,
                          elles flottaient. Le halo leur donne un appui, et
                          c'est le même or que partout — celui du « VIA » du
                          logo, celui des halos de `fond-nuit`, celui du
                          dégradé du pied de page.

                          Il est radial et non linéaire, pour la même raison
                          que dans le pied de page : un dégradé linéaire a un
                          sens de lecture, donc on le lit ; un halo n'en a pas,
                          donc on le sent sans le voir.

                          `-z-10` le met sous les cartes sans toucher à leur
                          empilement entre elles, et le débordement négatif
                          sort de la grille — c'est pour cela que la grille est
                          devenue un enfant plutôt que ce conteneur.
                          ════════════════════════════════════════════════════ */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(60%_55%_at_50%_45%,rgba(201,166,107,0.22)_0%,rgba(201,166,107,0.08)_45%,transparent_72%)]"
                      />

                      <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-4">
                      {PANNEAUX[panneau].cartes?.map((carte) => (
                        <Link
                          key={carte.href + carte.label}
                          to={carte.href}
                          onClick={() => setPanneau(null)}
                          className={`group/c relative overflow-hidden rounded-[4px] ${
                            carte.grand ? 'row-span-2' : ''
                          }`}
                        >
                          <img
                            src={carte.photo.src}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-plan group-hover/c:scale-[1.05]"
                          />
                          {/* Le voile est en noir littéral : il assombrit une
                              photographie, et une photographie ne s'éclaircit
                              pas parce qu'on est passé en mode jour. */}
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                          />
                          <span className="relative flex h-full items-end p-4">
                            <span className="inline-flex items-center gap-1.5 text-[0.92rem] text-white">
                              {carte.label}
                              <ArrowRight
                                className="h-3.5 w-3.5 transition-transform duration-300 ease-plan group-hover/c:translate-x-1"
                                strokeWidth={1.7}
                                aria-hidden="true"
                              />
                            </span>
                          </span>
                        </Link>
                      ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      {/* LE VOILE.
          Il n'appartient pas à l'en-tête : il doit couvrir toute la page, et
          un enfant de la barre serait rogné par elle. Posé en frère, en
          `fixed`, sous la barre (z-40) et au-dessus du contenu. Il ferme le
          menu au clic — le geste attendu quand on vise « ailleurs ». */}
      <AnimatePresence>
        {panneau ? (
          <motion.div
            key="voile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            onClick={() => setPanneau(null)}
            aria-hidden="true"
            className="fixed inset-0 z-40 hidden bg-black/55 lg:block"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-principal"
            key="overlay"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="fixed inset-0 z-40 bg-ink"
          >
            <motion.div
              initial="hidden"
              animate="show"
              exit="hidden"
              transition={{ staggerChildren: 0.035, delayChildren: 0.05 }}
              className="h-full overflow-y-auto pb-16 pt-28"
            >
              <div className="container-large">
                <div className="grid grid-cols-1 gap-x-10 gap-y-12 lg:grid-cols-12 lg:gap-x-16">
                  {[
                    {
                      titre: t('menu.acheterLouer'),
                      liens: [
                        { to: '/acheter', label: `${t('menu.biensVente')} (${nombreVente})` },
                        { to: '/louer', label: `${t('menu.biensLocation')} (${nombreLocation})` },
                        { to: '/favoris', label: t('nav.favoris') },
                      ],
                    },
                    {
                      titre: t('menu.vendre'),
                      liens: [
                        { to: '/estimer', label: t('entete.estimerMonBien') },
                        { to: '/vendre', label: t('menu.accompagnement') },
                        { to: '/espace-vendeur', label: t('nav.espaceVendeur') },
                      ],
                    },
                    {
                      titre: t('menu.agence'),
                      liens: [
                        { to: '/equipe', label: t('nav.equipe') },
                        { to: '/blog', label: t('nav.journal') },
                        { to: '/recrutement', label: t('menu.rejoindre') },
                        { to: '/contact', label: t('menu.contacter') },
                      ],
                    },
                  ].map((colonne) => (
                    <motion.nav
                      key={colonne.titre}
                      variants={linkVariants}
                      transition={{ ease: EASE }}
                      aria-label={colonne.titre}
                      className="lg:col-span-3"
                    >
                      <h2 className="font-sans text-[0.68rem] uppercase tracking-[0.12em] text-ink/40">
                        {colonne.titre}
                      </h2>
                      <ul className="mt-6 space-y-3.5">
                        {colonne.liens.map((lien) => (
                          <li key={lien.to}>
                            <NavLink
                              to={lien.to}
                              className={({ isActive }) =>
                                [
                                  'font-display text-[clamp(1.35rem,2.1vw,1.75rem)] font-normal tracking-[-0.03em]',
                                  'transition-colors duration-300',
                                  isActive ? 'text-brass' : 'text-ink hover:text-brass',
                                ].join(' ')
                              }
                            >
                              {lien.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </motion.nav>
                  ))}

                  {/* LE SECTEUR, PAR DISTANCE.
                      Les communes où il y a un bien en premier, parce que c'est
                      la seule liste qui mène à des annonces. Le reste du
                      secteur suit, par bandes de distance, et seules les
                      communes qui ont quelque chose à montrer sont des liens —
                      voir `src/lib/secteurGroupes.js`. */}
                  <motion.nav
                    variants={linkVariants}
                    transition={{ ease: EASE }}
                    aria-label={t('menu.communes')}
                    className="lg:col-span-3"
                  >
                    <h2 className="font-sans text-[0.68rem] uppercase tracking-[0.12em] text-ink/40">
                      {t('menu.communes')}
                    </h2>
                    <ul className="mt-6 space-y-2">
                      {communesAvecBiens.concat(villesHorsSecteur).map((commune) => (
                        <li key={commune.nom}>
                          <Link
                            to={commune.href}
                            className="group/c flex items-baseline justify-between gap-3 text-[0.95rem] text-ink/70 transition-colors hover:text-brass"
                          >
                            {commune.nom}
                            <span className="font-mono text-[0.68rem] text-ink/35 group-hover/c:text-brass/70">
                              {commune.biens}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/quartiers-sarreguemines"
                      className="mt-6 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-brass transition-colors hover:text-brass/75"
                    >
                      {t('menu.quartiers')}
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                    </Link>
                  </motion.nav>
                </div>

                {/* Tout le secteur, replié en bas du volet — cent onze communes
                    ne peuvent pas occuper le haut d'un menu, mais elles doivent
                    rester atteignables. */}
                <motion.div variants={linkVariants} transition={{ ease: EASE }} className="mt-14">
                  <details className="group/d border-t border-ink/10 pt-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                      <span className="font-sans text-[0.68rem] uppercase tracking-[0.12em] text-ink/40">
                        {t('menu.secteur')} — {nombreCommunes} communes
                      </span>
                      <ChevronDown
                        className="h-4 w-4 text-ink/40 transition-transform duration-300 ease-plan group-open/d:rotate-180"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </summary>

                    <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-3">
                      {BANDES.map((bande) => (
                        <div key={bande.cle}>
                          <h3 className="font-mono text-[0.64rem] uppercase tracking-[0.08em] text-brass">
                            {t(
                              bande.cle === 'proche'
                                ? 'menu.aProximite'
                                : bande.cle === 'alentours'
                                  ? 'menu.alentours'
                                  : 'menu.plusLoin',
                            )}
                          </h3>
                          <p className="mt-1 font-mono text-[0.62rem] text-ink/35">
                            {t(
                              bande.cle === 'proche'
                                ? 'menu.moins10'
                                : bande.cle === 'alentours'
                                  ? 'menu.de10a15'
                                  : 'menu.plus15',
                            )}
                          </p>
                          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                            {communesDeLaBande(bande.cle).map((commune) => (
                              <li key={commune.codeInsee}>
                                {commune.href ? (
                                  <Link
                                    to={commune.href}
                                    className="text-[0.86rem] text-ink/65 transition-colors hover:text-brass"
                                  >
                                    {commune.nom}
                                  </Link>
                                ) : (
                                  // Ni bien ni page : affiché, mais pas en
                                  // lien. Un lien vers une page vide coûte plus
                                  // cher qu'une absence de lien.
                                  <span className="text-[0.86rem] text-ink/30">{commune.nom}</span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                </motion.div>

                <motion.div
                  variants={linkVariants}
                  transition={{ ease: EASE }}
                  className="mt-14 flex flex-col gap-5 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                    <SelecteurLangue />
                    {secondaryNav.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                          [
                            'inline-flex items-center gap-2 text-[0.88rem] transition-colors',
                            isActive ? 'text-brass' : 'text-ink/65 hover:text-brass',
                          ].join(' ')
                        }
                      >
                        {item.label === 'Mes favoris' ? (
                          <>
                            <Heart className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                            {t('nav.favoris')} <span className="text-brass">({count})</span>
                          </>
                        ) : (
                          t('nav.espaceVendeur')
                        )}
                      </NavLink>
                    ))}
                  </div>
                  <a
                    href={agency.phoneHref}
                    className="font-mono text-[0.9rem] text-brass transition-colors hover:text-brass/75"
                  >
                    {agency.phone}
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
