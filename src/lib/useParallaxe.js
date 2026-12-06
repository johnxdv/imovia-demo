import { useEffect, useRef } from 'react'

/**
 * LE PARALLAXE DE LA BANDE PHOTOGRAPHIQUE — la loi relevée sur la référence.
 *
 * ─── CE QUE J'AI MESURÉ CHEZ ELLE ───────────────────────────────────────
 *
 * Section de 1 483 px dans une fenêtre de 900. La couche qui porte l'image
 * est translatée verticalement, et sept relevés de défilement donnent une
 * droite parfaite :
 *
 *     entrée par le bas …… −222,4 px
 *     haut de l'écran …… −54,4 px
 *     milieu …… +1,7 px
 *     sortie par le haut …… +222,4 px, puis bloqué
 *
 * Course totale : 444,9 px, soit 0,3001 × 1 483 — très exactement **30 % de
 * la hauteur de la section**, de −15 % à +15 %. Elle se déroule sur
 * `hauteur + fenêtre` pixels de défilement, c'est-à-dire tout le temps où la
 * section est visible, du premier au dernier pixel.
 *
 * ─── CE QUE ÇA DONNE À L'ŒIL ────────────────────────────────────────────
 *
 * 0,3 H / (H + fenêtre) = 0,187 px de translation par pixel de défilement.
 * La couche se déplace donc vers le BAS pendant que la page monte : l'image
 * avance à 81 % de la vitesse du reste. Elle ne descend pas réellement — elle
 * monte moins vite, et c'est ce retard que l'œil lit comme une descente.
 *
 * ─── AUCUN LISSAGE, ET C'EST VOULU ──────────────────────────────────────
 *
 * Mesuré chez eux à 60 ms puis à 560 ms après un saut de défilement : même
 * valeur. La position est branchée directement sur le défilement, sans
 * inertie. Beaucoup de sites amortissent ce genre d'effet ; le résultat
 * flotte et décroche du doigt. Ici la valeur est écrite telle quelle, à
 * chaque événement de défilement.
 *
 * ─── POURQUOI AUCUN VIDE N'APPARAÎT JAMAIS ──────────────────────────────
 *
 * La couche mobile fait exactement la hauteur de sa fenêtre. Décalée de 15 %,
 * elle devrait découvrir un bord. Elle ne le fait pas, parce que la course est
 * calibrée sur `hauteur + fenêtre` : j'ai vérifié l'inégalité sur toute la
 * plage, le bas de l'image reste toujours sous le bas de la zone visible.
 *
 * La condition tient tant que la section vaut au moins ≈ 1,18 fois la
 * fenêtre. En dessous, un liseré apparaîtrait en bas de course — c'est la
 * raison de la hauteur minimale imposée par l'appelant, et il ne faut pas la
 * baisser sans refaire le calcul.
 *
 * ─── L'ÉCRITURE NE PASSE PAS PAR REACT ──────────────────────────────────
 *
 * `style.transform` est écrit directement sur le nœud. Passer par un état
 * React provoquerait un rendu complet à chaque pixel de défilement, pour
 * changer une seule propriété composée par le processeur graphique.
 */

/** Part de la hauteur parcourue, de part et d'autre du centre. */
const AMPLITUDE = 0.15

export function useParallaxe() {
  const sectionRef = useRef(null)
  const coucheRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const couche = coucheRef.current
    if (!section || !couche) return undefined

    // Mouvement réduit : la couche reste au centre de sa course, c'est-à-dire
    // à zéro. L'image est alors simplement cadrée, et rien ne bouge.
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      couche.style.transform = ''
      return undefined
    }

    let enAttente = false

    const placer = () => {
      enAttente = false
      const rect = section.getBoundingClientRect()
      const fenetre = window.innerHeight
      const course = rect.height + fenetre
      if (course <= 0) return

      // 0 quand le haut de la section touche le bas de l'écran,
      // 1 quand son bas touche le haut de l'écran.
      const p = Math.min(1, Math.max(0, (fenetre - rect.top) / course))
      const y = AMPLITUDE * rect.height * (2 * p - 1)
      couche.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`
    }

    // Le `rAF` ne sert pas à amortir : il évite seulement d'écrire plusieurs
    // fois dans la même image quand le navigateur groupe les événements.
    const surDefilement = () => {
      if (enAttente) return
      enAttente = true
      requestAnimationFrame(placer)
    }

    placer()
    window.addEventListener('scroll', surDefilement, { passive: true })
    window.addEventListener('resize', placer)
    return () => {
      window.removeEventListener('scroll', surDefilement)
      window.removeEventListener('resize', placer)
    }
  }, [])

  return { sectionRef, coucheRef }
}
