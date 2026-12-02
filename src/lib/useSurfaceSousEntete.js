import { useEffect, useState } from 'react'
import { NUIT, themeApplique } from './theme'

/**
 * QUELLE SURFACE PASSE SOUS LA BARRE DE NAVIGATION.
 *
 * ─── CE QUE FAIT LA RÉFÉRENCE, ET QUE J'AVAIS MAL LU ────────────────────
 *
 * Je croyais que leur barre se remplissait d'un fond translucide au
 * défilement. Mesuré sur toute la hauteur de leur page — dix-sept relevés de
 * 0 à 10 200 px —, c'est faux : la couche de fond de leur barre reste à
 * `opacity: 0` du premier au dernier pixel. Il n'y a pas non plus de
 * `mix-blend-mode`.
 *
 * LEUR BARRE N'A JAMAIS DE FOND. Elle est transparente en permanence, et le
 * contenu de la page défile librement derrière elle. Ce qui change, et la
 * seule chose qui change, c'est la COULEUR DE SON ENCRE : ivoire quand une
 * surface sombre passe dessous, brun quand c'est une surface claire. Avec une
 * transition relevée à `color .35s cubic-bezier(.32,.72,0,1)`.
 *
 * C'est beaucoup plus difficile à réussir qu'une barre pleine — il faut que
 * chaque surface du site ait été pensée pour qu'un texte y tienne sans
 * support — et c'est précisément ce qui le rend élégant : il n'y a pas de
 * bandeau, pas de trait, pas de flou. Rien qu'un texte qui flotte.
 *
 * ─── COMMENT ON SAIT CE QU'IL Y A DESSOUS ───────────────────────────────
 *
 * Par un test de collision au milieu de la barre : on demande au navigateur
 * la pile d'éléments présents à ce point, et on retient le premier qui porte
 * `data-entete`. C'est littéralement « qu'est-ce qui est sous la barre »,
 * plutôt qu'une liste de hauteurs tenue à la main qui se périmerait dès
 * qu'une section change de taille.
 *
 * Un `IntersectionObserver` aurait fait l'affaire aussi, mais il demande de
 * réinscrire les cibles à chaque changement de page ; le test de collision ne
 * demande rien et reste juste même quand une section apparaît ou disparaît.
 *
 * ─── CE QUI N'EST PAS ÉTIQUETÉ SUIT LE THÈME ────────────────────────────
 *
 * Seules les surfaces dont la clarté NE DÉPEND PAS du thème portent une
 * étiquette : une photographie, un aplat de marque. Tout le reste — les
 * sections ordinaires — est clair le jour et sombre la nuit, puisque c'est le
 * fond de page qui change. Le repli lit donc le thème, et une section
 * ajoutée demain se comporte correctement sans qu'on pense à elle.
 */

export const CLAIR = 'clair'
export const SOMBRE = 'sombre'

/** Milieu de la barre : 47 px le jour où elle en fait 94, comme la référence. */
const MILIEU = 47

/**
 * `declencheur` : une valeur qui change quand la PAGE change — en pratique
 * l'adresse courante.
 *
 * Sans elle, la barre gardait l'encre de la page précédente. Le crochet ne se
 * relit qu'au défilement, et une navigation ne défile pas quand on est déjà en
 * haut : on quittait la photographie d'accueil pour une page ivoire, et
 * l'encre claire y restait — invisible. C'est le même défaut que la liste de
 * routes « à fond clair » qu'on a retirée de la barre, revenu par une autre
 * porte.
 */
export function useSurfaceSousEntete(declencheur) {
  const [surface, setSurface] = useState(SOMBRE)

  useEffect(() => {
    let enAttente = false

    const relire = () => {
      enAttente = false
      // Deux points plutôt qu'un : au centre et au quart gauche. Une section
      // encastrée — la carte des communes, le pied de page — laisse voir le
      // fond de la page sur ses côtés, et un seul point pris au milieu
      // d'une marge aurait lu la mauvaise surface.
      const points = [window.innerWidth * 0.25, window.innerWidth * 0.5]
      let trouve = null

      for (const x of points) {
        const pile = document.elementsFromPoint(x, MILIEU)
        const cible = pile.find((el) => el.dataset?.entete)
        if (cible) {
          trouve = cible.dataset.entete
          break
        }
      }

      if (!trouve) {
        // Rien d'étiqueté : c'est une surface ordinaire, donc le fond de la
        // page, donc le thème qui décide.
        trouve = themeApplique() === NUIT ? SOMBRE : CLAIR
      }
      setSurface(trouve)
    }

    const surDefilement = () => {
      if (enAttente) return
      enAttente = true
      requestAnimationFrame(relire)
    }

    /*
     * TROIS LECTURES À L'ARRIVÉE SUR UNE PAGE, ET C'EST NÉCESSAIRE.
     *
     * Les pages sont chargées à la demande : au moment où cet effet s'exécute,
     * le contenu de la nouvelle page peut n'être pas encore peint, et le test
     * de collision lirait alors ce qui reste de l'ancienne. On relit donc
     * tout de suite, à l'image suivante, puis une dernière fois 300 ms plus
     * tard — le temps qu'un morceau de code arrive et s'affiche.
     *
     * Trois tests de collision, une seule fois par page : c'est moins cher
     * qu'un observateur de mutations qui surveillerait tout le document.
     */
    relire()
    const imageSuivante = requestAnimationFrame(relire)
    const retardataire = setTimeout(relire, 300)

    window.addEventListener('scroll', surDefilement, { passive: true })
    window.addEventListener('resize', surDefilement)
    // Le thème change sans qu'on défile : la barre doit suivre.
    const observateur = new MutationObserver(relire)
    observateur.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    return () => {
      cancelAnimationFrame(imageSuivante)
      clearTimeout(retardataire)
      window.removeEventListener('scroll', surDefilement)
      window.removeEventListener('resize', surDefilement)
      observateur.disconnect()
    }
  }, [declencheur])

  return surface
}
