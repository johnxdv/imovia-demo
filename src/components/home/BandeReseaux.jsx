import { Instagram } from 'lucide-react'
import { useLangue } from '../../lib/langue'
import { agency } from '../../data/agency'
import { BlocEventail } from './BlocEventail'
import { AvisClients } from './AvisClients'

/**
 * EN DIRECT DE NOS RÉSEAUX.
 *
 * ════════════════════════════════════════════════════════════════════════
 *  EMPLACEMENTS À REMPLIR : les cartes attendent les publications Instagram
 *  de l'agence. Aucune image n'a été posée à leur place.
 * ════════════════════════════════════════════════════════════════════════
 *
 * POURQUOI DES CADRES VIDES PLUTÔT QUE DES IMAGES DE REMPLACEMENT : une photo
 * de banque dans un cadre Instagram donne à croire que l'agence publie ce
 * contenu-là. Les cadres restent vides et étiquetés — on voit exactement ce
 * qui manque, et où ça ira.
 *
 * COMMENT LES REMPLIR : remplacer `PUBLICATIONS` par la liste réelle, chaque
 * entrée portant sa vignette (`photo`), son lien (`href`) et sa légende
 * (`etiquette`). La mise en page ne change pas.
 *
 * ─── LE PIED DE BLOC A ÉTÉ RETIRÉ ───────────────────────────────────────
 *
 * Il portait deux choses. Une phrase de présentation — « Nos biens en visite
 * vidéo et les coins de Moselle que nous aimons » — qui expliquait des
 * vignettes dont on voit très bien ce qu'elles sont. Et un « Restez informé »
 * suivi des deux pastilles de réseaux, alors que le titre du bloc dit déjà
 * « en direct de nos réseaux » et que le pied de page porte les mêmes liens
 * trois cents pixels plus bas.
 *
 * Le bloc commence donc par son titre et enchaîne sur les cartes. Ce qu'on
 * retire d'un bloc lui profite plus souvent que ce qu'on y ajoute.
 */
const PUBLICATIONS = []

/** L'adresse du compte, prise à la source unique des profils de l'agence. */
const COMPTE = agency.social.find((r) => r.label === 'Instagram')?.href

export function BandeReseaux() {
  const { t } = useLangue()

  /*
   * CINQ CADRES « À REMPLIR » ÉTAIENT EN LIGNE, VISIBLES PAR LES CLIENTS.
   *
   * Ils tenaient la place des publications en attendant qu'on les y mette,
   * et c'était juste tant que le site n'était pas publié. Il l'est : un
   * visiteur y lisait « À remplir » cinq fois, ce qui dit de l'agence
   * exactement le contraire de ce que la section cherche à dire.
   *
   * Un seul cadre les remplace, qui mène au compte. La section tient sa
   * promesse — « Suivez-nous sur Instagram » — sans prétendre montrer des
   * publications qu'elle n'a pas. Elle redeviendra une galerie le jour où
   * `PUBLICATIONS` sera renseignée ; rien d'autre n'est à changer.
   */
  const cartes = PUBLICATIONS.length
    ? PUBLICATIONS
    : [
        {
          cle: 'compte',
          href: COMPTE,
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
      etiquettePrecedent={t('carrousel.precedentes')}
      etiquetteSuivant={t('carrousel.suivantes')}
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
