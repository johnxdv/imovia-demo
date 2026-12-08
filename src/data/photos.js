/**
 * LE FONDS DE PAYSAGES, ET SES CRÉDITS.
 *
 * ─── CE QUI A CHANGÉ, ET POURQUOI ───────────────────────────────────────
 *
 * Ce fichier portait jusqu'au 8 décembre 2026 un principe inverse : « de
 * vraies photos du secteur », sur l'idée qu'un habitant de Sarreguemines
 * reconnaît son pont et ne reconnaît aucune villa de catalogue.
 *
 * L'épreuve des faits a tranché contre lui. Les communes où l'agence
 * travaille — Hundling, Folschviller, Valmont, Hambach — ne sont
 * photographiées sur Wikimedia Commons que par leur église, leur mairie,
 * leur monument aux morts ou une rue. Respecter la règle donnait donc une
 * grille de clochers et de façades grises, et l'enfreindre donnait des
 * vignettes quelconques. Les deux étaient mauvais, et pour la même raison :
 * on avait fait de la localisation une contrainte plus forte que la beauté,
 * sur une bande d'images dont le seul travail est de donner envie.
 *
 * LE PRINCIPE EST DONC RENVERSÉ, à la demande du client : la beauté passe
 * avant le lieu. Ces photographies n'ont pas à représenter la commune
 * au-dessus de laquelle elles se trouvent, et pour la plupart elles n'en
 * viennent pas.
 *
 * ─── CE QUE LE TEXTE ALTERNATIF DIT, ET NE DIT JAMAIS ───────────────────
 *
 * Il DÉCRIT la vue, il ne la SITUE pas. Aucune de ces légendes ne nomme une
 * commune, un pays ni une région : le nom de la commune est écrit juste
 * au-dessus de l'image, et une légende qui dirait « à Forbach » sous un
 * étang finlandais serait une affirmation fausse — pas une approximation.
 * Décrire sans situer est la seule façon honnête d'illustrer ainsi.
 *
 * ─── CE QU'AUCUNE DE CES IMAGES NE MONTRE ───────────────────────────────
 *
 * Ni rue, ni route comme sujet, ni mairie, ni édifice religieux, ni
 * monument, ni véhicule, ni enseigne, ni personne reconnaissable, ni bien
 * de l'agence. La grille montre des paysages, et rien d'autre.
 *
 * ─── POURQUOI LES CRÉDITS SONT UNE DONNÉE ───────────────────────────────
 *
 * Ces images viennent de Wikimedia Commons. Elles sont libres, mais pas sans
 * condition : CC BY et CC BY-SA imposent de nommer l'auteur, d'indiquer la
 * licence et de lier vers elle. Une photo libre publiée sans crédit est un
 * manquement à la licence, pas une négligence de forme.
 *
 * Chaque image porte donc les siens, et la page des mentions légales les
 * rend tous. Ajouter une photo sans remplir son entrée ici, c'est la publier
 * sans crédit.
 *
 * ─── CE QUI A ÉTÉ RETIRÉ DU REGISTRE ────────────────────────────────────
 *
 * Les cinq vues du secteur (le pont sur la Sarre, Forbach, un parc à Metz,
 * Porcelette, la mairie de Rosbruck) ne sont plus affichées nulle part et ne
 * peuvent plus l'être : leurs entrées partent donc du registre, et la page
 * des crédits cesse de nommer des auteurs dont on ne publie plus rien. Les
 * FICHIERS restent en place — rien n'est supprimé, et les remettre ne
 * demande que de réécrire leur entrée.
 *
 * Le registre couvre en revanche TOUT le fonds, y compris les deux ou trois
 * paysages que la grille d'aujourd'hui n'atteint pas faute de communes. Ils
 * s'afficheront dès qu'une commune s'ajoutera, et créditer une image de plus
 * ne coûte rien ; l'oublier le jour où elle paraît coûterait la licence.
 */
const BASE = '/images/secteur'

/**
 * Chaque entrée : la source, ce qu'on y voit, et de quoi créditer.
 *
 * `position` est facultatif. Les fichiers sont déjà recadrés en 4/5, qui est
 * exactement le rapport du cadre : le centrage par défaut convient donc, et
 * ce réglage n'est là que pour une image future dont le sujet serait
 * décentré.
 */
export const photosSecteur = {
  paysage01: {
    src: `${BASE}/paysage-01.jpg`,
    alt: 'Des arbres dans la brume au lever du jour, le ciel doré au-dessus des champs',
    auteur: 'Dietmar Rabich',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Kirchspiel,_B%C3%B6rnste,_Felder_und_B%C3%A4ume_--_2017_--_3160-6.jpg',
  },
  paysage02: {
    src: `${BASE}/paysage-02.jpg`,
    alt: 'Deux grands chênes couverts de givre au bord d’un champ gelé',
    auteur: 'Dietmar Rabich',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Kirchspiel,_Dernekamp,_B%C3%A4ume_--_2021_--_9397.jpg',
  },
  paysage03: {
    src: `${BASE}/paysage-03.jpg`,
    alt: 'Une lisière d’arbres nus à contre-jour, le soleil bas entre les troncs',
    auteur: 'Dietmar Rabich',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Umland_--_2014_--_7056.jpg',
  },
  paysage04: {
    src: `${BASE}/paysage-04.jpg`,
    alt: 'Des arbres centenaires dans la brume, au-dessus d’une prairie verte',
    auteur: 'Dietmar Rabich',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Fanal_(Madeira,_Portugal),_Lorbeerwald_--_2025_--_1532.jpg',
  },
  paysage05: {
    src: `${BASE}/paysage-05.jpg`,
    alt: 'Une forêt d’automne reflétée dans l’eau calme d’un lac, sous une écharpe de brume',
    auteur: 'Eric Kilby',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Foggy_Reflections_-_Loch_Tummel.jpg',
  },
  paysage06: {
    src: `${BASE}/paysage-06.jpg`,
    alt: 'Une cascade qui dévale une gorge couverte de mousse et de fougères',
    auteur: 'Dietmar Rabich',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:G%C3%BCtenbach,_Teichschlucht_--_2025_--_7668.jpg',
  },
  paysage07: {
    src: `${BASE}/paysage-07.jpg`,
    alt: 'Une lande de bruyère en fleur au couchant, un arbre isolé en silhouette',
    auteur: 'Dietmar Rabich',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Haltern_am_See,_Westruper_Heide_--_2015_--_8306-10.jpg',
  },
  paysage08: {
    src: `${BASE}/paysage-08.jpg`,
    alt: 'Une tourbière dans la brume du matin, des pins grêles reflétés dans l’eau',
    auteur: 'Abrget47j',
    licence: 'CC BY-SA 3.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/3.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Hommikune_udu_Kakerdaja_rabas.jpg',
  },
  paysage09: {
    src: `${BASE}/paysage-09.jpg`,
    alt: 'Un étang au petit matin, la forêt rousse estompée par la brume',
    auteur: 'King of Hearts',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Marshfield_Pond_October_2021_003.jpg',
  },
  paysage10: {
    src: `${BASE}/paysage-10.jpg`,
    alt: 'Un érable écarlate au bord d’un étang, ses couleurs reflétées dans l’eau',
    auteur: 'Laitche',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Scenery_of_Shinji_pond_at_Expo%E2%80%9970_Commemorative_Park_in_Osaka.jpg',
  },
  paysage11: {
    src: `${BASE}/paysage-11.jpg`,
    alt: 'Une berge givrée au lever du jour, la brume posée sur la rivière',
    auteur: 'Jakub Hałun',
    licence: 'CC BY 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by/4.0/deed.fr',
    source: 'https://commons.wikimedia.org/wiki/File:Wis%C5%82a_wczesnym_ranem_poni%C5%BCej_zapory_w_%C5%81%C4%85czanach_pod_Krakowem,_20250105_0832_6930.jpg',
  },
}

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
 * ════════════════════════════════════════════════════════════════════════
 *  LE FONDS, ET L'ATTRIBUTION D'UNE PHOTO À UNE COMMUNE.
 * ════════════════════════════════════════════════════════════════════════
 *
 * ─── CE QU'IL Y A DEDANS ────────────────────────────────────────────────
 *
 * Les onze paysages de Wikimedia Commons, plus deux photographies de
 * l'agence qui ne sont affichées nulle part ailleurs sur l'accueil :
 * l'étang à l'aube et le village au bord du canal. Les cinq autres images
 * de `photosAgence` illustrent déjà des sections plus bas dans la page —
 * les reprendre ici aurait donné à l'accueil un air de se répéter.
 *
 * `rocherChapelle` et `sommetNuages` sont volontairement ÉCARTÉES : l'une
 * montre une chapelle, l'autre un petit temple. Ce sont des édifices
 * religieux, et c'est précisément ce que cette grille ne doit plus montrer.
 *
 * Treize photographies pour dix communes : il reste de la marge quand une
 * commune s'ajoute, et aucune n'est jamais répétée dans la grille.
 *
 * ─── POURQUOI UNE EMPREINTE PLUTÔT QU'UN ORDRE ──────────────────────────
 *
 * Une simple distribution dans l'ordre (la première commune prend la
 * première photo, et ainsi de suite) a un défaut qui ne se voit qu'une fois
 * en production : qu'un bien se vende à Folschviller, que la commune sorte
 * de la grille, et TOUTES celles qui la suivent changent d'image. Le site
 * aurait l'air d'avoir été refait, alors qu'un seul bien a changé de statut.
 *
 * L'empreinte du nom donne à chaque commune un point de départ qui ne dépend
 * que d'elle. La sonde linéaire qui suit ne sert qu'à régler les collisions,
 * et elle ne déplace que les communes concernées. Une commune qui part ou
 * qui arrive ne bouscule donc presque rien.
 *
 * L'ordre alphabétique du parcours est ce qui rend l'attribution
 * reproductible : la grille, elle, est triée par nombre de biens, et cet
 * ordre-là change à chaque mise à jour du portefeuille.
 */
const fonds = [
  photosSecteur.paysage01,
  photosSecteur.paysage02,
  photosSecteur.paysage03,
  photosSecteur.paysage04,
  photosSecteur.paysage05,
  photosSecteur.paysage06,
  photosSecteur.paysage07,
  photosSecteur.paysage08,
  photosSecteur.paysage09,
  photosSecteur.paysage10,
  photosSecteur.paysage11,
  photosAgence.etangAube,
  photosAgence.villageCanal,
]

/** Empreinte stable d'un nom — djb2, bornée aux entiers positifs. */
function empreinte(nom) {
  let h = 5381
  for (let i = 0; i < nom.length; i += 1) h = (h * 33 + nom.charCodeAt(i)) % 2147483647
  return h
}

/*
 * Le résultat est mis de côté par jeu de communes : `GrilleVilles` appelle
 * la fonction une fois par vignette, et recalculer treize attributions à
 * chaque appel serait du travail refait pour rien.
 */
const attributions = new Map()

function attribuer(communes) {
  const noms = [...new Set(communes)].sort((a, b) => a.localeCompare(b, 'fr'))
  const cle = noms.join('|')
  const connue = attributions.get(cle)
  if (connue) return connue

  const prises = new Set()
  const table = new Map()
  noms.forEach((nom) => {
    const depart = empreinte(nom) % fonds.length
    for (let i = 0; i < fonds.length; i += 1) {
      const j = (depart + i) % fonds.length
      if (!prises.has(j)) {
        prises.add(j)
        table.set(nom, fonds[j])
        return
      }
    }
  })

  attributions.set(cle, table)
  return table
}

/**
 * La photographie d'une commune, prise dans le fonds.
 *
 * `communes` est la liste COMPLÈTE de celles affichées : l'attribution est
 * un partage, elle ne peut pas se décider commune par commune sans risquer
 * de donner deux fois la même image dans la même grille.
 *
 * Rend toujours une photo tant que le fonds est plus grand que la grille.
 */
export const photoPourCommune = (nom, communes) => attribuer(communes).get(nom) ?? null
