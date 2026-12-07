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

/*
 * PLUS AUCUNE ÉGLISE DANS LES VIGNETTES DE COMMUNES.
 *
 * Huit des onze vues étaient un édifice religieux — abbatiale, oratoire,
 * église de village. Sur une grille intitulée « Trouvez votre bien, commune
 * par commune », cela ne disait pas le territoire : cela donnait au site
 * l'allure d'un annuaire paroissial.
 *
 * Elles sont retirées. Deux ont trouvé une remplaçante sur Wikimedia Commons
 * — le village de Porcelette vu des champs, un parc au bord de l'eau à Metz.
 * Pour les six autres, Commons n'a RIEN d'utilisable : ces villages n'y sont
 * photographiés que par leur église, leur monument aux morts, leur blason ou
 * leur carte d'état-major. Vérifié commune par commune, par catégorie et en
 * recherche plein texte.
 *
 * Elles n'ont donc plus de vue, et `GrilleVilles` retombe alors sur la
 * première photographie d'un bien réellement diffusé là-bas. C'est moins
 * évocateur qu'un paysage, mais c'est vrai : on montre une maison de la
 * commune plutôt qu'un paysage qui n'en vient pas.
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
  metz: {
    src: `${BASE}/ville-metz.jpg`,
    alt: 'Un parc au bord de l’eau à Metz',
    lieu: 'Metz',
    auteur: 'Nesim',
    licence: 'CC BY-SA 3.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:City_park_in_Metz.JPG',
  },
  porcelette: {
    src: `${BASE}/ville-porcelette.jpg`,
    alt: 'Le village de Porcelette vu depuis les champs',
    lieu: 'Porcelette',
    auteur: 'Elge001',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Vue_du_village_de_Porcelette.JPG',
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
 * Cinq communes seulement y figurent, et c'est volontaire : ce sont celles
 * dont Wikimedia Commons offre une vue qui ne soit pas un édifice religieux.
 * Le détail du tri est en tête de `photosSecteur`.
 *
 * Rend `null` pour une commune absente : montrer la Blies au-dessus du nom
 * de Forbach dirait quelque chose de faux. Les communes sans vue retombent
 * alors sur le premier visuel d'un de leurs biens.
 */
const PAR_COMMUNE = {
  Sarreguemines: photosSecteur.sarregueminesPont,
  Forbach: photosSecteur.forbach,
  Metz: photosSecteur.metz,
  Porcelette: photosSecteur.porcelette,
  Rosbruck: photosSecteur.rosbruck,
}

export const photoDeLaCommune = (nom) => PAR_COMMUNE[nom] ?? null
