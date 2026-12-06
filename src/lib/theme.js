/**
 * Mode jour / nuit — mémoire, préférence système, et bascule.
 *
 * TROIS ÉTATS, PAS DEUX. Le site peut être en jour, en nuit, ou n'avoir rien
 * de décidé — et ce troisième état est le plus important : tant que le
 * visiteur n'a rien choisi, c'est son système qui décide, et il continue de
 * décider s'il change d'avis en cours de route. Un site qui figerait le thème
 * au premier chargement obligerait à recliquer après chaque coucher de soleil.
 *
 * COMMENT LA RÈGLE EST ÉCRITE. Rien n'est calculé ici : c'est le CSS qui
 * tranche (voir `src/index.css`). L'attribut `data-theme` posé sur la racine
 * vaut choix explicite et l'emporte dans les deux sens ; son absence laisse la
 * requête `prefers-color-scheme` faire son travail. Ce module ne fait donc que
 * poser, retirer et retenir cet attribut.
 *
 * ET POURQUOI LE PREMIER AFFICHAGE N'EST PAS ICI. Le thème mémorisé doit être
 * appliqué AVANT la première image, sans quoi un visiteur en mode nuit verrait
 * l'ivoire une fraction de seconde. C'est le rôle du petit script inscrit en
 * tête d'`index.html`, qui lit la même clé et pose le même attribut ; ce
 * module reprend ensuite la main sans rien changer à ce qui est déjà affiché.
 */

export const CLE_THEME = 'immovia-theme'

/** Les deux valeurs écrites dans `data-theme`, et nulle part ailleurs. */
export const JOUR = 'jour'
export const NUIT = 'nuit'

/** Ce que le système demande, quand le visiteur n'a rien choisi. */
export function themeSysteme() {
  if (typeof window === 'undefined') return JOUR
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? NUIT : JOUR
}

/** Le choix mémorisé, ou `null` s'il n'y en a pas. */
export function themeMemorise() {
  if (typeof window === 'undefined') return null
  try {
    const valeur = window.localStorage.getItem(CLE_THEME)
    return valeur === JOUR || valeur === NUIT ? valeur : null
  } catch {
    // Stockage refusé (navigation privée, réglage du navigateur) : le site
    // marche sans mémoire, il suit alors le système à chaque visite.
    return null
  }
}

/** Le thème effectivement appliqué en ce moment. */
export function themeApplique() {
  if (typeof document === 'undefined') return JOUR
  return document.documentElement.getAttribute('data-theme') ?? themeSysteme()
}

/**
 * Applique un thème, et le retient.
 *
 * `null` efface le choix et rend la main au système — la bascule de l'en-tête
 * ne s'en sert pas, mais c'est ce qui permet d'y revenir sans vider le
 * stockage à la main.
 */
export function appliquerTheme(theme) {
  const racine = document.documentElement

  if (theme === null) {
    racine.removeAttribute('data-theme')
  } else {
    racine.setAttribute('data-theme', theme)
  }

  try {
    if (theme === null) window.localStorage.removeItem(CLE_THEME)
    else window.localStorage.setItem(CLE_THEME, theme)
  } catch {
    // Sans stockage, le thème vaut pour la session et c'est déjà beaucoup.
  }

  // La couleur de la barre d'adresse suit, sur mobile : sans elle, un site
  // ivoire garde un bandeau anthracite au-dessus de lui.
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', (theme ?? themeSysteme()) === NUIT ? '#121110' : '#F8F3EA')
}
