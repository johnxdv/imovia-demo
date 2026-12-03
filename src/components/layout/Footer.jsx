import { Link } from 'react-router-dom'
import { Phone, MapPin, Mail, Instagram, Linkedin } from 'lucide-react'
import { agency } from '../../data/agency'
import { useLangue } from '../../lib/langue'
import { latestAvailable } from '../../lib/properties'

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
  { to: '/mentions-legales', label: t('pied.creditsPhotos') },
]

// Pas d'entrée Facebook : l'agence n'a pas de page. L'icône était importée et
// câblée alors que plus aucun lien ne l'employait — la laisser revenait à
// inviter à remettre une adresse qui n'existe pas.
const socialIcons = { Instagram, LinkedIn: Linkedin }

// Lien commun à toute la colonne, avec une zone tactile généreuse.
const linkClass =
  'inline-block py-1 -my-1 text-[#F9F2E9]/75 transition-colors hover:text-[#F9F2E9]'

function ColTitle({ children }) {
  return (
    <h2 className="mb-3.5 font-mono text-[0.66rem] uppercase tracking-micro text-[#F9F2E9]/55">{children}</h2>
  )
}

export function Footer() {
  const recent = latestAvailable(3)
  const { t, langue } = useLangue()

  return (
    /*
      LE PIED DE PAGE EST UNE CARTE POSÉE SUR LA PAGE, pas une bande qui la
      ferme. Relevé chez la référence à 1440 px : l'enveloppe garde le fond du
      site et 32 px de marge latérale, 16 px en bas ; la carte fait 1 376 px,
      porte un rayon de 8 px et le même bleu pétrole que le bloc des communes —
      #436B78.

      Les 16 px conservés SOUS la carte ne sont pas un oubli de symétrie :
      sans eux, la carte toucherait le bas de la fenêtre et redeviendrait une
      bande. C'est cette lisière d'ivoire qui dit qu'elle est posée.

      La couleur est écrite en valeur fixe, comme les deux autres aplats de la
      page : un bleu de marque n'a pas de version claire et une version
      sombre, et l'encre ivoire posée dessus suit la même règle.
    */
    /*
      LE PIED DE PAGE EST UNE CARTE POSÉE SUR LE FOND DE PAGE.

      J'avais essayé de le marier à la section du dessus en passant TOUT au
      bleu nuit — enveloppe comprise. Le raccord était réussi, mais au prix
      du reste : la page basculait dans le sombre à l'équipe et n'en sortait
      plus, et la carte, posée sur sa propre couleur, cessait d'être une
      carte.

      Le mariage se fait autrement, et mieux : le bloc de l'équipe est
      devenu lui aussi une CARTE encastrée sur le fond de page. Les deux se
      suivent donc comme deux cartes de même famille, séparées par une
      lisière d'ivoire. C'est la répétition d'une forme qui les lie, pas la
      fusion de leurs fonds.

      Les 16 px conservés SOUS la carte ne sont pas un oubli de symétrie :
      sans eux, elle toucherait le bas de la fenêtre et redeviendrait une
      bande. C'est cette lisière qui dit qu'elle est posée.
    */
    <footer className="bg-ink px-5 pb-4 sm:px-8">
      {/*
        LE DÉGRADÉ REPREND LES TEINTES DU PLAN D'OUVERTURE.

        Trois couleurs relevées sur la vidéo du château : le bleu de l'heure
        bleue en haut à gauche, le vert profond des arbres au centre, et la
        lueur chaude des lanternes en bas à droite. Elles sont posées en
        halos superposés et animés très lentement, pour que la surface
        respire sans jamais attirer l'œil — on ne doit pas la regarder, on
        doit la sentir.

        POURQUOI DES HALOS ET PAS UN DÉGRADÉ LINÉAIRE : un dégradé linéaire a
        une direction, donc un début et une fin, et on le lit comme une
        transition. Des halos radiaux qui se chevauchent n'ont pas de sens de
        lecture — c'est ce qui leur donne cet aspect de matière plutôt que
        d'effet.

        L'animation est en `background-position` sur un fond surdimensionné :
        aucune géométrie ne change, donc aucun recalcul de mise en page. Elle
        s'arrête sous `prefers-reduced-motion` (voir `src/index.css`).
      */}
      <div
        data-entete="sombre"
        className="pied-liquide relative mx-auto w-full max-w-large overflow-hidden rounded-[8px] border border-[#F9F2E9]/10 px-6 pb-6 pt-10 text-[#F9F2E9] sm:px-8 sm:pb-7 sm:pt-12"
      >

        <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-10">
          {/* IMMOVIA + coordonnées */}
          <div>
            <span className="font-display text-[1.45rem] font-normal tracking-[-0.02em] text-[#F9F2E9]">
              {agency.name}
            </span>

            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={agency.phoneHref} className={`inline-flex items-center gap-2.5 ${linkClass}`}>
                  <Phone className="h-4 w-4 shrink-0 text-[#F9F2E9]/60" strokeWidth={1.6} aria-hidden="true" />
                  <span className="font-mono">{agency.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${agency.email}`}
                  className={`inline-flex items-center gap-2.5 ${linkClass}`}
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#F9F2E9]/60" strokeWidth={1.6} aria-hidden="true" />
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
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F9F2E9]/60" strokeWidth={1.6} aria-hidden="true" />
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
            <ul className="space-y-2 text-sm">
              {recent.map((p) => (
                <li key={p.reference}>
                  <Link to={`/bien/${p.reference}`} className={`group flex flex-col ${linkClass}`}>
                    <span>{p.titre}</span>
                    <span className="font-mono text-xs text-[#F9F2E9]/45">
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
            <ul className="space-y-2 text-sm">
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
            <ul className="space-y-2 text-sm">
              {legalFooterLinks(t).map((l) => (
                // La clé mêle l'adresse ET le libellé : deux entrées peuvent
                // mener au même endroit — « Mentions légales » et « Crédits
                // photos » pointent toutes deux vers la page légale, où les
                // crédits figurent — et l'adresse seule ne les distinguerait
                // pas.
                <li key={`${l.to || l.href}-${l.label}`}>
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
          <p className="relative mt-10 max-w-3xl border-t border-[#F9F2E9]/20 pt-6 text-[0.86rem] leading-relaxed text-[#F9F2E9]/60">
            {t('langue.contenuFr')}
          </p>
        ) : null}

        <div className="relative mt-10 flex flex-col gap-5 border-t border-[#F9F2E9]/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-[#F9F2E9]/55">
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
                    className="-m-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F9F2E9]/25 text-[#F9F2E9]/80 transition-colors hover:border-[#F9F2E9] hover:text-[#F9F2E9]"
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
