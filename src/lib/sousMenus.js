import { allProperties, availableFor, isDiffuse } from './properties'

/**
 * LES SOUS-MENUS, CALCULÉS SUR LE PORTEFEUILLE RÉEL.
 *
 * Un sous-menu d'immobilier se fabrique d'ordinaire à la main : « Maisons »,
 * « Appartements », « Villas », « Terrains », « Loft », « Château » — la liste
 * de ce que le métier peut vendre, et non de ce que l'agence a en vitrine. Un
 * visiteur clique sur « Maisons », tombe sur zéro résultat, et apprend que le
 * menu lui a menti.
 *
 * Tout ce fichier part donc des annonces. Onze biens aujourd'hui : six à
 * vendre, cinq à louer. Les entrées sont ce que ces onze biens contiennent, et
 * rien d'autre. Si le portefeuille change, le menu change avec lui, sans qu'on
 * y touche — et une catégorie qui se vide disparaît d'elle-même.
 *
 * TOUTES LES DESTINATIONS EXISTENT DÉJÀ. Chaque entrée mène à `/acheter` ou
 * `/louer` avec les paramètres que `filterProperties` lit déjà
 * (`typeBien`, `ville`, `budgetMax`, `surfaceMin`). Aucune route n'est créée,
 * aucune n'est modifiée.
 */

const diffuses = allProperties.filter(isDiffuse)

/** Combien de biens par type, pour une transaction donnée. */
function typesDisponibles(transaction) {
  const compte = availableFor(transaction).reduce((acc, bien) => {
    if (bien.typeBien) acc[bien.typeBien] = (acc[bien.typeBien] || 0) + 1
    return acc
  }, {})

  return Object.entries(compte)
    .map(([typeBien, biens]) => ({
      label: typeBien,
      biens,
      href: `/${transaction === 'vente' ? 'acheter' : 'louer'}?type=${encodeURIComponent(typeBien)}`,
    }))
    .sort((a, b) => b.biens - a.biens || a.label.localeCompare(b.label, 'fr'))
}

export const typesVente = typesDisponibles('vente')
export const typesLocation = typesDisponibles('location')

/**
 * LES TRANCHES DE BUDGET, ET POURQUOI ELLES NE SONT PAS LES MÊMES DES DEUX
 * CÔTÉS.
 *
 * À l'achat, les six biens vont de 65 500 € à 114 000 €. Proposer « jusqu'à
 * 300 000 € » ou « 500 000 € et plus », comme le fait n'importe quel portail,
 * donnerait quatre tranches dont trois vides. Deux suffisent, et elles
 * couvrent tout.
 *
 * À la location, les cinq loyers vont de 350 € à 990 € : les paliers sont donc
 * à 600 € et 1 000 €, et non à 1 500 € ou 2 000 €.
 *
 * Une tranche sans aucun bien n'est jamais affichée — c'est le filtre en bas de
 * cette fonction. Le jour où l'agence prend un bien à 400 000 €, la tranche
 * haute apparaît toute seule.
 */
const PALIERS_VENTE = [
  { max: 100000, label: 'Jusqu’à 100 000 €' },
  { max: 150000, label: '100 000 à 150 000 €' },
  { max: 250000, label: '150 000 à 250 000 €' },
  { max: 400000, label: '250 000 à 400 000 €' },
  { max: Infinity, label: 'Plus de 400 000 €' },
]

const PALIERS_LOCATION = [
  { max: 600, label: 'Jusqu’à 600 € / mois' },
  { max: 1000, label: '600 à 1 000 € / mois' },
  { max: 1500, label: '1 000 à 1 500 € / mois' },
  { max: Infinity, label: 'Plus de 1 500 € / mois' },
]

function tranches(transaction, paliers) {
  const prix = availableFor(transaction)
    .map((bien) => bien.prix)
    .filter((p) => typeof p === 'number')

  return paliers
    .map((palier, i) => {
      const min = i === 0 ? -1 : paliers[i - 1].max
      const biens = prix.filter((p) => p > min && p <= palier.max).length
      return {
        label: palier.label,
        biens,
        // La tranche ouverte n'a pas de plafond à passer en paramètre : elle
        // renvoie sur la liste complète, triée par le visiteur.
        href:
          palier.max === Infinity
            ? `/${transaction === 'vente' ? 'acheter' : 'louer'}`
            : `/${transaction === 'vente' ? 'acheter' : 'louer'}?budgetMax=${palier.max}`,
      }
    })
    .filter((t) => t.biens > 0)
}

export const budgetsVente = tranches('vente', PALIERS_VENTE)
export const budgetsLocation = tranches('location', PALIERS_LOCATION)

/** Les communes où il y a un bien, par transaction. */
function villes(transaction) {
  const compte = availableFor(transaction).reduce((acc, bien) => {
    if (bien.ville) acc[bien.ville] = (acc[bien.ville] || 0) + 1
    return acc
  }, {})
  return Object.entries(compte)
    .map(([ville, biens]) => ({
      label: ville,
      biens,
      href: `/${transaction === 'vente' ? 'acheter' : 'louer'}?ville=${encodeURIComponent(ville)}`,
    }))
    .sort((a, b) => b.biens - a.biens || a.label.localeCompare(b.label, 'fr'))
}

export const villesVente = villes('vente')
export const villesLocation = villes('location')

export const nombreVente = availableFor('vente').length
export const nombreLocation = availableFor('location').length
export const nombreDiffuses = diffuses.length
