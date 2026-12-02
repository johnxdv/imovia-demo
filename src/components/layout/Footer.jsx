import { Link } from 'react-router-dom'
import { Phone, MapPin, Mail, Instagram, Linkedin } from 'lucide-react'
import { agency } from '../../data/agency'
import { useLangue } from '../../lib/langue'
import { latestAvailable } from '../../lib/properties'
import { PlanDivider } from '../ui/PlanDivider'

// Colonne « Informations » — ordre et intitulés imposés.
const infoLinks = (t) => [
  { to: '/estimer', label: t('pied.estimez') },
  { to: '/espace-vendeur', label: t('nav.espaceVendeur') },
  { to: '/vendre', label: t('pied.vendreAvecNous') },
  { to: '/contact', label: t('menu.contacter') },
]

// Colonne « Informations légales » — ordre imposé. Le barème d'honoraires est
// un document (PDF), pas une route interne : lien externe dédié.
const legalFooterLinks = (t) => [
  { to: '/recrutement', label: t('nav.recrutement') },
  // Seul lien du site vers le blog, et il est ici par choix : les articles
  // s'adressent aux moteurs de recherche et aux moteurs génératifs, pas aux
  // visiteurs venus consulter des biens. Ils ne doivent donc rien prendre à la
  // navigation principale. Le pied de page suffit à les rendre atteignables —
  // et à les faire découvrir par un robot qui suit les liens.
  { to: '/blog', label: t('pied.articles') },
  { href: '/documents/bareme-honoraires-immovia.pdf', label: t('pied.honoraires') },
  { to: '/mentions-legales', label: t('pied.mentions') },
  { to: '/confidentialite', label: t('pied.confidentialite') },
  { to: '/plan-du-site', label: t('pied.planDuSite') },
]

// Pas d'entrée Facebook : l'agence n'a pas de page. L'icône était importée et
// câblée alors que plus aucun lien ne l'employait — la laisser revenait à
// inviter à remettre une adresse qui n'existe pas.
const socialIcons = { Instagram, LinkedIn: Linkedin }

// Lien commun à toute la colonne, avec une zone tactile généreuse.
const linkClass = 'inline-block py-1 -my-1 text-ink/70 transition-colors hover:text-brass'

function ColTitle({ children }) {
  return (
    <h2 className="mb-5 font-mono text-[0.66rem] uppercase tracking-micro text-ink/45">{children}</h2>
  )
}

export function Footer() {
  const recent = latestAvailable(3)
  const { t, langue } = useLangue()

  return (
    // Le pied de page se détache du corps du site par sa surface — un ton plus
    // dense que le fond — et par le filet qui l'ouvre. Il ne change pas de
    // monde : dans les deux thèmes, c'est la même famille de couleurs, un cran
    // plus bas.
    <footer className="border-t border-ink/10 bg-stone text-ink">
      <div className="container-page py-16 sm:py-24">
        <PlanDivider className="mb-14" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          {/* IMMOVIA + coordonnées */}
          <div>
            <span className="font-display text-[1.7rem] font-normal tracking-[-0.02em] text-ink">{agency.name}</span>

            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <a href={agency.phoneHref} className={`inline-flex items-center gap-2.5 ${linkClass}`}>
                  <Phone className="h-4 w-4 shrink-0 text-brass" strokeWidth={1.6} aria-hidden="true" />
                  <span className="font-mono">{agency.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${agency.email}`}
                  className={`inline-flex items-center gap-2.5 ${linkClass}`}
                >
                  <Mail className="h-4 w-4 shrink-0 text-brass" strokeWidth={1.6} aria-hidden="true" />
                  <span className="font-mono">{agency.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={agency.mapsHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className={`inline-flex items-start gap-2.5 ${linkClass}`}
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" strokeWidth={1.6} aria-hidden="true" />
                  <span>
                    {agency.address.line1}
                    <br />
                    {agency.address.line2}
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* Biens récents */}
          <nav aria-label={t('pied.biensRecents')}>
            <ColTitle>{t('pied.biensRecents')}</ColTitle>
            <ul className="space-y-4 text-sm">
              {recent.map((p) => (
                <li key={p.reference}>
                  <Link to={`/bien/${p.reference}`} className={`group flex flex-col ${linkClass}`}>
                    <span>{p.titre}</span>
                    <span className="font-mono text-xs text-ink/40">
                      {p.ville} · {p.reference}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Informations */}
          <nav aria-label={t('pied.informations')}>
            <ColTitle>{t('pied.informations')}</ColTitle>
            <ul className="space-y-4 text-sm">
              {infoLinks(t).map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Informations légales */}
          <nav aria-label={t('pied.legales')}>
            <ColTitle>{t('pied.legales')}</ColTitle>
            <ul className="space-y-4 text-sm">
              {legalFooterLinks(t).map((l) => (
                <li key={l.to || l.href}>
                  {l.to ? (
                    <Link to={l.to} className={linkClass}>
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} target="_blank" rel="noreferrer noopener" className={linkClass}>
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* LA LIMITE DE LA TRADUCTION, ÉCRITE NOIR SUR BLANC.
            Un visiteur allemand qui parcourt un site allemand et tombe sur une
            annonce en français doit savoir pourquoi — et surtout savoir que ce
            n'est pas une page cassée. Les descriptions viennent du flux de
            l'agence et les articles sont rédigés à la main : les passer à la
            machine reviendrait à publier des surfaces, des prix et des
            mentions légales que personne n'a relus. La phrase n'apparaît
            qu'en allemand, parce qu'elle n'a de sens que là. */}
        {langue === 'de' ? (
          <p className="mt-14 max-w-3xl border-t border-ink/10 pt-8 text-[0.86rem] leading-relaxed text-ink/50">
            {t('langue.contenuFr')}
          </p>
        ) : null}

        <div className="mt-16 flex flex-col gap-8 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-ink/45">
            © {new Date().getFullYear()} {agency.name}. {t('pied.droits')}
          </p>

          {/* Réseaux sociaux */}
          <ul className="flex items-center gap-5">
            {agency.social.map((s) => {
              const Icon = socialIcons[s.label]
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="-m-2 inline-flex items-center justify-center p-2 text-ink/60 transition-colors hover:text-brass"
                  >
                    {Icon ? <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" /> : s.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </footer>
  )
}
