import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Heart, Instagram, Linkedin, Menu, X } from 'lucide-react'
import { secondaryNav } from '../../lib/nav'
import { useFavorites } from '../../lib/favorites'
import { useLangue } from '../../lib/langue'
import { EASE } from '../../lib/motion'
import {
  budgetsLocation,
  budgetsVente,
  nombreLocation,
  nombreVente,
  typesLocation,
  typesVente,
  villesLocation,
  villesVente,
} from '../../lib/sousMenus'
import {
  BANDES,
  communesAvecBiens,
  communesDeLaBande,
  nombreCommunes,
  villesHorsSecteur,
} from '../../lib/secteurGroupes'
import { COMMUNE_QUARTIERS, quartiersSarreguemines } from '../../data/quartiers'
import { photosSecteur } from '../../data/photos'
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
const sousMenu = (t) => ({
  '/acheter': {
    intitule: t('menu.parCommune'),
    colonnes: [
      { titre: t('menu.parType'), entrees: typesVente },
      { titre: t('menu.parBudget'), entrees: budgetsVente },
      { titre: t('menu.parCommune'), entrees: villesVente },
    ],
    sortie: { label: t('menu.voirTout'), href: '/acheter' },
    cartes: [
      {
        photo: photosSecteur.sarregueminesPont,
        label: `${COMMUNE_QUARTIERS} — ${quartiersSarreguemines.length} ${t('menu.quartiersCourt')}`,
        href: '/quartiers-sarreguemines',
        grand: true,
      },
      { photo: photosSecteur.forbach, label: t('menu.toutLeSecteur'), href: '/acheter' },
      { photo: photosSecteur.diebling, label: t('entete.estimerMonBien'), href: '/estimer' },
    ],
  },
  '/louer': {
    colonnes: [
      { titre: t('menu.parType'), entrees: typesLocation },
      { titre: t('menu.parBudget'), entrees: budgetsLocation },
      { titre: t('menu.parCommune'), entrees: villesLocation },
    ],
    sortie: { label: t('menu.voirTout'), href: '/louer' },
    cartes: [
      { photo: photosSecteur.sarregueminesEglise, label: t('menu.toutesLocations'), href: '/louer', grand: true },
      { photo: photosSecteur.saintAvold, label: t('nav.favoris'), href: '/favoris' },
      { photo: photosSecteur.bliesAutomne, label: t('menu.contacter'), href: '/contact' },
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
      { photo: photosSecteur.diebling, label: t('entete.estimerMonBien'), href: '/estimer', grand: true },
      { photo: photosSecteur.sarregueminesPont, label: t('menu.accompagnement'), href: '/vendre' },
      { photo: photosSecteur.forbach, label: t('nav.espaceVendeur'), href: '/espace-vendeur' },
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
      {
        titre: t('menu.secteur'),
        entrees: [
          {
            label: `${COMMUNE_QUARTIERS} — ${quartiersSarreguemines.length} ${t('menu.quartiersCourt')}`,
            href: '/quartiers-sarreguemines',
          },
        ],
      },
    ],
    cartes: [
      { photo: photosSecteur.bliesVallee, label: t('nav.equipe'), href: '/equipe', grand: true },
      { photo: photosSecteur.sarregueminesEglise, label: t('nav.journal'), href: '/blog' },
      { photo: photosSecteur.saintAvold, label: t('menu.rejoindre'), href: '/recrutement' },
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
const navBarre = [
  { to: '/acheter', cle: 'nav.acheter' },
  { to: '/louer', cle: 'nav.louer' },
  { to: '/vendre', cle: 'nav.vendre' },
  { to: '/equipe', cle: 'menu.agence' },
]

const CLE_NAV = Object.fromEntries(navBarre.map((i) => [i.to, i.cle]))

const ICONES_RESEAU = { Instagram, LinkedIn: Linkedin }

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
  const [scrolled, setScrolled] = useState(false)
  const [overHero, setOverHero] = useState(false)
  const [open, setOpen] = useState(false)
  // Le sous-menu ouvert, désigné par la route de son entrée — `null` si aucun.
  const [panneau, setPanneau] = useState(null)
  const { count } = useFavorites()
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const { t } = useLangue()

  const heroThresholdRef = useRef(0)
  const barreRef = useRef(null)
  const fermetureRef = useRef(null)
  const isHome = pathname === '/'
  /**
   * LA BARRE N'EST TRANSPARENTE QU'AU-DESSUS DE LA PHOTOGRAPHIE D'ACCUEIL.
   *
   * Ici se trouvait une liste de six routes « à fond clair », tenue à la main.
   * Elle était juste quand le fond du site était sombre : seules ces pages-là
   * ouvraient sur du clair, et la barre transparente y devenait illisible.
   *
   * Le passage aux jetons de thème a renversé la situation sans que la liste
   * bouge. `bg-ink` ne désigne plus le bleu nuit mais LE FOND DE LA PAGE —
   * ivoire en mode jour. Toutes les autres pages — l'équipe, le contact, le
   * recrutement, les pages de commune, les mentions légales — ouvrent donc
   * désormais sur de l'ivoire, et la barre y écrivait en ivoire sur ivoire.
   * Constaté sur `/equipe` : les six entrées de navigation et le logo y étaient
   * illisibles tant qu'on n'avait pas fait défiler la page.
   *
   * Une liste de six routes à tenir à la main était de toute façon un piège :
   * ce sont les vingt autres qu'il aurait fallu y mettre, et chaque page
   * ajoutée oubliait de s'y inscrire — les deux pages de quartier viennent de
   * le montrer. La règle juste tient en une ligne : il n'y a qu'une seule
   * photographie plein écran sous la barre, et elle est sur l'accueil.
   */
  const lightHeader = !isHome

  const PANNEAUX = sousMenu(t)

  useEffect(() => {
    const measure = () => {
      const hero = document.getElementById('hero')
      heroThresholdRef.current = isHome && hero ? hero.offsetHeight - window.innerHeight : 0
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [isHome])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 16)
      setOverHero(isHome && heroThresholdRef.current > 0 && y < heroThresholdRef.current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  // Ferme tout à chaque navigation.
  useEffect(() => {
    setOpen(false)
    setPanneau(null)
  }, [pathname])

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
   * menus déroulants, qu'on contourne d'ordinaire en collant le panneau au
   * bouton, au prix de la mise en page. Un délai de 140 ms suffit : assez pour
   * couvrir le trajet, trop court pour qu'un panneau reste ouvert par accident.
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

  // La barre devient pleine dès qu'un panneau s'ouvre : sinon le panneau
  // flotterait sur la photographie, sans rien qui le rattache à la barre.
  //
  // Sa HAUTEUR, elle, ne bouge jamais — 94 px, comme la référence. Elle passait
  // auparavant de `py-5` à `py-3.5` en devenant pleine, et se resserrait donc
  // au moment même où le curseur arrivait sur l'entrée survolée : elle se
  // dérobait sous le pointeur, `mouseleave` partait, et le menu se refermait
  // tout seul.
  // QUAND UN PANNEAU EST OUVERT, LA BARRE CHANGE DE CAMP.
  //
  // Le panneau est brun et la page passe sous un voile sombre : une barre
  // ivoire posée dessus ferait une bande claire en travers d'un écran devenu
  // sombre, et couperait le menu de son propre en-tête. Elle redevient donc
  // transparente, et son encre repasse en clair — comme sur la photographie
  // d'accueil. C'est le même état, pour la même raison.
  const menuOuvert = Boolean(panneau)
  const solid = !menuOuvert && (lightHeader || (!overHero && scrolled))
  const surFondPage = (solid || open) && !menuOuvert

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
        className={[
          'fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-plan',
          solid ? 'bg-ink/95 backdrop-blur-md border-b border-white/10' : 'bg-transparent',
        ].join(' ')}
      >
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-brass focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-sur-or"
        >
          Aller au contenu
        </a>

        <div className="container-large">
          <div className="relative z-10 grid h-[72px] grid-cols-[auto_1fr_auto] items-center gap-4 lg:h-[94px] lg:grid-cols-[1fr_auto_1fr]">
            {/* ---- Gauche : la navigation ------------------------------- */}
            <nav
              aria-label="Navigation principale"
              className="hidden items-center gap-10 xl:gap-[5.25rem] lg:flex"
            >
              {navBarre.map((item) => {
                const aUnPanneau = Boolean(PANNEAUX[item.to])
                const label = CLE_NAV[item.to] ? t(CLE_NAV[item.to]) : item.label

                return (
                  <div
                    key={item.to}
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
                          'transition-colors duration-300',
                          'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left',
                          'after:scale-x-0 after:bg-brass after:transition-transform after:duration-300 after:ease-plan',
                          'hover:after:scale-x-100',
                          isActive || panneau === item.to
                            ? `after:scale-x-100 ${surFondPage ? 'text-brass' : 'text-[#C9A66B]'}`
                            : surFondPage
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
              })}
            </nav>

            {/* ---- Centre : le logo --------------------------------------
                Il passe à gauche sous le gabarit ordinateur : au téléphone, la
                navigation disparaît et il ne reste rien à sa gauche pour le
                tenir au milieu. */}
            <div className="justify-self-start lg:justify-self-center">
              <Wordmark onClick={() => setOpen(false)} surFond={surFondPage} />
            </div>

            {/* ---- Droite : journal, contact, réglages, action ---------- */}
            <div className="flex items-center justify-end gap-3 sm:gap-5">
              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  [
                    'hidden whitespace-nowrap text-[0.95rem] transition-colors duration-300 lg:inline',
                    isActive
                      ? surFondPage
                        ? 'text-brass'
                        : 'text-[#C9A66B]'
                      : surFondPage
                        ? 'text-stone/80 hover:text-stone'
                        : 'text-[#F2EBDF]/85 hover:text-[#F2EBDF]',
                  ].join(' ')
                }
              >
                {t('nav.journal')}
              </NavLink>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  [
                    'hidden whitespace-nowrap text-[0.95rem] transition-colors duration-300 lg:inline',
                    isActive
                      ? surFondPage
                        ? 'text-brass'
                        : 'text-[#C9A66B]'
                      : surFondPage
                        ? 'text-stone/80 hover:text-stone'
                        : 'text-[#F2EBDF]/85 hover:text-[#F2EBDF]',
                  ].join(' ')
                }
              >
                {t('nav.contact')}
              </NavLink>

              {/* Le filet qui sépare les destinations des réglages. */}
              <span
                aria-hidden="true"
                className={`hidden h-5 w-px lg:block ${surFondPage ? 'bg-ink/15' : 'bg-[#F2EBDF]/25'}`}
              />

              <ThemeToggle surPhoto={!surFondPage} />
              <SelecteurLangue className="hidden sm:flex" surPhoto={!surFondPage} />

              <Link
                to="/favoris"
                aria-label={`${t('nav.favoris')}${count ? ` (${count})` : ''}`}
                className={[
                  'relative hidden h-9 w-9 shrink-0 items-center justify-center rounded-full',
                  'transition-colors duration-300 ease-plan hover:text-brass sm:inline-flex',
                  surFondPage ? 'text-ink/70' : 'text-[#F2EBDF]/85',
                ].join(' ')}
              >
                <Heart className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.5} aria-hidden="true" />
                {count > 0 ? (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brass px-1 font-mono text-[0.58rem] text-sur-or">
                    {count}
                  </span>
                ) : null}
              </Link>

              {/* « Estimer mon bien » reste : c'est l'entrée du tunnel
                  d'estimation, et la référence n'a pas d'équivalent à préserver
                  — chez elle, « Estimation » n'est qu'un lien de navigation. */}
              <Link
                to="/estimer"
                className="group/est hidden items-center gap-2 rounded-[4px] bg-brass px-5 py-2.5 text-[0.85rem] text-sur-or transition-colors duration-300 ease-plan hover:bg-brass/90 md:inline-flex"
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
                  surFondPage ? 'text-stone' : 'text-[#F2EBDF]',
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
          COULEUR QUE LA PAGE — un brun profond relevé à `rgb(50, 6, 3)`,
          #320603. C'est ce basculement qui fait l'effet : le menu n'est pas un
          volet de plus sur le fond du site, c'est un autre lieu, et on voit
          qu'on y est entré avant d'avoir lu un seul mot.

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
                className="grid overflow-hidden rounded-b-[8px] bg-[#320603] text-[#F9F2E9]"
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
                    <div className="grid h-[420px] w-[510px] shrink-0 grid-cols-2 grid-rows-2 gap-4">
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
