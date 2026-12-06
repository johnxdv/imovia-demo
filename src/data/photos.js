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
  sarregueminesPont: {
    src: `${BASE}/sarreguemines-pont.jpg`,
    alt: 'Le pont sur la Sarre à Sarreguemines',
    lieu: 'Sarreguemines',
    auteur: 'Gerd Eichmann',
    licence: 'CC BY 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Sarreguemines-56-Bruecke-2013-gje.jpg',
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

/**
 * ════════════════════════════════════════════════════════════════════════
 *  LES PHOTOGRAPHIES FOURNIES PAR L'AGENCE.
 * ════════════════════════════════════════════════════════════════════════
 *
 * ─── POURQUOI ELLES NE SONT PAS DANS `photosSecteur` ────────────────────
 *
 * `photosSecteur` n'est pas une collection d'images : c'est un registre de
 * licences. Chaque entrée y porte un auteur, une licence et un lien, et la
 * page des mentions légales rend ce registre en entier — c'est ce qui rend
 * la réutilisation des photos de Wikimedia Commons conforme.
 *
 * Celles-ci viennent de l'agence. Elles n'ont ni auteur tiers à nommer ni
 * licence à citer. Les ranger dans le même objet aurait eu l'une de deux
 * conséquences, toutes deux mauvaises : soit elles apparaissaient sur la
 * page des crédits avec des champs vides, soit il aurait fallu filtrer le
 * registre — et un registre qu'on filtre cesse d'être une garantie.
 *
 * Deux objets, deux natures. `creditsPhotos` continue de rendre tout
 * `photosSecteur`, donc une photo de Commons ajoutée sans crédit reste
 * impossible à publier par mégarde.
 *
 * ─── CE QUE LE TEXTE ALTERNATIF DIT, ET NE DIT PAS ──────────────────────
 *
 * Il DÉCRIT la vue, il ne la SITUE pas. Aucune de ces légendes n'affirme
 * « à Sarreguemines » ou « dans le secteur » : le site d'une agence dont
 * tout l'argument est d'être d'ici ne peut pas se permettre de nommer une
 * commune au-dessus d'une image qui n'en vient pas. Elles donnent le ton,
 * et c'est tout ce qu'on leur demande.
 */
const AGENCE = '/images/agence'

export const photosAgence = {
  /** La maison d'architecte à la tombée du jour — le chapitre « on ne vit pas ici par hasard ». */
  maisonNuit: {
    src: `${AGENCE}/maison-nuit.jpg`,
    alt: 'Une maison d’architecte en bois sombre et pierre claire, ses baies éclairées à la tombée du jour, en lisière de forêt',
  },
  /** La demeure et son parc, vue du ciel. */
  demeure: {
    src: `${AGENCE}/demeure.jpg`,
    alt: 'Une demeure de caractère en pierre dorée, sa tourelle et ses parterres de buis, vue du ciel au soleil levant',
  },
  villaPiscine: {
    src: `${AGENCE}/villa-piscine.jpg`,
    alt: 'Une villa contemporaine en pierre et verre, sa piscine et son parc, au crépuscule',
  },
  etangAube: {
    src: `${AGENCE}/etang-aube.jpg`,
    alt: 'Un ponton de bois sur un étang au petit matin, la brume sur l’eau et la forêt en face',
  },
  villageCanal: {
    src: `${AGENCE}/village-canal.jpg`,
    alt: 'Un village de maisons à colombages le long d’un canal, dominé par les ruines d’un château',
  },
  rocherChapelle: {
    src: `${AGENCE}/rocher-chapelle.jpg`,
    alt: 'Une chapelle au sommet d’un rocher de grès rose, au-dessus des forêts et de la brume, vue de drone',
  },
  sommetNuages: {
    src: `${AGENCE}/sommet-nuages.jpg`,
    alt: 'Un petit temple de pierre sur un sommet rocheux, au-dessus d’une mer de nuages',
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
