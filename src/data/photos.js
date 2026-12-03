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
  // ── Les trois vues « haut de gamme » ─────────────────────────────────
  //
  // Elles ne sont PAS dans le secteur de l'agence, et c'est assumé : elles
  // ne disent pas « voilà où nous vendons », elles donnent le ton. Le lieu
  // exact est écrit dans `lieu`, repris sur la page des mentions légales, et
  // lisible dans le texte alternatif — rien n'est présenté pour autre chose
  // que ce que c'est.
  vauxLeVicomte: {
    src: `${BASE}/vaux-le-vicomte.jpg`,
    alt: 'Le château de Vaux-le-Vicomte et ses parterres dessinés par Le Nôtre',
    lieu: 'Château de Vaux-le-Vicomte, Maincy (Seine-et-Marne)',
    auteur: 'Jean-Pol Grandmont',
    licence: 'CC BY 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by/4.0/deed.fr',
    source:
      'https://commons.wikimedia.org/wiki/File:0_Jardins_et_ch%C3%A2teau_de_Vaux-le-Vicomte_(6).JPG',
  },
  stanislasLanterne: {
    src: `${BASE}/stanislas-lanterne.jpg`,
    alt: 'Les ferronneries dorées de Jean Lamour, place Stanislas à Nancy',
    lieu: 'Place Stanislas, Nancy (Meurthe-et-Moselle)',
    auteur: 'PierreSelim',
    licence: 'CC BY-SA 3.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Place_Stanislas_-_Lumi%C3%A8re.jpg',
  },
  stanislasPorte: {
    src: `${BASE}/stanislas-porte.jpg`,
    alt: 'La couronne dorée d’une porte de la place Stanislas, à Nancy',
    lieu: 'Place Stanislas, Nancy (Meurthe-et-Moselle)',
    auteur: 'PierreSelim',
    licence: 'CC BY-SA 3.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Place_Stanislas_-_Porte.jpg',
  },
  metz: {
    src: `${BASE}/ville-metz.jpg`,
    alt: 'Le Temple Neuf de Metz, sur l’île du Petit-Saulcy',
    lieu: 'Metz',
    auteur: 'Flocci Nivis',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:20180922_Temple_neuf_de_Metz_03.jpg',
  },
  hundling: {
    src: `${BASE}/ville-hundling.jpg`,
    alt: 'L’église Saint-Jacques-le-Majeur de Hundling',
    lieu: 'Hundling',
    auteur: 'Aimelaime',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Hundling_Église_Saint-Jacques-le-Majeur.jpg',
  },
  folschviller: {
    src: `${BASE}/ville-folschviller.jpg`,
    alt: 'L’oratoire de Folschviller',
    lieu: 'Folschviller',
    auteur: 'Aimelaime',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Folschviller_oratoire.JPG',
  },
  porcelette: {
    src: `${BASE}/ville-porcelette.jpg`,
    alt: 'L’église Sainte-Croix de Porcelette',
    lieu: 'Porcelette',
    auteur: 'Benoît Stella',
    licence: 'CC BY-SA 3.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Porcelette_Église_Sainte-Croix_02.jpg',
  },
  rosbruck: {
    src: `${BASE}/ville-rosbruck.jpg`,
    alt: 'La mairie de Rosbruck',
    lieu: 'Rosbruck',
    auteur: 'Birckner Cyril',
    licence: 'CC BY-SA 3.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Mairie_rosbruck.JPG',
  },
  valmont: {
    src: `${BASE}/ville-valmont.jpg`,
    alt: 'L’église de Valmont',
    lieu: 'Valmont',
    auteur: 'Aimelaime',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Valmont_eglise.JPG',
  },
  hambach: {
    src: `${BASE}/ville-hambach.jpg`,
    alt: 'L’église Saint-Hubert de Hambach',
    lieu: 'Hambach',
    auteur: 'Aimelaime',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Hambach_Église_Saint-Hubert.jpg',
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
 * LES DIX COMMUNES OÙ L'AGENCE DIFFUSE ONT TOUTES LEUR VUE. La grille
 * montrait jusqu'ici des salons et des cuisines : le premier visuel d'une
 * annonce, faute de mieux. Un intérieur d'appartement répond à « voilà ce
 * qu'on y vend » ; la question posée par cette section est « où ? », et
 * seule une vue de la commune y répond.
 *
 * Ce sont, pour les villages, des églises et des mairies — ce que Wikimedia
 * Commons a de libre sur des communes de mille habitants. Ce n'est pas du
 * grand paysage, mais c'est le village, et un habitant le reconnaît.
 *
 * Rend `null` pour une commune absente : montrer la Blies au-dessus du nom
 * de Forbach dirait quelque chose de faux. Les communes sans vue retombent
 * alors sur le premier visuel d'un de leurs biens.
 */
const PAR_COMMUNE = {
  Sarreguemines: photosSecteur.sarregueminesPont,
  Forbach: photosSecteur.forbach,
  'Saint-Avold': photosSecteur.saintAvold,
  Diebling: photosSecteur.diebling,
  Metz: photosSecteur.metz,
  Hundling: photosSecteur.hundling,
  Folschviller: photosSecteur.folschviller,
  Porcelette: photosSecteur.porcelette,
  Rosbruck: photosSecteur.rosbruck,
  Valmont: photosSecteur.valmont,
  Hambach: photosSecteur.hambach,
}

export const photoDeLaCommune = (nom) => PAR_COMMUNE[nom] ?? null
