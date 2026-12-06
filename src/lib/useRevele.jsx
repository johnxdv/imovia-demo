import { useEffect, useRef } from 'react'

/**
 * « DIS-MOI QUAND TU ENTRES DANS L'ÉCRAN. »
 *
 * Rend une `ref` à poser sur un conteneur portant la classe `revele`. Dès
 * qu'il entre dans la fenêtre, l'attribut `data-vu="oui"` est posé dessus, et
 * c'est le CSS qui fait le reste : les mots montent, les blocs se révèlent,
 * décalés par leur `--rang` (voir `src/index.css`).
 *
 * ─── POURQUOI L'ÉTAT VIT DANS LE DOM, PAS DANS REACT ────────────────────
 *
 * Un `useState` aurait forcé un rendu complet de la section pour changer un
 * seul attribut, et ce rendu tombe précisément au moment où le navigateur
 * compose l'animation. Écrire l'attribut directement ne coûte rien et ne
 * dérange personne.
 *
 * ─── L'OBSERVATEUR NE SERT QU'UNE FOIS ──────────────────────────────────
 *
 * Il se débranche dès le premier passage. Une section qui rejouerait son
 * entrée à chaque remontée devient un tic : on l'a vue arriver, on n'a pas
 * besoin de la revoir arriver.
 *
 * ─── LE SEUIL ───────────────────────────────────────────────────────────
 *
 * `-12%` en bas : la section doit être entrée d'un bon huitième d'écran
 * avant de partir. Sans cette marge, l'animation se déclenche quand le
 * premier pixel franchit le bord inférieur — c'est-à-dire là où personne ne
 * regarde encore, et on arrive sur une section déjà posée.
 *
 * ─── LE REPLI ───────────────────────────────────────────────────────────
 *
 * Sans `IntersectionObserver`, l'attribut est posé tout de suite. Les
 * éléments sont invisibles au repos : mieux vaut une section qui ne s'anime
 * pas qu'une section qui n'apparaît jamais.
 */
export function useRevele(marge = '0px 0px -12% 0px') {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      el.dataset.vu = 'oui'
      return undefined
    }

    const obs = new IntersectionObserver(
      (entrees) => {
        if (entrees.some((e) => e.isIntersecting)) {
          el.dataset.vu = 'oui'
          obs.disconnect()
        }
      },
      { rootMargin: marge },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [marge])

  return ref
}

/**
 * Découpe une phrase en mots prêts à monter un à un.
 *
 * Chaque mot devient une fenêtre (`revele-mot`) contenant le mot lui-même.
 * `depart` permet de poursuivre la numérotation d'une ligne à la suivante :
 * sans lui, la seconde ligne d'un titre repartirait au rang 0 et les deux
 * lignes démarreraient ensemble.
 *
 * L'espace est rendu HORS de la fenêtre. À l'intérieur, il serait rogné
 * comme le reste, et les mots se colleraient.
 *
 * Le texte reste lisible pour un lecteur d'écran : ce sont des `<span>`
 * ordinaires, et la phrase se lit d'une traite.
 */
export function enMots(texte, depart = 0) {
  return String(texte)
    .split(' ')
    .filter(Boolean)
    .map((mot, i) => (
      <span key={`${mot}-${i}`}>
        <span className="revele-mot" style={{ '--rang': depart + i }}>
          <span>{mot}</span>
        </span>
        {' '}
      </span>
    ))
}
