import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, CornerDownLeft, Search } from 'lucide-react'
import { allProperties, distinctValues, isDiffuse } from '../../lib/properties'
import { useLangue } from '../../lib/langue'
import { SearchBar } from './SearchBar'

/**
 * LE BLOC DE RECHERCHE DU HERO, À LA COMPOSITION DE LA RÉFÉRENCE.
 *
 * Relevé à 1440 px : deux onglets de 47 px de haut, centrés ; 8 px plus bas,
 * un champ unique de 474 × 53 px dont le centre tombe à 720 — le milieu exact
 * de l'écran. À l'intérieur : une loupe, un texte qui s'écrit tout seul, et
 * « Entrée ⏎ » poussé à droite.
 *
 * ─── LE VERRE LIQUIDE A REMPLACÉ L'IVOIRE PLEIN ─────────────────────────
 *
 * Le relevé donnait un champ ivoire opaque et un onglet actif ivoire plein.
 * C'était juste, et ça posait deux rectangles blancs sur un plan de drone :
 * la vidéo s'arrêtait là où le module commençait.
 *
 * Les deux sont maintenant du VERRE — translucides, floutés, saturés, avec
 * un liseré de lumière en haut et un reflet qui dérive en neuf secondes. Le
 * plan continue derrière, déformé. Le module est posé SUR la vidéo au lieu
 * d'être découpé dedans.
 *
 * L'encre a suivi : elle était brun foncé sur l'ivoire, elle est ivoire sur
 * le verre. Un texte sombre sur un verre sombre n'aurait rien donné de
 * lisible, et c'est le genre de détail qui décide si l'effet tient ou pas.
 *
 * Le rayon passe de 4 à 10-12 px : un verre à angle vif ne lit pas comme du
 * verre — c'est la courbure qui donne l'épaisseur à l'œil.
 *
 * ─── CE QUI SE PASSE QUAND ON TAPE, ET POURQUOI C'EST FAIT AINSI ─────────
 *
 * La référence sert une recherche en langage libre. IMMOVIA filtre sur quatre
 * critères structurés, et cette logique-là ne devait pas bouger. Le champ
 * unique ne la remplace donc pas : il l'ALIMENTE. Ce qui est tapé est
 * reconnu contre les villes et les types RÉELLEMENT présents au catalogue,
 * puis converti en paramètres d'URL — ceux que la page de liste lit déjà. Un
 * nombre est lu comme un budget.
 *
 * `filterProperties` n'est pas touché, et une adresse produite ici est la même
 * que celle produite par les quatre champs. Un lien partagé fonctionne des
 * deux côtés.
 *
 * ─── LES QUATRE CHAMPS RESTENT, SOUS LE CHAMP UNIQUE ─────────────────────
 *
 * Une recherche en langage libre ne couvre pas tout : personne n'écrit
 * « surface minimum 80 ». La référence peut s'en passer, elle a d'autres
 * pages pour cela ; ici, les quatre champs restent accessibles d'un clic,
 * repliés. C'est le seul écart assumé avec elle sur ce bloc, et il évite de
 * rendre une recherche impossible pour gagner une ressemblance.
 */

const VILLES = distinctValues(allProperties.filter(isDiffuse), 'ville').filter(Boolean)
const TYPES = distinctValues(allProperties.filter(isDiffuse), 'typeBien').filter(Boolean)

/** Sans accents, sans casse — « Sarreguemines » et « sarreguemines » pareil. */
const nu = (v) =>
  String(v)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()

/**
 * Lit une saisie libre et en tire les paramètres que la liste comprend.
 *
 * Volontairement simple : on cherche les noms de ville et de type du
 * catalogue dans la phrase, et le premier nombre d'au moins trois chiffres
 * comme budget. Pas d'analyse grammaticale — il n'y a pas de quoi en faire,
 * et une reconnaissance approximative qui se tromperait vaudrait moins que
 * quatre champs honnêtes.
 */
export function lireSaisie(saisie) {
  const texte = nu(saisie)
  const params = new URLSearchParams()
  if (!texte) return { params, transaction: null }

  const ville = VILLES.find((v) => texte.includes(nu(v)))
  if (ville) params.set('ville', ville)

  const type = TYPES.find((v) => texte.includes(nu(v)))
  if (type) params.set('type', type)

  // Un budget écrit « 150 000 », « 150000 » ou « 150.000 ».
  const nombre = texte.replace(/[\s. ]/g, '').match(/\d{3,}/)
  if (nombre) params.set('budgetMax', nombre[0])

  // Le verbe décide de la destination, s'il est là.
  const transaction = /\blouer\b|\blocation\b|\bmieten\b/.test(texte)
    ? 'location'
    : /\bacheter\b|\bachat\b|\bvendre\b|\bvente\b|\bkaufen\b/.test(texte)
      ? 'vente'
      : null

  return { params, transaction }
}

/**
 * Le texte qui s'écrit tout seul dans le champ vide.
 *
 * Les exemples sont construits à partir du catalogue, pas écrits à la main :
 * ils ne peuvent donc proposer qu'une ville et un type qui existent, et ils
 * suivent le portefeuille s'il change. Un exemple qui ne rend aucun résultat
 * serait pire qu'une absence d'exemple.
 */
function exemples(t) {
  const villes = VILLES.slice(0, 3)
  const type = TYPES[0] || t('recherche.typeDeBien')
  return villes.map((v) => `${type} ${v}`)
}

function useMachineAEcrire(phrases, actif) {
  const [texte, setTexte] = useState('')
  const etat = useRef({ i: 0, j: 0, efface: false })

  useEffect(() => {
    // Respecte « mouvement réduit » : la phrase s'affiche entière, sans
    // animation. Un texte qui se tape tout seul est du mouvement, et c'est
    // exactement ce que ce réglage demande d'éviter.
    const reduit = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!actif || !phrases.length) return undefined
    if (reduit) {
      setTexte(phrases[0])
      return undefined
    }

    let id
    const battre = () => {
      const e = etat.current
      const phrase = phrases[e.i % phrases.length]
      e.j += e.efface ? -1 : 1
      setTexte(phrase.slice(0, e.j))

      let delai = e.efface ? 35 : 70
      if (!e.efface && e.j === phrase.length) {
        e.efface = true
        delai = 1600
      } else if (e.efface && e.j === 0) {
        e.efface = false
        e.i += 1
        delai = 320
      }
      id = setTimeout(battre, delai)
    }
    id = setTimeout(battre, 700)
    return () => clearTimeout(id)
  }, [phrases, actif])

  return texte
}

export function RechercheHero() {
  const navigate = useNavigate()
  const { t } = useLangue()
  const [transaction, setTransaction] = useState('vente')
  const [saisie, setSaisie] = useState('')
  const [deplie, setDeplie] = useState(false)

  const phrases = exemples(t)
  const fantome = useMachineAEcrire(phrases, saisie === '')

  const envoyer = (e) => {
    e.preventDefault()
    const { params, transaction: devinee } = lireSaisie(saisie)
    const base = (devinee || transaction) === 'location' ? '/louer' : '/acheter'
    const qs = params.toString()
    navigate(qs ? `${base}?${qs}` : base)
  }

  const ONGLETS = [
    { value: 'vente', label: t('nav.acheter') },
    { value: 'location', label: t('nav.louer') },
  ]

  return (
    <div className="flex flex-col items-center">
      {/* Les deux onglets, centrés au-dessus du champ. */}
      <div className="intro-trace-bas flex items-center gap-2" style={{ '--rang': 2 }} role="group" aria-label={t('recherche.typeTransaction')}>
        {ONGLETS.map(({ value, label }) => {
          const actif = transaction === value
          return (
            <button
              key={value}
              type="button"
              aria-pressed={actif}
              onClick={() => setTransaction(value)}
              className={[
                'verre-liquide h-[47px] min-w-[5.5rem] rounded-[10px] px-6 text-[1rem] transition-colors duration-300 ease-plan',
                actif
                  ? 'verre-liquide-actif text-[#F9F2E9]'
                  : 'text-[#F2EBDF]/70 hover:text-[#F2EBDF]',
              ].join(' ')}
            >
              {label}
            </button>
          )
        })}
      </div>

      {/* Le champ unique. */}
      <form
        onSubmit={envoyer}
        style={{ '--rang': 3 }}
        className="verre-liquide intro-trace-bas mt-2 flex h-[53px] w-full max-w-[474px] items-center gap-3 rounded-[12px] px-5"
        role="search"
      >
        <Search className="intro-contenu-champ h-[1.1rem] w-[1.1rem] shrink-0 text-[#F2EBDF]/60" strokeWidth={1.7} aria-hidden="true" />

        <div className="intro-contenu-champ relative min-w-0 flex-1">
          <input
            type="search"
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
            aria-label={t('recherche.rechercherUnBien')}
            // Le `placeholder` natif reste vide : c'est le texte animé
            // au-dessous qui tient ce rôle à l'écran. L'étiquette
            // accessible, elle, est portée par `aria-label` — un lecteur
            // d'écran n'a que faire d'un exemple qui change toutes les
            // secondes.
            className="w-full appearance-none border-0 bg-transparent p-0 text-[0.98rem] text-[#F9F2E9] outline-none placeholder:text-transparent focus:ring-0 [&::-webkit-search-cancel-button]:appearance-none"
          />
          {saisie === '' ? (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 flex items-center text-[0.98rem] text-[#F2EBDF]/55"
            >
              {fantome}
              <span className="ml-px inline-block w-px animate-caret bg-[#F2EBDF]/70 self-stretch my-[0.9rem]" />
            </span>
          ) : null}
        </div>

        <button
          type="submit"
          className="intro-contenu-champ inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[#F2EBDF]/55 transition-colors hover:text-[#F2EBDF]"
        >
          {t('recherche.entree')}
          <CornerDownLeft className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </form>

      {/* Les quatre champs structurés, repliés. */}
      <button
        type="button"
        onClick={() => setDeplie((v) => !v)}
        aria-expanded={deplie}
        aria-controls="recherche-detaillee"
        style={{ '--rang': 4 }}
        className="intro-trace-bas mt-4 inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[#F2EBDF]/70 transition-colors hover:text-[#F2EBDF]"
      >
        {t('recherche.criteres')}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-300 ease-plan ${deplie ? 'rotate-180' : ''}`}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </button>

      <div
        id="recherche-detaillee"
        // `grid-template-rows` de 0fr à 1fr : le panneau se déplie à sa
        // hauteur réelle, sans qu'on ait à la mesurer ni à la figer.
        className="grid w-full transition-[grid-template-rows] duration-500 ease-plan"
        style={{ gridTemplateRows: deplie ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden">
          <div className="pt-5">
            <SearchBar transactionInitiale={transaction} />
          </div>
        </div>
      </div>
    </div>
  )
}
