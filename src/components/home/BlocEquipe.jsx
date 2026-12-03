import { useLangue } from '../../lib/langue'
import { team } from '../../data/team'
import { BlocEventail } from './BlocEventail'

/**
 * L'ÉQUIPE — mêmes cartes que les réseaux et les avis.
 *
 * Les deux conseillers de l'agence, puis une TROISIÈME CARTE SANS
 * PHOTOGRAPHIE qui mène au recrutement. Elle n'est pas un emplacement vide
 * en attente d'un portrait : c'est une invitation, et c'est pour cela qu'elle
 * porte un texte plutôt qu'une image.
 *
 * Elle remplace à elle seule la section « Envie de faire de l'immobilier
 * autrement ? », qui occupait un écran entier pour dire la même chose.
 *
 * Les portraits et les rôles viennent de `src/data/team.js` — une seule
 * source, partagée avec la page Équipe. Un conseiller qui arrive ou qui part
 * y est renseigné une fois.
 */
export function BlocEquipe() {
  const { t } = useLangue()

  const cartes = [
    ...team.map((m) => ({
      cle: m.id,
      photo: m.photo?.src,
      alt: `${m.nom} — ${m.role}`,
      etiquette: m.nom,
      sousEtiquette: m.role,
      href: '/equipe',
    })),
    {
      cle: 'rejoindre',
      href: '/recrutement',
      contenu: (
        <span className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
          <span className="font-display text-[1.7rem] font-normal leading-[1.15] tracking-[-0.03em] text-[#F9F2E9]">
            {t('menu.rejoindre')}
          </span>
          <span className="text-[0.82rem] leading-relaxed text-[#F9F2E9]/60">
            {t('accueil.rejoindreTexte')}
          </span>
        </span>
      ),
    },
  ]

  return (
    <BlocEventail
      titreHaut={t('accueil.equipeTitreA')}
      titreBas={t('accueil.equipeTitreB')}
      cartes={cartes}
      ratio="aspect-[3/4]"
      texte={t('accueil.equipeTexte')}
      etiquettePrecedent={t('carrousel.precedent')}
      etiquetteSuivant={t('carrousel.suivant')}
    />
  )
}
