import { agency } from './agency.js'

/**
 * LES PUBLICATIONS INSTAGRAM DE L'AGENCE.
 *
 * ─── POURQUOI UN FICHIER, ET PAS UN APPEL À INSTAGRAM ───────────────────
 *
 * Afficher un fil Instagram à l'exécution demande l'API Graph, donc un jeton
 * longue durée, donc un compte Business ou Créateur rattaché à une page
 * Facebook. L'agence n'a pas de page Facebook, et n'en veut pas. Les
 * intégrations tierces qui s'en passent lisent le profil public par un moyen
 * que les conditions d'Instagram interdisent, et tombent en panne au premier
 * changement de leur côté.
 *
 * Ces douze publications sont donc relevées à la main sur le profil public et
 * leurs aperçus officiels copiés dans `public/images/instagram/`. Les images
 * sont servies par ce site : les adresses du réseau de diffusion d'Instagram
 * sont signées et expirent en quelques jours, les lier directement aurait
 * donné une grille de cadres vides au bout d'une semaine.
 *
 * ─── CE QUE CE FICHIER NE CONTIENT PAS ──────────────────────────────────
 *
 * Aucune légende de publication : le profil n'en montre pas sans ouvrir
 * chaque post, et on n'invente pas le texte d'un compte qu'on illustre. Le
 * texte alternatif décrit l'image et reprend les mots VISIBLES dessus, sans
 * rien en déduire.
 *
 * ─── COMMENT LE METTRE À JOUR ───────────────────────────────────────────
 *
 * Ajouter une entrée en tête (l'ordre est du plus récent au plus ancien),
 * déposer l'aperçu sous `public/images/instagram/<code>.jpg`, écrire son
 * texte alternatif. Le lien se calcule à partir du code et du type.
 */
export const compteInstagram = agency.social.find((r) => r.label === 'Instagram')?.href

/** L'arobase du compte, extraite de son adresse — une seule source. */
export const arobaseInstagram = `@${String(compteInstagram || '')
  .replace(/^https?:\/\/(www\.)?instagram\.com\//, '')
  .replace(/[/?].*$/, '')}`

/**
 * Le lien d'une publication.
 *
 * Instagram sert les reels sous `/reel/` et les publications sous `/p/`. Les
 * deux formes se redirigent l'une vers l'autre, mais la bonne évite un aller
 * -retour, et elle est celle que le compte affiche.
 */
const lienDe = (code, type) =>
  `https://www.instagram.com/${type === 'reel' ? 'reel' : 'p'}/${code}/`

const RELEVE = [
  {
    code: 'DgnHJNsjZvi',
    type: 'post',
    date: '2026-12-06',
    alt: 'Publication Instagram du 6 décembre 2026 : affiche « Loué à Metz — appartement meublé centre-ville », avec la photographie d’un séjour ouvert sur une cuisine noire.',
  },
  {
    code: 'DgIy_KUtkK6',
    type: 'reel',
    date: '2026-11-24',
    alt: 'Publication Instagram du 24 novembre 2026 : une cuisine sombre éclairée par des bandeaux lumineux, et les mots « Loué — Sarreguemines centre-ville ».',
  },
  {
    code: 'Dfxm1kFtxjH',
    type: 'reel',
    date: '2026-11-15',
    alt: 'Publication Instagram du 15 novembre 2026 : une chambre sous combles avec sa fenêtre de toit, signée « IMMOVIA agence immobilière ».',
  },
  {
    code: 'DfmKJb5tfbg',
    type: 'post',
    date: '2026-11-11',
    alt: 'Publication Instagram du 11 novembre 2026 : une gerbe de bleuets et de fleurs blanches posée sur les marches d’un monument, avec les mots « 11 novembre — se souvenir de l’histoire ».',
  },
  {
    code: 'DfWy97KDWAT',
    type: 'post',
    date: '2026-11-05',
    alt: 'Publication Instagram du 5 novembre 2026 : vue aérienne d’un petit immeuble neuf à toiture végétalisée, entouré de pavillons.',
  },
  {
    code: 'De_jYcutgo9',
    type: 'post',
    date: '2026-10-27',
    alt: 'Publication Instagram du 27 octobre 2026 : une entrée de maison en automne, des bottines sur le paillasson et une citrouille, avec les mots « Vacances de la Toussaint — les plus beaux souvenirs ont une adresse ».',
  },
  {
    code: 'De2BPQYDeGN',
    type: 'post',
    date: '2026-10-23',
    alt: 'Publication Instagram du 23 octobre 2026 : un séjour clair ouvert sur une cuisine noire, signé « IMMOVIA agence immobilière ».',
  },
  {
    code: 'DesGRJtNyzn',
    type: 'post',
    date: '2026-10-20',
    alt: 'Publication Instagram du 20 octobre 2026 : un séjour donnant sur un balcon et une cuisine blanche, avec le mot « Loué — Hambach » et trois formules : « à vos côtés, à chaque étape », « merci pour votre confiance », « votre projet, notre priorité ».',
  },
  {
    code: 'DeoV5fxtWfT',
    type: 'post',
    date: '2026-10-18',
    alt: 'Publication Instagram du 18 octobre 2026 : un homme aux yeux bandés vise une cible de fléchettes graduée en euros, avec les mots « Le juste prix ne se choisit pas au hasard ».',
  },
  {
    code: 'DeZ8UNcDX5n',
    type: 'post',
    date: '2026-10-12',
    alt: 'Publication Instagram du 12 octobre 2026 : un salon contemporain, canapé arrondi et téléviseur encastré dans un décor mural, signé « IMMOVIA agence immobilière ».',
  },
  {
    code: 'Dd_ULMTNcSy',
    type: 'post',
    date: '2026-10-02',
    alt: 'Publication Instagram du 2 octobre 2026 : un ruban rose posé sur un plan de travail près d’un bouquet d’hortensias, avec les mots « Octobre rose — tous unis contre le cancer du sein ».',
  },
  {
    code: 'DcrEKM1tCOc',
    type: 'reel',
    date: '2026-08-30',
    alt: 'Publication Instagram du 30 août 2026 : une salle d’eau en marbre noir, vasque et miroir éclairé, avec les mots « Au centre-ville de Sarreguemines ».',
  },
]

/**
 * Les publications, de la plus récente à la plus ancienne.
 *
 * Le tri est REFAIT ici et ne fait pas confiance à l'ordre du relevé : une
 * entrée ajoutée au mauvais endroit se remettrait en place toute seule plutôt
 * que de faire apparaître un post d'août devant un post de décembre.
 */
export const publications = [...RELEVE]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((p) => ({
    ...p,
    photo: `/images/instagram/${p.code}.jpg`,
    href: lienDe(p.code, p.type),
  }))
