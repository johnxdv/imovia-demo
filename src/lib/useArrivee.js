import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * L'ARRIVÉE — la rejouer, la terminer, la laisser couper.
 *
 * L'animation est entièrement en CSS, déclenchée par `data-intro` sur
 * `<html>`. Ce crochet gère son cycle de vie, et rien d'autre.
 *
 * ─── POURQUOI ELLE REJOUE, ET CE QUE ÇA COÛTE ───────────────────────────
 *
 * Elle était jouée une seule fois par session. C'est le réglage prudent :
 * un visiteur qui revient sur l'accueil ne réattend pas. Il a été levé
 * délibérément — rafraîchir la page relance la séquence, et le clic sur le
 * logo aussi.
 *
 * Le coût est réel : quatre secondes et demie avant que la page ait fini
 * de dériver, à chaque retour sur l'accueil. C'est précisément ce
 * qui rend le raccourci essentiel plutôt que confortable — le moindre geste
 * termine la séquence, et c'est cette porte de sortie qui permet de se
 * permettre de la rejouer.
 *
 * ─── LE CLIC SUR LE LOGO N'EST PAS UN RECHARGEMENT ──────────────────────
 *
 * C'est une navigation interne : le document ne change pas, le script
 * d'amorçage ne s'exécute pas une seconde fois. C'est donc ici qu'il faut
 * reposer l'attribut.
 *
 * Et on écoute `location.key`, PAS `pathname`. Quelqu'un déjà sur l'accueil
 * qui clique sur le logo ne change pas d'adresse : `pathname` reste `/` et
 * aucun effet ne se déclencherait. `key` est propre à chaque entrée de
 * l'historique, et change même quand on repart vers là où l'on est déjà.
 *
 * ─── IL FAUT REDÉMARRER LES ANIMATIONS, PAS SEULEMENT LES RÉACTIVER ─────
 *
 * Quand on revient sur l'accueil depuis une autre page, les éléments sont
 * neufs et leurs animations partent d'elles-mêmes. Mais si l'on clique sur
 * le logo EN ÉTANT DÉJÀ sur l'accueil, les nœuds sont les mêmes : reposer
 * l'attribut alors qu'il vient d'être retiré ne suffit pas toujours, le
 * navigateur pouvant grouper les deux changements dans la même image et ne
 * rien voir changer. D'où le retrait, la lecture forcée d'une propriété de
 * mise en page, puis la repose — la lecture oblige le navigateur à calculer
 * l'état intermédiaire, et l'animation repart pour de bon.
 */

/**
 * Le dernier mouvement de la séquence est le cinquième `.intro-trace-bas`
 * (le lien « recherche détaillée ») : 2 250 + 4 × 140 ms de départ, puis
 * 1 400 + 4 × 50 ms de course, soit 4 410 ms. Plus une marge de 190 ms.
 *
 * Ce nombre DOIT suivre les retards écrits dans `index.css`. Trop court,
 * l'attribut tombe pendant qu'un élément dérive encore et celui-ci saute à
 * sa place ; trop long, la page reste figée après la fin.
 *
 * Il commande aussi le rideau d'ouverture, qui disparaît avec l'attribut.
 * Le verre a fini de se dégivrer à 2 800 ms, donc toute valeur supérieure
 * le laisse se jouer en entier — mais une valeur INFÉRIEURE à 2 800 le
 * ferait disparaître d'un coup, encore dépoli.
 */
const DUREE = 4600

export function useArrivee() {
  const { pathname, key } = useLocation()
  const premierPassage = useRef(true)

  useEffect(() => {
    const premier = premierPassage.current
    premierPassage.current = false

    if (pathname !== '/') return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined

    const racine = document.documentElement

    /*
     * AU PREMIER PASSAGE, ON NE TOUCHE À RIEN.
     *
     * Le script d'amorçage a déjà posé l'attribut avant le premier
     * affichage, et les animations tournent depuis. Cet effet s'exécute
     * APRÈS la peinture : les retirer et les reposer ici les ferait
     * repartir de zéro, c'est-à-dire reculer de ce que React a mis à se
     * monter. Sur une machine lente, le saut en arrière serait visible.
     *
     * Le redémarrage n'est nécessaire qu'aux passages suivants, quand on
     * revient sur l'accueil par une navigation interne.
     */
    if (!premier) {
      racine.removeAttribute('data-intro')
      void racine.offsetHeight
      racine.setAttribute('data-intro', '1')
    }

    // La vidéo repart du début : le clic sur le logo ramène à l'ouverture,
    // et une séquence qui se réécrit sur un plan déjà à moitié déroulé
    // n'aurait pas le même sens. Inutile au premier passage, où elle
    // commence déjà au début.
    const video = premier ? null : document.querySelector('#hero video')
    if (video) {
      try {
        video.currentTime = 0
        const lecture = video.play()
        // Certains navigateurs refusent la lecture automatique et rejettent
        // cette promesse ; l'affiche reste alors à l'écran, ce qui est le
        // bon repli. Sans ce `catch`, le refus remonterait en erreur non
        // interceptée dans la console.
        if (lecture?.catch) lecture.catch(() => {})
      } catch {
        /* Lecture impossible : l'affiche tient l'écran. */
      }
    }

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
    // `key` change à chaque navigation, y compris vers l'adresse courante.
  }, [pathname, key])
}
