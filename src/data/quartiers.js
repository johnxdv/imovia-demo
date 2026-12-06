/**
 * LES QUARTIERS DE SARREGUEMINES.
 *
 * SOURCE, ET POURQUOI ELLE EST CITÉE
 *
 * La liste vient de l'article « Sarreguemines » de Wikipédia en français,
 * section « Lieux-dits, hameaux et écarts », relevée dans le wikitexte source
 * le 1er décembre 2026 :
 * https://fr.wikipedia.org/wiki/Sarreguemines
 *
 * Rien n'y a été ajouté. La ville ne publie pas de liste officielle de ses
 * quartiers sur sarreguemines.fr — seul un communiqué de novembre 2026
 * mentionne les maisons de quartier de la Cité de la Forêt (secteur Vieille
 * Ville / Ville-Haute) et de Beausoleil, ce qui confirme deux entrées de cette
 * liste sans en fournir d'autres. Inventer les descriptions manquantes aurait
 * produit un texte d'agence sur des lieux réels, ce qui se voit et se retient
 * contre le site.
 *
 * `ancienneCommune` porte l'année de rattachement là où elle est documentée :
 * Folpersviller, Neunkirch et Welferding étaient des communes de plein droit
 * avant de rejoindre Sarreguemines. Ce n'est pas un détail d'érudition — ce
 * sont les trois entrées qui ont leur propre bâti, leur propre église et leur
 * propre marché immobilier.
 *
 * `note` reste vide partout où la source n'en donne pas. Une page de quartier
 * sans note affiche les biens de la commune et le dit ; elle ne meuble pas.
 */
export const SOURCE_QUARTIERS = {
  libelle: 'Wikipédia — « Sarreguemines », section Lieux-dits, hameaux et écarts',
  href: 'https://fr.wikipedia.org/wiki/Sarreguemines',
  releve: '2026-12-01',
}

/** La commune dont ces quartiers dépendent. */
export const COMMUNE_QUARTIERS = 'Sarreguemines'

export const quartiersSarreguemines = [
  {
    slug: 'folpersviller',
    nom: 'Folpersviller',
    ancienneCommune: 1971,
    note: 'Ancienne commune, rattachée à Sarreguemines en 1971.',
  },
  {
    slug: 'neunkirch',
    nom: 'Neunkirch',
    ancienneCommune: 1964,
    note: 'Ancienne commune, rattachée à Sarreguemines en 1964.',
  },
  {
    slug: 'welferding',
    nom: 'Welferding',
    ancienneCommune: 1964,
    note: 'Ancienne commune, rattachée à Sarreguemines en 1964. Quartier périphérique à l’ouest de la ville.',
  },
  { slug: 'beausoleil', nom: 'Beausoleil', note: '' },
  {
    slug: 'blauberg',
    nom: 'Blauberg',
    note: 'Dit « Bloobersch » en francique rhénan.',
  },
  { slug: 'lotissement-du-golf', nom: 'Lotissement du golf', note: '' },
  { slug: 'himmelsberg', nom: 'Himmelsberg', note: '' },
  { slug: 'quartier-de-la-foret', nom: 'Quartier de la Forêt', note: '' },
  { slug: 'sarreguemines-centre', nom: 'Sarreguemines-Centre', note: '' },
  { slug: 'cite-des-faienceries', nom: 'Cité des Faïenceries', note: '' },
  { slug: 'blies', nom: 'Blies', note: '' },
  { slug: 'allmend', nom: 'Allmend', note: '' },
  { slug: 'gregersberg', nom: 'Gregersberg', note: '' },
  { slug: 'palatinat', nom: 'Palatinat', note: '' },
]

/** Un quartier par son identifiant d'URL, ou `undefined`. */
export const quartierParSlug = (slug) =>
  quartiersSarreguemines.find((q) => q.slug === slug)
