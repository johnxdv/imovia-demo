/**
 * LES PHOTOGRAPHIES DU SECTEUR, ET LEURS CRÉDITS.
 *
 * ─── POURQUOI CE FICHIER EXISTE, ET POURQUOI IL N'EST PAS FACULTATIF ─────
 *
 * Ces images viennent de Wikimedia Commons. Elles sont libres, mais pas sans
 * condition : CC BY et CC BY-SA imposent de nommer l'auteur, d'indiquer la
 * licence et de lier vers elle. Une photo libre publiée sans crédit est un
 * manquement à la licence, pas une négligence de forme — et sur le site d'une
 * agence, c'est le genre de détail qui se remarque.
 *
 * Les crédits sont donc une DONNÉE, pas une ligne de texte perdue dans un
 * gabarit : chaque image porte les siens, et la page des mentions légales les
 * rend tous. Ajouter une photo sans remplir son entrée ici, c'est la publier
 * sans crédit.
 *
 * ─── POURQUOI DE VRAIES PHOTOS DU SECTEUR ───────────────────────────────
 *
 * Une banque d'images aurait donné de plus belles vues — et de nulle part. Un
 * habitant de Sarreguemines reconnaît son pont sur la Sarre et l'église
 * Saint-Nicolas ; il ne reconnaît aucune villa de catalogue. Pour une agence
 * dont tout l'argument est d'être d'ici, c'est l'écart entre « nous
 * connaissons le secteur » et « nous avons acheté des images ».
 *
 * ─── UNE PRÉCISION SUR LE PÉRIMÈTRE ─────────────────────────────────────
 *
 * Sarrebourg ne figure pas ici : la ville est à une centaine de kilomètres de
 * Diebling et n'appartient pas aux cent onze communes du secteur relevé dans
 * `scripts/_data/communes-secteur.json`. Les lieux retenus sont ceux où
 * l'agence travaille réellement — Diebling, Sarreguemines, Forbach,
 * Saint-Avold et la vallée de la Blies.
 */

const BASE = '/images/secteur'

export const photosSecteur = {
  bliesVallee: {
    src: `${BASE}/blies-vallee.jpg`,
    alt: 'La vallée de la Blies, le long du chemin frontalier, entre la Moselle et la Sarre',
    lieu: 'Vallée de la Blies',
    auteur: 'Flocci Nivis',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:20180623Blies-Grenz-Weg_09.jpg',
  },
  bliesAutomne: {
    src: `${BASE}/blies-automne.jpg`,
    alt: 'Le chemin frontalier de la Blies en automne',
    lieu: 'La Blies',
    auteur: 'Flocci Nivis',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:20191109Blies-Grenz-Weg_29.jpg',
  },
  sarregueminesPont: {
    src: `${BASE}/sarreguemines-pont.jpg`,
    alt: 'Le pont sur la Sarre à Sarreguemines',
    lieu: 'Sarreguemines',
    auteur: 'Gerd Eichmann',
    licence: 'CC BY 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Sarreguemines-56-Bruecke-2013-gje.jpg',
  },
  sarregueminesEglise: {
    src: `${BASE}/sarreguemines-eglise.jpg`,
    alt: 'L’église Saint-Nicolas de Sarreguemines',
    lieu: 'Sarreguemines',
    auteur: 'Cmcmcm1',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Sarreguemines,_Saint-Nicolas_(1).jpg',
  },
  forbach: {
    src: `${BASE}/forbach.jpg`,
    alt: 'Vue de Forbach',
    lieu: 'Forbach',
    auteur: 'Flocci Nivis',
    licence: 'CC BY 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:20200813_Forbach_01.jpg',
  },
  saintAvold: {
    src: `${BASE}/saint-avold.jpg`,
    alt: 'L’abbatiale Saint-Nabor de Saint-Avold',
    lieu: 'Saint-Avold',
    auteur: 'Benoît Stella',
    licence: 'CC BY-SA 3.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Saint-Avold_Abbatiale_Saint-Nabor_06.jpg',
  },
  nancyStanislas: {
    src: `${BASE}/nancy-stanislas.jpg`,
    alt: 'Les grilles dorées de Jean Lamour, place Stanislas à Nancy',
    lieu: 'Place Stanislas, Nancy',
    auteur: 'Musicaline',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source:
      'https://commons.wikimedia.org/wiki/File:54-Nancy-Place_Stanislas-Grilles_Jean_Lamour-2018.jpg',
  },
  diebling: {
    src: `${BASE}/diebling.jpg`,
    alt: 'L’église Saint-Wendelin de Diebling, commune du siège de l’agence',
    lieu: 'Diebling',
    auteur: 'Aimelaime',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Diebling_Église_Saint-Wendelin.jpg',
  },
}

/** La liste à plat, pour la page des mentions légales. */
export const creditsPhotos = Object.values(photosSecteur)

/**
 * La photographie associée à une commune, s'il y en a une.
 *
 * Rend `null` plutôt qu'une image par défaut : montrer la Blies au-dessus du
 * nom de Metz dirait quelque chose de faux. Les communes sans photo retombent
 * sur le premier visuel d'un de leurs biens.
 */
const PAR_COMMUNE = {
  Sarreguemines: photosSecteur.sarregueminesPont,
  Forbach: photosSecteur.forbach,
  'Saint-Avold': photosSecteur.saintAvold,
  Diebling: photosSecteur.diebling,
}

export const photoDeLaCommune = (nom) => PAR_COMMUNE[nom] ?? null
