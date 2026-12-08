import { useEffect, useRef, useState } from 'react'

/**
 * LES AVIS GOOGLE DE L'AGENCE, CHARGÉS QUAND ON EN APPROCHE.
 *
 * ─── POURQUOI PAS AU MONTAGE ────────────────────────────────────────────
 *
 * La bande des avis est au deux tiers de la page d'accueil. La charger au
 * montage ajouterait une requête à l'instant précis où le navigateur a le
 * plus à faire — la vidéo du héro, les polices, le premier rendu — pour un
 * contenu que la plupart des visiteurs n'atteindront jamais.
 *
 * L'appel part donc quand la section arrive à 400 px de l'écran : assez tôt
 * pour que les cartes soient là quand on y arrive, assez tard pour ne gêner
 * personne.
 *
 * ─── POURQUOI UNE VARIABLE DE MODULE ────────────────────────────────────
 *
 * Le site est une application à page unique : revenir sur l'accueil remonte
 * le composant. Sans cette mémoire, chaque aller-retour relancerait l'appel,
 * donc une facturation Google par navigation. La promesse est gardée ici,
 * partagée par tous les montages — et comme c'est la PROMESSE qu'on garde et
 * non son résultat, deux sections qui démarreraient ensemble n'en feraient
 * toujours qu'un seul appel.
 *
 * ─── AUCUNE ERREUR NE REMONTE À L'ÉCRAN ─────────────────────────────────
 *
 * La fonction serverless rend toujours 200, et ce qui échapperait quand même
 * (réseau coupé, réponse illisible) devient une liste vide. Le composant a
 * son repli ; un message d'erreur sur une section d'avis serait pire que pas
 * de section du tout.
 */
const VIDE = { note: null, total: null, lien: null, avis: [] }

let enCours = null

function charger() {
  if (!enCours) {
    enCours = fetch('/api/avis-google', { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : VIDE))
      .then((d) => ({
        note: typeof d?.note === 'number' ? d.note : null,
        total: typeof d?.total === 'number' ? d.total : null,
        lien: typeof d?.lien === 'string' ? d.lien : null,
        avis: Array.isArray(d?.avis) ? d.avis : [],
      }))
      .catch(() => VIDE)
  }
  return enCours
}

export function useAvisGoogle() {
  const ancre = useRef(null)
  const [etat, setEtat] = useState({ ...VIDE, charge: false })

  useEffect(() => {
    const el = ancre.current
    let vivant = true

    const partir = () => {
      charger().then((d) => {
        if (vivant) setEtat({ ...d, charge: true })
      })
    }

    // Sans observateur (très vieux navigateur), on charge tout de suite :
    // mieux vaut une requête de trop qu'une section qui ne se remplit jamais.
    if (!el || typeof IntersectionObserver === 'undefined') {
      partir()
      return () => {
        vivant = false
      }
    }

    const obs = new IntersectionObserver(
      (entrees) => {
        if (entrees.some((e) => e.isIntersecting)) {
          obs.disconnect()
          partir()
        }
      },
      { rootMargin: '400px 0px' },
    )
    obs.observe(el)

    return () => {
      vivant = false
      obs.disconnect()
    }
  }, [])

  return { ...etat, ancre }
}
