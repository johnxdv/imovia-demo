import { Ouverture } from '../components/layout/Ouverture'
import { Hero } from '../components/home/Hero'
import { CarrouselBiens } from '../components/home/CarrouselBiens'
import { GrilleVilles } from '../components/home/GrilleVilles'
import { BandeReseaux } from '../components/home/BandeReseaux'
import { BlocEquipe } from '../components/home/BlocEquipe'
import { ArtDeVivre } from '../components/home/ArtDeVivre'
import { availableFor } from '../lib/properties'
import { useLangue } from '../lib/langue'

// Photo d'ouverture de la section « À propos » — les bords de la Sarre à
// Sarreguemines, fournie par l'agence et déclinée en quatre largeurs. Le
// recadrage reste au `object-cover` : l'image n'est jamais étirée.

// LE BLOC « À PROPOS » A ÉTÉ RETIRÉ, PAS DÉPLACÉ.
//
// C'étaient deux colonnes : trois paragraphes de présentation à gauche, une
// photographie à droite. Il disait des choses justes, et il les disait comme
// une plaquette. La référence traite ce moment autrement — une image pleine
// page et une seule phrase —, et c'est `ArtDeVivre` qui tient désormais ce
// rôle, avec les mots de l'agence et une vue de la vallée de la Blies.
//
// Rien n'est perdu : la page `/equipe` porte la présentation longue, et c'est
// sa place.

// Rythme du défilement automatique et délai de reprise après une action
// manuelle — assez long pour ne pas reprendre la main sous les doigts du
// visiteur, assez court pour que la bande reparte d'elle-même.
const DEFILEMENT_MS = 4500
const REPRISE_APRES_ACTION_MS = 9000

// TROIS SECTIONS ONT ÉTÉ RETIRÉES D'ICI, et leur contenu n'est pas perdu.
//
// « Vous avez un bien à vendre ? » : un appel à l'estimation en pleine page,
// alors que le bouton doré de la barre y mène depuis n'importe quel écran et
// que le panneau « Vendre » lui consacre une colonne. C'était la troisième
// fois qu'on proposait la même chose.
//
// « Une équipe engagée, à vos côtés » : devenue `BlocEquipe`, sur la même
// direction artistique que les réseaux et les avis.
//
// « Envie de faire de l'immobilier autrement ? » : un écran entier pour une
// invitation à candidater. Elle tient désormais dans la troisième carte du
// bloc équipe — celle qui n'a pas de portrait, justement parce que la place
// est à prendre.


export default function Home() {
  const { t } = useLangue()
  const aVendre = availableFor('vente')
  const aLouer = availableFor('location')

  return (
    <>
      {/* Le rideau d'ouverture. Rendu sans condition : il n'a aucun état,
          et c'est `data-intro` sur <html> qui décide s'il existe. Posé ici
          plutôt que dans `App` parce qu'il n'appartient qu'à l'accueil —
          comme l'attribut lui-même. */}
      <Ouverture />

      <Hero />

      <CarrouselBiens
        titre={
          <>
            {t('accueil.titreVente')}
            <em className="font-normal italic">{t('accueil.titreVenteEm')}</em>
          </>
        }
        chapeau={t('accueil.chapeauVente')}
        biens={aVendre}
        lienTout={{ to: '/acheter', label: t('accueil.voirVentes') }}
      />

      {/* LE SECOND RUBAN DÉFILE DANS L'AUTRE SENS, et porte sa pastille.

          Les deux rubans avançaient vers la droite, à la même vitesse, l'un
          sous l'autre : on les lisait comme un seul tapis de cartes, et rien
          ne disait que les secondes étaient des loyers. Inverser le sens
          sépare les deux mouvements sans ajouter la moindre cloison — c'est
          l'œil qui fait le partage, parce qu'il ne peut pas suivre les deux
          dans la même direction.

          `sens={-1}` fait reculer le ruban ; la liste étant doublée, le
          repli est symétrique et la boucle reste sans couture (voir
          `CarrouselBiens`). */}
      <CarrouselBiens
        badge={t('accueil.badgeLouer')}
        titre={
          <>
            {t('accueil.enLocation')}
            <em className="font-normal italic">{t('accueil.enLocationEm')}</em>
          </>
        }
        serre
        sens={-1}
        biens={aLouer}
        lienTout={{ to: '/louer', label: t('accueil.voirLocations') }}
      />

      {/* LES VILLES, puis les réseaux, puis la respiration.
          On a vu ce qu'il y a à vendre et à louer ; la question suivante est
          « où ? », puis « à quoi ça ressemble », puis « qui êtes-vous ». */}
      <GrilleVilles />

      {/* LES TROIS BLOCS BRUNS SE SUIVENT, et c'est voulu : réseaux, avis,
          équipe partagent la même direction artistique et forment un seul
          mouvement — ce que l'agence publie, ce qu'on dit d'elle, qui elle
          est. Les séparer aurait dissous l'effet. */}
      <BandeReseaux />

      {/* La respiration : une photographie, pleine page, et ce qu'IMMOVIA
          met en avant. */}
      <ArtDeVivre />

      {/* « Parlons de votre projet » n'est plus une section à part : elle
          est repliée sous les visages de l'équipe, c'est-à-dire à l'endroit
          exact où la question de les appeler se pose. Un écran entier pour
          une adresse et des horaires, c'était trois secondes de défilement
          pour trois lignes. */}
      <BlocEquipe />

      {/* CE QUI A ÉTÉ RETIRÉ DE L'ACCUEIL, ET POURQUOI.

          « Pourquoi nous choisir » : quatre piliers dépliables. Leur contenu
          n'est pas perdu — il est devenu ce qu'IMMOVIA met en avant, sous la
          photographie de la bande « vie en Moselle-Est », où il tombe au bon
          moment plutôt que dans une section à lui.

          « La lettre d'IMMOVIA » : un formulaire d'inscription qui n'était
          relié à rien. Une page d'accueil n'a pas à porter un champ qui ne
          mène nulle part.

          Les trois étapes « Acheter / Louer / Vendre » : la barre les porte
          déjà, et chacune a son panneau. Les répéter en bas de page, c'est
          proposer une troisième fois ce qu'on a proposé deux fois.

          LE JOURNAL N'EST PLUS SUR L'ACCUEIL non plus.
          Il reste atteignable depuis la barre (« Le journal », à droite du
          logo), depuis le panneau « L'agence » et depuis le pied de page. Les
          articles s'adressent d'abord aux moteurs ; leur donner une section de
          la page d'accueil, c'était pousser vers la lecture quelqu'un venu
          chercher un bien. */}
    </>
  )
}
