import { useEffect } from 'react'

/**
 * Pose `<meta name="robots" content="noindex, nofollow">` le temps que la page
 * soit affichée, et le retire en partant.
 *
 * TROIS CAS, ET POUR TROIS RAISONS DIFFÉRENTES. `/seo` est l'administration
 * éditoriale : elle n'a rien à faire dans un index. `/favoris` ne contient que
 * ce que le visiteur y a rangé depuis son propre navigateur — pour un robot,
 * c'est une page vide, et une page vide indexée dilue le site sans rien lui
 * rapporter. Les pages de quartier, enfin, n'y passent que TANT QU'ELLES SONT
 * VIDES : d'où l'argument `actif`, qui permet à une même page d'entrer dans
 * l'index le jour où elle a quelque chose à dire, sans qu'on tienne ici une
 * liste de slugs à jour (voir `src/pages/Quartier.jsx`).
 *
 * L'argument est optionnel et vaut `true` : les deux appels d'origine, qui
 * n'en passent pas, se comportent exactement comme avant.
 *
 * Le retrait au démontage n'est pas une précaution de principe : le site est
 * une application, le document ne change pas d'une route à l'autre. Une balise
 * laissée en place suivrait le visiteur sur la page suivante, qui, elle, doit
 * être indexée.
 *
 * CETTE BALISE NE SUFFIT PAS SEULE : elle n'existe qu'après exécution du
 * JavaScript, et les robots qui n'en exécutent pas ne la verront jamais.
 * L'en-tête `X-Robots-Tag` de `vercel.json` couvre ce cas pour `/seo`.
 */
export function useNoIndex(actif = true) {
  useEffect(() => {
    // Appelé sans condition par la page, comme l'exige React ; c'est ici que
    // la décision se prend, et non au point d'appel.
    if (!actif) return undefined

    const balise = document.createElement('meta')
    balise.name = 'robots'
    balise.content = 'noindex, nofollow'
    document.head.appendChild(balise)

    return () => balise.remove()
  }, [actif])
}
