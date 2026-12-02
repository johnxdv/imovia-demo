import { useEffect } from 'react'

/**
 * LA FIN DE L'ARRIVÉE — retirer l'attribut, et savoir l'interrompre.
 *
 * L'animation elle-même est entièrement en CSS, déclenchée par `data-intro`
 * que le script d'amorçage pose sur `<html>` avant le premier affichage. Ce
 * crochet ne fait que deux choses, mais elles comptent toutes les deux.
 *
 * ─── IL RETIRE L'ATTRIBUT QUAND C'EST FINI ──────────────────────────────
 *
 * Sans cela, toute section qui se monterait plus tard — un changement de
 * page, un composant chargé à la demande — rejouerait l'arrivée au milieu
 * d'une visite. L'attribut est donc le marqueur d'un MOMENT, pas d'un état,
 * et il doit disparaître avec lui.
 *
 * ─── IL LAISSE COUPER COURT ─────────────────────────────────────────────
 *
 * Un geste du visiteur — molette, doigt, touche, clic — termine la séquence
 * immédiatement. C'est une question de respect : quelqu'un qui défile dès la
 * première seconde veut le contenu, pas le spectacle. Et c'est aussi ce que
 * demandent les règles d'accessibilité pour toute animation de plus de cinq
 * secondes — et celle-ci en dure cinq et demie, donc la règle s'applique
 * pleinement : elle DOIT pouvoir être interrompue.
 *
 * Les éléments ne sautent pas pour autant : l'attribut retiré, les règles
 * CSS cessent de s'appliquer et chacun se retrouve dans son état normal,
 * c'est-à-dire visible. L'animation s'arrête, elle ne se rembobine pas.
 */

/**
 * Durée totale : le dernier départ est celui du contenu du champ, à
 * 5 080 ms, pour 520 ms. On attend 200 ms de plus avant de retirer
 * l'attribut — retiré trop tôt, la dernière animation serait coupée net sur
 * sa fin, et c'est la seule image où cela se verrait.
 */
const DUREE = 5800

export function useArrivee() {
  useEffect(() => {
    const racine = document.documentElement
    if (!racine.hasAttribute('data-intro')) return undefined

    const terminer = () => {
      racine.removeAttribute('data-intro')
      clearTimeout(minuteur)
      gestes.forEach((g) => window.removeEventListener(g, terminer))
    }

    const minuteur = setTimeout(terminer, DUREE)
    const gestes = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    gestes.forEach((g) => window.addEventListener(g, terminer, { passive: true, once: true }))

    return () => {
      clearTimeout(minuteur)
      gestes.forEach((g) => window.removeEventListener(g, terminer))
    }
  }, [])
}
