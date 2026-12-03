import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Maximize2 } from 'lucide-react'
import { IGN_ATTRIBUTION, ORTHO_MAX_NATIVE_ZOOM, ORTHO_TILE_URL } from '../../lib/ign'
import { agency } from '../../data/agency'
import logoUrl from '../../assets/logo.png'

/**
 * ════════════════════════════════════════════════════════════════════════
 *  LA CARTE DE L'AGENCE — une vue aérienne, pas un plan de ville.
 * ════════════════════════════════════════════════════════════════════════
 *
 * ─── CE QU'IL Y AVAIT AVANT ─────────────────────────────────────────────
 *
 * Un `<iframe>` vers l'export d'OpenStreetMap : les tuiles grises par
 * défaut, la barre d'outils du site dans le cadre, le lien « Signaler un
 * problème | Contributeurs OpenStreetMap ❤ Faire un don » en travers du
 * bas, et un désaturant CSS par-dessus pour tenter de le fondre dans la
 * page. C'était le plan de quelqu'un d'autre, encadré chez nous.
 *
 * ─── CE QUE C'EST MAINTENANT ────────────────────────────────────────────
 *
 * La MÊME mécanique que la carte du parcours d'estimation : Leaflet,
 * l'orthophotographie de l'IGN (licence ouverte Etalab, pas de clé, pas de
 * quota), et le marqueur de l'agence — la goutte cernée d'or surmontée du
 * logo. On voit le bâtiment, la rue, les toits voisins. On reconnaît
 * l'endroit avant d'y être allé, ce qu'un plan schématique ne permet
 * jamais.
 *
 * Aucun fournisseur de tuiles n'a été ajouté au projet : celui-ci était
 * déjà là, déjà attribué, déjà réglé.
 *
 * ─── ELLE NE VOLE PAS LE DÉFILEMENT ─────────────────────────────────────
 *
 * `scrollWheelZoom` est désactivé. Une carte qui capte la molette au milieu
 * d'une page est l'une des rares choses que tout le monde déteste
 * unanimement : on descend, on arrive dessus, et on se retrouve à zoomer
 * sur un village au lieu de lire la suite.
 *
 * Le reste de la manipulation est coupé aussi — pas de glissement, pas de
 * double-clic, pas de clavier. Cette carte montre un lieu, elle ne
 * s'explore pas. Pour l'explorer il y a le bouton en bas à droite, qui
 * ouvre l'adresse dans un vrai service de cartographie, dans un nouvel
 * onglet.
 *
 * `keyboard: false` évite en prime un piège à tabulation : un conteneur
 * focalisable qui n'offre aucune action est un arrêt pour rien.
 *
 * ─── LE NETTOYAGE N'EST PAS FACULTATIF ──────────────────────────────────
 *
 * `map.remove()` au démontage. Leaflet attache des écouteurs sur `window`
 * et garde une référence sur le conteneur ; sans cet appel, revenir deux
 * fois sur la page laisse deux cartes vivantes, et React se plaint que le
 * conteneur est déjà initialisé.
 */

const ZOOM = 18
const MARQUEUR_L = 140
const MARQUEUR_H = 61

export function CarteAgence({ className = '' }) {
  const conteneur = useRef(null)

  useEffect(() => {
    const el = conteneur.current
    if (!el) return undefined

    const [lat, lon] = agency.mapMarker.split(',').map(Number)

    const carte = L.map(el, {
      center: [lat, lon],
      zoom: ZOOM,
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
      touchZoom: false,
      attributionControl: true,
    })

    L.tileLayer(ORTHO_TILE_URL, {
      maxNativeZoom: ORTHO_MAX_NATIVE_ZOOM,
      maxZoom: 20,
      attribution: IGN_ATTRIBUTION,
    }).addTo(carte)

    L.marker([lat, lon], {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({
        className: 'imv-marqueur',
        html: `<span class="imv-marqueur__logo"><img src="${logoUrl}" alt="" /></span>
<svg class="imv-marqueur__pin" viewBox="0 0 36 50" aria-hidden="true">
  <path d="M18 49 C18 49 33 29 33 18 A15 15 0 1 0 3 18 C3 29 18 49 18 49 Z" />
  <circle cx="18" cy="18" r="5.5" />
</svg>`,
        iconSize: [MARQUEUR_L, MARQUEUR_H],
        iconAnchor: [MARQUEUR_L / 2, MARQUEUR_H],
      }),
    }).addTo(carte)

    // La taille du conteneur n'est pas connue au premier rendu quand la carte
    // naît dans une colonne qui se met encore en place : sans ce recalcul,
    // Leaflet ne demande qu'une dalle et laisse le reste en gris.
    const id = requestAnimationFrame(() => carte.invalidateSize())

    return () => {
      cancelAnimationFrame(id)
      carte.remove()
    }
  }, [])

  return (
    <div className={`carte-agence relative overflow-hidden rounded-[10px] ${className}`}>
      <div ref={conteneur} className="h-full w-full" aria-hidden="true" />

      {/* L'adresse, posée sur la photo plutôt qu'en dessous : sur une vue
          aérienne, le nom de la rue n'est écrit nulle part. */}
      <span className="pointer-events-none absolute left-4 top-4 z-[500] rounded-[6px] bg-[#0c1420]/75 px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#F9F2E9] backdrop-blur-sm">
        {agency.address.line1}
        <span className="mt-0.5 block text-[#F9F2E9]/60">{agency.address.line2}</span>
      </span>

      <a
        href={agency.mapsHref}
        target="_blank"
        rel="noreferrer noopener"
        className="absolute bottom-4 right-4 z-[500] inline-flex items-center gap-2 rounded-[6px] bg-[#0c1420]/80 px-3 py-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-[#F9F2E9] backdrop-blur-sm transition-colors hover:bg-[#0c1420]"
      >
        <Maximize2 className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
        Ouvrir l’itinéraire
      </a>
    </div>
  )
}
