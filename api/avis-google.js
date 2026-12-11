// Fonction serverless Vercel — les avis de la fiche Google de l'agence.
//
// ─── POURQUOI PASSER PAR LE SERVEUR ──────────────────────────────────────
//
// Une clé d'API Google appelée depuis le navigateur est une clé publiée :
// elle apparaît dans le code servi, dans l'onglet réseau, dans n'importe quel
// cache. Google propose bien de la restreindre à un domaine référent, mais
// cette restriction se contourne en une ligne de `curl`, et la facturation,
// elle, est bien réelle. La clé reste donc ici, où le navigateur ne la voit
// jamais.
//
// Le cache de douze heures tient le reste : une fiche Google ne change pas
// d'avis toutes les minutes, et une page d'accueil très visitée ne doit pas
// se traduire par autant d'appels facturés.
//
// ─── CETTE FONCTION NE TOMBE JAMAIS EN PANNE VISIBLE ─────────────────────
//
// Clé absente, quota dépassé, Google muet, réseau coupé : la réponse est
// toujours un 200 avec une liste vide et une `raison`. Le front a son repli —
// la carte « fiche Google » — et une section d'avis qui renverrait une erreur
// 500 au visiteur serait un bien plus mauvais résultat qu'une section qui
// montre simplement un lien.

const RECHERCHE = 'https://places.googleapis.com/v1/places:searchText'
const FICHE = 'https://places.googleapis.com/v1/places'

/**
 * Les champs demandés, et rien d'autre.
 *
 * Le masque de champs n'est pas une optimisation de confort chez Google :
 * c'est lui qui détermine le palier de facturation. Demander `places.*`
 * coûterait plusieurs fois le prix de ces six champs.
 */
const CHAMPS =
  'places.id,places.googleMapsUri,places.rating,places.userRatingCount,places.reviews'

/** La requête qui doit retrouver la fiche, si `GOOGLE_PLACE_ID` n'est pas posé. */
const RECHERCHE_TEXTE = 'IMMOVIA Agence immobilière 41A rue Principale 57980 Diebling'

/**
 * LE GARDE-FOU, ET IL N'EST PAS FACULTATIF.
 *
 * Une recherche par texte rend le lieu que Google juge le plus proche de la
 * requête, pas forcément celui qu'on vise. Une agence homonyme, une fiche
 * fermée, un changement d'adresse — et le site publierait sous son propre
 * titre les avis d'une autre entreprise.
 *
 * L'identifiant de la fiche (celui déjà porté par `agency.googleAvis`) doit
 * donc apparaître dans l'adresse Google Maps rendue. Sinon, réponse vide.
 */
const CID_ATTENDU = '6037156189086843659'

/** Au-delà, on rend la main : la section a son repli, elle n'attend personne. */
const BUDGET_MS = 6000

const CACHE_SUCCES = 'public, s-maxage=43200, stale-while-revalidate=86400'
const CACHE_ECHEC = 'public, s-maxage=300'

function vide(res, raison) {
  res.setHeader('Cache-Control', CACHE_ECHEC)
  return res.status(200).json({ avis: [], raison })
}

/**
 * Un avis Google → la forme attendue par le front.
 *
 * LE TEXTE N'EST PAS RETOUCHÉ. Ni raccourci, ni nettoyé, ni ponctué
 * autrement : c'est la parole de quelqu'un, et le droit d'affichage que
 * Google accorde porte sur le texte tel qu'il a été écrit. Le raccourcissement
 * visuel se fait en CSS, où il n'altère rien.
 */
function enAvis(avis, lienFiche) {
  const texte = avis?.text?.text ?? avis?.originalText?.text ?? ''
  if (!texte.trim()) return null
  const auteur = avis?.authorAttribution?.displayName
  if (!auteur) return null
  return {
    auteur,
    note: typeof avis?.rating === 'number' ? avis.rating : null,
    texte,
    quand: avis?.relativePublishTimeDescription ?? '',
    lien: avis?.authorAttribution?.uri || lienFiche,
  }
}

export default async function handler(req, res) {
  const cle = process.env.GOOGLE_PLACES_API_KEY
  if (!cle) return vide(res, 'cle-absente')

  const identifiant = process.env.GOOGLE_PLACE_ID
  const entetes = {
    'X-Goog-Api-Key': cle,
    'X-Goog-FieldMask': identifiant ? CHAMPS.replace(/places\./g, '') : CHAMPS,
    'Content-Type': 'application/json',
  }

  try {
    const reponse = identifiant
      ? await fetch(`${FICHE}/${encodeURIComponent(identifiant)}?languageCode=fr&regionCode=FR`, {
          headers: entetes,
          signal: AbortSignal.timeout(BUDGET_MS),
        })
      : await fetch(RECHERCHE, {
          method: 'POST',
          headers: entetes,
          body: JSON.stringify({
            textQuery: RECHERCHE_TEXTE,
            languageCode: 'fr',
            regionCode: 'FR',
            maxResultCount: 1,
          }),
          signal: AbortSignal.timeout(BUDGET_MS),
        })

    if (!reponse.ok) return vide(res, `google-${reponse.status}`)

    const donnees = await reponse.json()
    // Les deux points d'entrée ne rendent pas la même enveloppe : la recherche
    // rend une liste, la fiche rend l'objet seul.
    const lieu = identifiant ? donnees : donnees?.places?.[0]
    if (!lieu) return vide(res, 'fiche-introuvable')

    const lienFiche = typeof lieu.googleMapsUri === 'string' ? lieu.googleMapsUri : ''
    if (!lienFiche.includes(CID_ATTENDU)) return vide(res, 'fiche-inattendue')

    const avis = (Array.isArray(lieu.reviews) ? lieu.reviews : [])
      .map((a) => enAvis(a, lienFiche))
      .filter(Boolean)

    res.setHeader('Cache-Control', CACHE_SUCCES)
    return res.status(200).json({
      note: typeof lieu.rating === 'number' ? lieu.rating : null,
      total: typeof lieu.userRatingCount === 'number' ? lieu.userRatingCount : null,
      lien: lienFiche,
      avis,
    })
  } catch (erreur) {
    // Le message seul — jamais la clé, jamais le corps de la réponse, jamais
    // le nom d'un auteur d'avis.
    console.error(`[avis-google] ${erreur?.name ?? 'erreur'}`)
    return vide(res, 'indisponible')
  }
}
