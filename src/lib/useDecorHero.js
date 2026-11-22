import { useEffect, useState } from 'react'

/**
 * Quel décor le hero doit-il jouer : la séquence complète, sa version mobile,
 * ou une image fixe ?
 *
 * CE QUE CETTE RÈGLE REMPLACE, ET POURQUOI
 *
 * La précédente demandait un écran d'au moins 1024 px pour charger quoi que ce
 * soit. Sur un téléphone — 390 px — elle rendait donc toujours faux : ni
 * séquence, ni vidéo, une image fixe, et l'accueil perdait la seule animation
 * qui le porte. C'était conforme à ce qui avait été demandé alors, ça ne l'est
 * plus : la largeur ne décide plus de l'absence d'animation, elle décide du
 * jeu d'images employé.
 *
 * DEUX REFUS, ET DEUX SEULEMENT
 *
 * `prefers-reduced-motion`, qui est une préférence système explicite, et
 * `saveData`, qui est une demande explicite du visiteur. Rien d'autre.
 *
 * `saveData` est comparé à `true` STRICTEMENT. L'API Network Information
 * n'existe pas dans Safari, donc pas sur iPhone : `navigator.connection` y est
 * `undefined`, et toute écriture plus permissive — un `?.saveData` traité
 * comme vrai par défaut, ou une absence interprétée comme un doute — couperait
 * l'animation sur tous les iPhone du monde au nom d'une économie de données
 * que personne n'a demandée. L'absence de l'API ne signale rien, et ne
 * signalant rien, elle n'autorise aucun refus.
 */
const SEUIL_COMPLET = 1024

/**
 * LA RÈGLE, isolée de toute lecture du navigateur.
 *
 * Elle est exportée pour être vérifiable : c'est ici que se jouait le défaut
 * — une largeur minimale qui coupait l'animation sur tout téléphone — et une
 * règle qu'on ne peut pas exécuter sans navigateur est une règle qu'on ne
 * relit qu'en espérant. `scripts/test-decor-hero.mjs` la passe sur les cas qui
 * comptent, Safari sans API Network compris.
 *
 * `saveData` arrive ici tel que le navigateur le donne : `true`, `false`, ou
 * `undefined` quand l'API n'existe pas. Seul `true` refuse.
 */
export function modeDecor({ largeur, mouvementReduit, saveData }) {
  if (mouvementReduit) return 'fixe'
  if (saveData === true) return 'fixe'
  return largeur >= SEUIL_COMPLET ? 'complet' : 'mobile'
}

/** La règle, appliquée à l'état réel du navigateur. */
function calcule() {
  if (typeof window === 'undefined') return 'fixe'

  const connexion =
    navigator.connection ?? navigator.mozConnection ?? navigator.webkitConnection

  return modeDecor({
    largeur: window.innerWidth,
    mouvementReduit: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    saveData: connexion?.saveData,
  })
}

/**
 * Rend `'complet'`, `'mobile'` ou `'fixe'`.
 *
 * Le mode est calculé DÈS L'INITIALISATION de l'état, et non dans un effet.
 * Avec une valeur de départ arbitraire, le premier rendu posait le décor de
 * repli avant de se corriger : sur grand écran, le navigateur allait chercher
 * une image de la séquence mobile pour l'abandonner à l'instant d'après.
 *
 * Aucun risque de divergence au montage : l'application ne s'hydrate pas sur
 * le prérendu, `main.jsx` monte avec `createRoot`, qui remplace le contenu.
 */
export function useDecorHero() {
  const [mode, setMode] = useState(calcule)

  useEffect(() => {
    const applique = () => setMode(calcule())
    applique()

    const requetes = [
      window.matchMedia(`(min-width: ${SEUIL_COMPLET}px)`),
      window.matchMedia('(prefers-reduced-motion: reduce)'),
    ]
    for (const mq of requetes) mq.addEventListener('change', applique)

    return () => {
      for (const mq of requetes) mq.removeEventListener('change', applique)
    }
  }, [])

  return mode
}
