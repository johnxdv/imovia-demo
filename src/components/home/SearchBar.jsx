import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { allProperties, distinctValues } from '../../lib/properties'
import { useLangue } from '../../lib/langue'

const typesBien = distinctValues(allProperties, 'typeBien')
const villes = distinctValues(allProperties, 'ville')

/**
 * Champ de saisie : un filet sous le texte, qui passe à l'or au focus. Pas de
 * boîte — un module de recherche posé sur une photographie doit rester un
 * objet plat, et c'est la ligne qui tient lieu de champ.
 */
const fieldClass =
  'w-full appearance-none border-0 border-b border-ink/20 bg-transparent px-0 py-2.5 font-sans text-[0.95rem] text-ink placeholder:text-ink/35 focus:border-brass focus:outline-none focus:ring-0'

/**
 * Les trois transactions, en onglets.
 *
 * C'est le même état qu'avant — `form.transaction`, lu tel quel par `submit` —
 * et les mêmes valeurs. Seul l'habillage change : une liste déroulante
 * demandait d'ouvrir un menu pour comprendre ce qu'on cherchait, trois
 * onglets le disent d'un coup d'œil.
 */
const transactions = (t) => [
  { value: 'vente', label: t('nav.acheter') },
  { value: 'location', label: t('nav.louer') },
  { value: 'neuf', label: t('recherche.neuf') },
]

/**
 * Description des champs — réutilisée par le mode pas-à-pas mobile.
 *
 * LES VALEURS NE SONT JAMAIS TRADUITES, LES LIBELLÉS LE SONT. `vente`,
 * `location`, `neuf` et les noms de type partent dans l'URL et sont relus par
 * `filterProperties` : traduire une valeur casserait la recherche, et un lien
 * partagé depuis la version allemande ne rendrait rien.
 *
 * Les noms de type (« Appartement », « Terrain ») et les communes restent donc
 * tels quels des deux côtés : ce sont des données du flux, pas des chaînes
 * d'interface.
 */
const champs = (t) => [
  {
    key: 'transaction',
    label: t('recherche.transaction'),
    type: 'select',
    options: [
      { value: 'vente', label: t('recherche.vente') },
      { value: 'location', label: t('recherche.location') },
      { value: 'neuf', label: t('recherche.neuf') },
    ],
  },
  {
    key: 'typeBien',
    label: t('recherche.typeDeBien'),
    type: 'select',
    options: [
      { value: '', label: t('recherche.tous') },
      ...typesBien.map((v) => ({ value: v, label: v })),
    ],
  },
  {
    key: 'ville',
    label: t('recherche.localisation'),
    type: 'select',
    options: [
      { value: '', label: t('recherche.toutes') },
      ...villes.map((v) => ({ value: v, label: v })),
    ],
  },
  {
    key: 'budgetMax',
    label: t('recherche.budgetMax'),
    type: 'number',
    step: '10000',
    placeholder: t('recherche.indifferent'),
  },
  {
    key: 'surfaceMin',
    label: t('recherche.surfaceMin'),
    type: 'number',
    step: '5',
    placeholder: t('recherche.indifferent'),
  },
]

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[0.6rem] uppercase tracking-micro text-ink/45">{label}</span>
      {children}
    </label>
  )
}

/**
 * Barre de recherche intégrée au hero. Compose une requête et redirige vers
 * la page Acheter ou Louer avec les critères pré-appliqués.
 *
 * LA LOGIQUE N'A PAS BOUGÉ : mêmes champs, même état, même `submit`, mêmes
 * paramètres d'URL, même destination. Ce qui change est la matière — un
 * panneau clair posé sur la photographie, des onglets à la place de la liste
 * des transactions, et un filet sous chaque champ au lieu d'une boîte.
 *
 * Desktop : les quatre champs restants en ligne. Mobile (< sm) : mode
 * pas-à-pas, un champ à la fois, pour ne pas occuper tout l'écran.
 */
export function SearchBar() {
  const navigate = useNavigate()
  const { t } = useLangue()
  const TRANSACTIONS = transactions(t)
  const stepFields = champs(t)
  const [form, setForm] = useState({
    transaction: 'vente',
    typeBien: '',
    ville: '',
    budgetMax: '',
    surfaceMin: '',
  })
  const [step, setStep] = useState(0)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (form.typeBien) params.set('type', form.typeBien)
    if (form.ville) params.set('ville', form.ville)
    if (form.budgetMax) params.set('budgetMax', form.budgetMax)
    if (form.surfaceMin) params.set('surfaceMin', form.surfaceMin)
    // « Neuf » n'est pas une transaction du flux : on l'oriente vers l'achat.
    const base = form.transaction === 'location' ? '/louer' : '/acheter'
    const qs = params.toString()
    navigate(qs ? `${base}?${qs}` : base)
  }

  const isLast = step === stepFields.length - 1
  const next = () => setStep((s) => Math.min(s + 1, stepFields.length - 1))
  const prev = () => setStep((s) => Math.max(s - 1, 0))
  const current = stepFields[step]

  const renderControl = (field) =>
    field.type === 'select' ? (
      <select className={fieldClass} value={form[field.key]} onChange={update(field.key)}>
        {field.options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    ) : (
      <input
        type="number"
        inputMode="numeric"
        min="0"
        step={field.step}
        placeholder={field.placeholder}
        className={`${fieldClass} font-mono`}
        value={form[field.key]}
        onChange={update(field.key)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !isLast) {
            e.preventDefault()
            next()
          }
        }}
      />
    )

  return (
    <div>
      {/* Les onglets débordent au-dessus du panneau, comme des intercalaires. */}
      <div className="hidden sm:flex" role="group" aria-label={t('recherche.typeTransaction')}>
        {TRANSACTIONS.map(({ value, label }) => {
          const actif = form.transaction === value
          return (
            <button
              key={value}
              type="button"
              aria-pressed={actif}
              onClick={() => setForm((f) => ({ ...f, transaction: value }))}
              className={[
                'min-w-[7.5rem] rounded-t-[4px] px-6 py-3 text-[0.82rem] transition-colors duration-300 ease-plan',
                actif
                  ? 'bg-white text-ink'
                  : 'bg-black/35 text-[#F2EBDF]/80 backdrop-blur-sm hover:text-[#F2EBDF]',
              ].join(' ')}
            >
              {label}
            </button>
          )
        })}
      </div>

      <form
        onSubmit={submit}
        className="rounded-[4px] rounded-tl-none bg-white/95 p-5 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-7"
        aria-label={t('recherche.rechercherUnBien')}
      >
        {/* Desktop (≥ sm) */}
        <div className="hidden sm:block">
          <div className="grid grid-cols-2 gap-x-7 gap-y-5 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] lg:items-end lg:gap-x-8">
            <Field label={t('recherche.typeDeBien')}>
              <select className={fieldClass} value={form.typeBien} onChange={update('typeBien')}>
                <option value="">{t('recherche.tous')}</option>
                {typesBien.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t('recherche.localisation')}>
              <select className={fieldClass} value={form.ville} onChange={update('ville')}>
                <option value="">{t('recherche.toutes')}</option>
                {villes.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </Field>

            <Field label={t('recherche.budgetMax')}>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                step="10000"
                placeholder={t('recherche.indifferent')}
                className={`${fieldClass} font-mono`}
                value={form.budgetMax}
                onChange={update('budgetMax')}
              />
            </Field>

            <Field label={t('recherche.surfaceMin')}>
              <input
                type="number"
                inputMode="numeric"
                min="0"
                step="5"
                placeholder={t('recherche.indifferent')}
                className={`${fieldClass} font-mono`}
                value={form.surfaceMin}
                onChange={update('surfaceMin')}
              />
            </Field>

            <button
              type="submit"
              className="group/rech inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-brass px-7 py-3 text-[0.85rem] text-sur-or transition-colors duration-300 ease-plan hover:bg-brass/90 max-lg:col-span-2"
            >
              {t('recherche.rechercher')}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/rech:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Mobile (< sm) — pas-à-pas : un champ à la fois */}
        <div className="sm:hidden">
          <div className="mb-5 flex items-center justify-between">
            <span className="font-mono text-[0.6rem] uppercase tracking-micro text-sur-or/45">
              {t('recherche.etape')} {step + 1} / {stepFields.length}
            </span>
            <div className="flex gap-1.5" aria-hidden="true">
              {stepFields.map((_, i) => (
                <span
                  key={i}
                  className={`h-0.5 w-5 transition-colors ${i === step ? 'bg-brass' : 'bg-ink/20'}`}
                />
              ))}
            </div>
          </div>

          <Field label={current.label}>{renderControl(current)}</Field>

          <div className="mt-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={prev}
              disabled={step === 0}
              className="touch-manipulation text-[0.85rem] text-ink/55 transition-colors hover:text-brass disabled:pointer-events-none disabled:opacity-30"
            >
              {t('recherche.precedent')}
            </button>

            {isLast ? (
              <button
                type="submit"
                className="inline-flex touch-manipulation items-center justify-center gap-2 rounded-[4px] bg-brass px-6 py-3 text-[0.85rem] text-sur-or transition-colors duration-300 ease-plan hover:bg-brass/90"
              >
                {t('recherche.rechercher')}
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={next}
                className="inline-flex touch-manipulation items-center gap-2 rounded-[4px] bg-brass px-6 py-3 text-[0.85rem] text-sur-or transition-colors duration-300 ease-plan hover:bg-brass/90"
              >
                {t('recherche.suivant')}
                <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}
