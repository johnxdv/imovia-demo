import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Heart, Menu, X } from 'lucide-react'
import { primaryNav, secondaryNav } from '../../lib/nav'
import { agency } from '../../data/agency'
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
    compte: nombreVente,
    colonnes: [
      { titre: t('menu.parType'), entrees: typesVente },
      { titre: t('menu.parBudget'), entrees: budgetsVente },
      { titre: t('menu.parCommune'), entrees: villesVente },
    ],
  },
  '/louer': {
    compte: nombreLocation,
    colonnes: [
      { titre: t('menu.parType'), entrees: typesLocation },
      { titre: t('menu.parBudget'), entrees: budgetsLocation },
      { titre: t('menu.parCommune'), entrees: villesLocation },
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
      {
        titre: t('menu.secteur'),
        entrees: [
          { label: `${COMMUNE_QUARTIERS} — ${quartiersSarreguemines.length} quartiers`, href: '/quartiers-sarreguemines' },
          { label: t('nav.contact'), href: '/contact' },
        ],
      },
    ],
  },
})

const navBarre = primaryNav.filter((item) => item.to !== '/' && item.to !== '/estimer')

/** Les libellés de la barre, traduits — la table `nav.js` n'est pas touchée. */
const CLE_NAV = {
  '/acheter': 'nav.acheter',
  '/louer': 'nav.louer',
  '/vendre': 'nav.vendre',
  '/equipe': 'nav.equipe',
  '/contact': 'nav.contact',
  '/recrutement': 'nav.recrutement',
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
        className="group/e flex items-baseline justify-between gap-4 py-1.5 text-[0.95rem] text-ink/70 transition-colors duration-200 ease-plan hover:text-brass"
      >
        <span>{entree.label}</span>
        {typeof entree.biens === 'number' ? (
          <span className="font-mono text-[0.7rem] text-ink/35 transition-colors group-hover/e:text-brass/70">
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

  // COULEUR ET HAUTEUR SONT DEUX ÉTATS DISTINCTS, ET C'EST INDISPENSABLE.
  //
  // La barre devient pleine dès qu'un panneau s'ouvre — sinon le panneau
  // flotterait sur la photographie, sans rien qui le rattache à la barre.
  // Mais elle ne doit PAS se resserrer pour autant : en passant de `py-5` à
  // `py-3.5`, elle perdait douze pixels de hauteur au moment même où le
  // curseur arrivait sur l'entrée survolée. La barre se dérobait sous le
  // pointeur, `mouseleave` partait, et le menu se refermait tout seul.
  //
  // `solid` pilote donc la couleur, `compact` la hauteur, et seul le défilement
  // resserre la barre.
  const solid = lightHeader || (!overHero && scrolled) || Boolean(panneau)
  const compact = lightHeader || (!overHero && scrolled)
  const surFondPage = solid || open

  const linkVariants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <>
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

        <div className="container-page">
          <div
            className={[
              'relative z-10 flex items-center gap-6 transition-all duration-500 ease-plan',
              compact ? 'py-3.5' : 'py-5',
            ].join(' ')}
          >
            <Wordmark onClick={() => setOpen(false)} surFond={surFondPage} />

            <nav
              aria-label="Navigation principale"
              className={`ml-auto hidden items-center gap-7 xl:gap-9 ${open ? 'lg:hidden' : 'lg:flex'}`}
            >
              {navBarre.map((item) => {
                const aUnPanneau = Boolean(PANNEAUX[item.to])
                const label = CLE_NAV[item.to] ? t(CLE_NAV[item.to]) : item.label

                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => {
                      annulerFermeture()
                      setPanneau(aUnPanneau ? item.to : null)
                    }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.end}
                      // Le panneau s'ouvre aussi au clavier, à la prise de
                      // focus : sans cela, toute la navigation secondaire
                      // serait inatteignable sans souris.
                      onFocus={() => setPanneau(aUnPanneau ? item.to : null)}
                      aria-expanded={aUnPanneau ? panneau === item.to : undefined}
                      className={({ isActive }) =>
                        [
                          'relative inline-flex items-center gap-1.5 py-1 text-[0.9rem] transition-colors duration-300',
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

            <div className={`flex items-center gap-2.5 sm:gap-3 ${navBarre.length ? 'lg:ml-2' : 'ml-auto'}`}>
              <SelecteurLangue className="hidden sm:flex" surPhoto={!surFondPage} />

              <Link
                to="/favoris"
                aria-label={`${t('nav.favoris')}${count ? ` (${count})` : ''}`}
                className={[
                  'relative hidden h-9 w-9 shrink-0 items-center justify-center rounded-full',
                  'transition-colors duration-300 ease-plan hover:border-brass hover:text-brass sm:inline-flex',
                  surFondPage
                    ? 'border border-ink/15 text-ink/70'
                    : 'border border-[#F2EBDF]/25 text-[#F2EBDF]/85',
                ].join(' ')}
              >
                <Heart className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.5} aria-hidden="true" />
                {count > 0 ? (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brass px-1 font-mono text-[0.58rem] text-sur-or">
                    {count}
                  </span>
                ) : null}
              </Link>

              <ThemeToggle surPhoto={!surFondPage} />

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

              <button
                type="button"
                onClick={() => {
                  setPanneau(null)
                  setOpen((v) => !v)
                }}
                className={[
                  'relative z-10 -m-2 inline-flex touch-manipulation items-center gap-2.5 p-2',
                  'transition-colors hover:text-brass',
                  surFondPage ? 'text-stone' : 'text-[#F2EBDF]',
                ].join(' ')}
                aria-expanded={open}
                aria-controls="menu-principal"
              >
                <span className="sr-only sm:not-sr-only sm:text-[0.85rem]">
                  {open ? t('entete.fermer') : t('entete.menu')}
                </span>
                {open ? (
                  <X className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* LE PANNEAU DÉROULANT.
            Il prend toute la largeur de la barre, et non celle de son bouton :
            trois colonnes de catégories ne tiennent pas sous un mot de huit
            lettres, et un panneau étroit obligerait à empiler ce qui se lit
            d'un coup d'œil côte à côte. */}
        <AnimatePresence>
          {panneau && PANNEAUX[panneau] ? (
            <motion.div
              key={panneau}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE }}
              onMouseEnter={annulerFermeture}
              className="absolute inset-x-0 top-full hidden border-b border-ink/10 bg-ink/95 backdrop-blur-md lg:block"
            >
              <div className="container-page py-10">
                <div className="grid grid-cols-2 gap-x-12 gap-y-8 lg:grid-cols-4">
                  {PANNEAUX[panneau].colonnes.map((colonne) => (
                    <div key={colonne.titre}>
                      <h2 className="mb-4 font-mono text-[0.64rem] uppercase tracking-[0.1em] text-ink/40">
                        {colonne.titre}
                      </h2>
                      <ul>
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

                  {/* Dernière colonne : l'accès direct à la liste complète. */}
                  <div className="flex flex-col justify-between gap-6 border-l border-ink/10 pl-12">
                    <p className="font-display text-[1.5rem] font-normal leading-[1.2] tracking-[-0.03em] text-ink">
                      {panneau === '/acheter'
                        ? `${PANNEAUX[panneau].compte} ${t('menu.biensAVendre')}`
                        : panneau === '/louer'
                          ? `${PANNEAUX[panneau].compte} ${t('menu.biensALouer')}`
                          : t('entete.estimerMonBien')}
                    </p>
                    <Link
                      to={panneau === '/vendre' ? '/estimer' : panneau}
                      onClick={() => setPanneau(null)}
                      className="group/v inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-brass transition-colors hover:text-brass/75"
                    >
                      {panneau === '/vendre' ? t('nav.estimer') : t('menu.voirTout')}
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 ease-plan group-hover/v:translate-x-1"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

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
