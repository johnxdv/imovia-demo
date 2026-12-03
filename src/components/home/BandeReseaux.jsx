import { Instagram } from 'lucide-react'
import { useLangue } from '../../lib/langue'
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

/** Nombre de cadres montrés tant qu'aucune publication n'est renseignée. */
const CADRES_VIDES = 5

export function BandeReseaux() {
  const { t } = useLangue()

  const cartes = PUBLICATIONS.length
    ? PUBLICATIONS
    : Array.from({ length: CADRES_VIDES }, (_, i) => ({
        cle: i,
        contenu: (
          <>
            <Instagram className="h-6 w-6 text-[#F9F2E9]/45" strokeWidth={1.4} aria-hidden="true" />
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#F9F2E9]/55">
              À remplir
            </span>
            <span className="text-[0.78rem] leading-snug text-[#F9F2E9]/40">
              {t('accueil.cadreVide')}
            </span>
          </>
        ),
      }))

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
