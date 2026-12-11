import { Instagram } from 'lucide-react'
import { useLangue } from '../../lib/langue'
import { publications, compteInstagram, arobaseInstagram } from '../../data/instagram'
import { BlocEventail } from './BlocEventail'
import { AvisClients } from './AvisClients'

/**
 * EN DIRECT DE NOS RÉSEAUX.
 *
 * ─── CE QUE CE BLOC A ÉTÉ, ET CE QU'IL EST ──────────────────────────────
 *
 * Il a d'abord montré cinq cadres pointillés marqués « À remplir », qui
 * tenaient la place des publications. C'était juste avant la mise en ligne ;
 * ça ne l'était plus après, et un visiteur y lisait cinq fois qu'il manquait
 * quelque chose.
 *
 * Ils ont ensuite cédé la place à une carte unique menant au compte. Honnête,
 * mais à côté de la demande : une section intitulée « Suivez-nous sur
 * Instagram » qui ne montre aucune publication demande au visiteur de partir
 * voir ailleurs ce qu'elle aurait pu lui montrer.
 *
 * Elle montre maintenant les douze dernières publications, avec leur aperçu,
 * leur date et leur lien. Le relevé et ses limites sont dans
 * `src/data/instagram.js`.
 *
 * ─── LE REPLI N'A PAS DISPARU ───────────────────────────────────────────
 *
 * Si `publications` se vide — relevé effacé, images absentes — la carte
 * « compte » revient d'elle-même. Une section qui disparaîtrait laisserait un
 * trou entre deux chapitres de l'accueil ; une section qui ment serait pire.
 *
 * ─── LE PIED DE BLOC A ÉTÉ RETIRÉ, PUIS UNE LIGNE EST REVENUE ───────────
 *
 * Il portait une phrase de présentation et un « Restez informé » doublant le
 * pied de page. Les deux sont partis. Ce qui revient est une seule ligne :
 * l'arobase du compte, et le lien pour le suivre — la porte que les cartes
 * n'ouvrent plus, puisqu'elles mènent chacune à une publication précise.
 */

/** La date d'une publication, écrite dans la langue affichée. */
function dateCourte(iso, langue) {
  const d = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat(langue === 'de' ? 'de-DE' : 'fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d)
}

export function BandeReseaux() {
  const { t, langue } = useLangue()

  const cartes = publications.length
    ? publications.map((p) => ({
        cle: p.code,
        photo: p.photo,
        alt: p.alt,
        href: p.href,
        externe: true,
        badge: p.type === 'reel' ? 'video' : undefined,
        etiquette: dateCourte(p.date, langue),
      }))
    : [
        {
          cle: 'compte',
          href: compteInstagram,
          externe: true,
          contenu: (
            <>
              <Instagram
                className="h-7 w-7 text-[#C9A66B]"
                strokeWidth={1.4}
                aria-hidden="true"
              />
              <span className="text-[0.85rem] leading-snug text-[#F9F2E9]/85">
                {t('accueil.suivreInstagram')}
              </span>
            </>
          ),
        },
      ]

  return (
    <BlocEventail
      titreHaut={t('accueil.reseauxTitreA')}
      titreBas={t('accueil.reseauxTitreB')}
      cartes={cartes}
      /* 3/4 EST LE RAPPORT LE MOINS PÉNALISANT, et c'est le seul argument.
         Le fil mêle des carrés (640 × 640) et des aperçus de reels
         (360 × 640). Un cadre carré couperait un tiers de la hauteur des
         reels ; un cadre 9/16 couperait un tiers de la largeur des carrés.
         Le 3/4 partage la perte entre les deux et ne sacrifie ni l'un ni
         l'autre. */
      ratio="aspect-[3/4]"
      etiquettePrecedent={t('carrousel.precedentes')}
      etiquetteSuivant={t('carrousel.suivantes')}
      pied={
        <a
          href={compteInstagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 text-[0.9rem] text-[#F9F2E9]/70 transition-colors duration-300 ease-plan hover:text-[#F9F2E9]"
        >
          <Instagram className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
          <span>{t('accueil.suivreInstagram')}</span>
          <span className="font-mono text-[0.78rem] text-[#F9F2E9]/55">{arobaseInstagram}</span>
        </a>
      }
      // ENCASTRÉ COMME LES AUTRES. Ce bloc était le seul à courir d'un bord
      // à l'autre, au milieu de quatre cartes de 1 280 px. Une seule bande
      // pleine largeur dans une pile de cartes ne se lit pas comme un
      // parti : elle se lit comme un oubli.
      //
      // Il reste UN SEUL BLOC — une section, un aplat, un dégradé du haut
      // jusqu'en bas, les avis dedans. L'encastrement ne change que sa
      // largeur ; il ne le coupe en rien.
      encastre
      // La bande des avis vit DANS ce bloc : une seule section, un seul
      // aplat, un seul dégradé du haut jusqu'en bas.
      apres={<AvisClients />}
    />
  )
}
