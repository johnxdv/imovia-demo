import { communesAvecArticle, communesSecteur, urlAgence } from '../data/secteur'
import { allProperties, isDiffuse } from './properties'

/**
 * LE SECTEUR, RANGÉ — de quoi alimenter un menu sans inventer de destination.
 *
 * Le dépôt savait déjà deux choses séparément : les cent onze communes
 * desservies, avec leur distance relevée (`src/data/secteur.js`), et les biens
 * diffusés, avec leur commune (`src/lib/properties.js`). Il ne les avait jamais
 * croisées. Ce fichier le fait, parce qu'un menu qui propose « nos communes »
 * doit distinguer trois cas qui n'ont rien à voir :
 *
 *   — la commune où il y a un bien À VOIR MAINTENANT : on y envoie la
 *     recherche filtrée, le visiteur voit des annonces ;
 *   — la commune qui a une PAGE rédigée : on y envoie la page ;
 *   — la commune simplement desservie : elle n'a rien à montrer, et on ne lui
 *     fabrique pas une page pour autant.
 *
 * Ce dernier point n'est pas un choix pris ici : `src/data/secteur.js` l'a déjà
 * tranché, et son commentaire est sans ambiguïté — « un slug de commune
 * desservie mais sans article doit rendre un 404, pas un gabarit vide ». Cent
 * onze pages se distinguant par un nom et une distance seraient lues par
 * n'importe quel moteur pour ce qu'elles sont : un gabarit dupliqué cent onze
 * fois. Le menu respecte donc la règle au lieu de la contourner.
 */

/** Combien de biens diffusés par commune. */
const compteParVille = allProperties.filter(isDiffuse).reduce((acc, bien) => {
  if (bien.ville) acc[bien.ville] = (acc[bien.ville] || 0) + 1
  return acc
}, {})

const slugsAvecPage = new Set(communesAvecArticle.map((c) => c.slug))

/**
 * Chaque commune du secteur, avec ce qu'elle a réellement à offrir.
 *
 * `href` suit l'ordre de préférence décrit plus haut, et vaut `null` pour une
 * commune qui n'a ni bien ni page : le menu l'affiche alors en texte, pas en
 * lien. Un lien qui mène à une page vide coûte plus cher qu'une absence de
 * lien.
 */
export const communesEnrichies = communesSecteur.map((commune) => {
  const biens = compteParVille[commune.nom] || 0
  const aUnePage = slugsAvecPage.has(commune.slug)

  return {
    ...commune,
    biens,
    aUnePage,
    href: biens
      ? `/acheter?ville=${encodeURIComponent(commune.nom)}`
      : aUnePage
        ? urlAgence(commune.nom)
        : null,
  }
})

/**
 * LES TROIS BANDES DE DISTANCE.
 *
 * Les bornes sortent de l'histogramme des cent onze distances relevées, pas
 * d'une intuition. Compté par anneaux de 2,5 km, le secteur donne 3, 7, 15, 15,
 * 18, 16, 15 puis 22 communes : trois voisines immédiates, et ensuite une
 * densité presque constante jusqu'à la limite de 19,8 km. Il n'y a donc aucun
 * creux naturel où couper.
 *
 * Coupé à 10 et 15 km, cela fait 42, 32 et 37 communes — trois groupes
 * d'équilibre comparable, sur des bornes rondes qu'un visiteur lit sans y
 * penser. Mon premier découpage, à 5 et 12 km, donnait 10, 44 et 57 : une
 * colonne squelettique à côté d'une colonne de cinquante-sept noms.
 *
 * Et la distance est le bon critère ici : c'est la question que pose quelqu'un
 * qui cherche une agence — à quelle distance de chez moi se trouve-t-elle.
 */
/*
 * Les bandes ne portent que leur CLÉ et leur BORNE. Leur intitulé et leur
 * libellé de distance vivent dans le dictionnaire (`menu.aProximite`,
 * `menu.moins10`…), parce qu'ils existent en deux langues. Les laisser aussi
 * ici aurait créé deux sources pour la même phrase, dont une seule serait
 * traduite — et c'est toujours celle-là qui finit à l'écran.
 */
export const BANDES = [
  { cle: 'proche', max: 10 },
  { cle: 'alentours', max: 15 },
  { cle: 'loin', max: Infinity },
]

/** Les communes d'une bande, les plus proches d'abord. */
export const communesDeLaBande = (cle) => {
  const index = BANDES.findIndex((b) => b.cle === cle)
  if (index < 0) return []
  const min = index === 0 ? -1 : BANDES[index - 1].max
  const { max } = BANDES[index]
  return communesEnrichies
    .filter((c) => c.distanceKm > min && c.distanceKm <= max)
    .sort((a, b) => a.distanceKm - b.distanceKm)
}

/** Les communes où il y a un bien à voir, la mieux pourvue d'abord. */
export const communesAvecBiens = communesEnrichies
  .filter((c) => c.biens > 0)
  .sort((a, b) => b.biens - a.biens || a.nom.localeCompare(b.nom, 'fr'))

/**
 * Les villes des annonces qui ne sont PAS dans le secteur relevé.
 *
 * L'agence diffuse des biens à Metz ou Forbach, qui ne figurent pas dans les
 * cent onze communes de proximité. Les ignorer effacerait du menu des biens
 * réellement en vente ; les ajouter au secteur serait faux. Elles ont donc leur
 * propre liste.
 */
export const villesHorsSecteur = Object.keys(compteParVille)
  .filter((ville) => !communesSecteur.some((c) => c.nom === ville))
  .map((ville) => ({
    nom: ville,
    biens: compteParVille[ville],
    href: `/acheter?ville=${encodeURIComponent(ville)}`,
  }))
  .sort((a, b) => b.biens - a.biens || a.nom.localeCompare(b.nom, 'fr'))

export const nombreCommunes = communesSecteur.length
