import { useEffect, useRef } from 'react'
import { Quote, Star } from 'lucide-react'
import { avis } from '../../data/avis'
import { useLangue } from '../../lib/langue'
import { agency } from '../../data/agency'
import { Eventail } from './Eventail'

/**
 * LA BANDE DES AVIS — une PARTIE du bloc réseaux, et non une section.
 *
 * ─── POURQUOI ELLE N'EST PLUS UNE SECTION ───────────────────────────────
 *
 * Les deux blocs partageaient déjà la couleur et se suivaient de près, mais
 * ils restaient deux `<section>` : deux titres de même rang, deux éventails
 * de même taille, deux aplats qui se rejoignaient sans se confondre. On
 * voyait la couture — c'est exactement ce qu'on voulait éviter.
 *
 * La bande est désormais rendue À L'INTÉRIEUR du bloc réseaux. Il n'y a plus
 * qu'une section, un seul aplat, un seul dégradé d'or qui court du haut du
 * bloc jusqu'en bas. La couture a disparu parce qu'il n'y a plus deux
 * morceaux à raccorder.
 *
 * ─── MÊME GESTE, PLUS PETIT ─────────────────────────────────────────────
 *
 * Le même éventail que les publications, aux mêmes inclinaisons, avec la même
 * carte allumée au premier plan et les mêmes flèches. Pas une seconde
 * animation : la MÊME, à une taille réduite. C'est `Eventail` qui la porte
 * pour les deux, donc elles ne peuvent pas diverger.
 *
 * J'avais d'abord mis une rangée de cartes qui montaient une à une à
 * l'entrée dans l'écran. C'était une deuxième idée là où il n'en fallait
 * qu'une, et deux gestes différents dans un même bloc le coupent en deux
 * aussi sûrement que deux couleurs.
 *
 * ─── LE FILET D'OUVERTURE SE TRACE ──────────────────────────────────────
 *
 * Le trait qui sépare la bande des publications n'est plus une bordure : il
 * se déroule de gauche à droite quand on arrive dessus. Voir `Filet`
 * ci-dessous.
 *
 * ─── AUCUN AVIS N'A ÉTÉ INVENTÉ ─────────────────────────────────────────
 *
 * `src/data/avis.js` est vide et le restera tant que les vrais avis Google
 * n'y auront pas été recopiés. Un avis client est une parole rapportée :
 * l'écrire à la place de quelqu'un, même « pour l'exemple », c'est publier un
 * faux témoignage sur un site commercial.
 *
 * La note moyenne est CALCULÉE sur les avis présents, donc absente tant qu'il
 * n'y en a aucun. Afficher « 4,9 ★ » sur un fichier vide serait le genre de
 * chiffre que le reste du dépôt s'interdit.
 */


/**
 * LE FILET QUI SÉPARE LES AVIS DES PUBLICATIONS — et qui se trace.
 *
 * C'était une `border-t`. Un trait déjà là quand on arrive dessus n'est
 * qu'une bordure ; celui-ci se déroule de gauche à droite à l'instant où il
 * entre dans l'écran, une pointe d'or sur son front. Il annonce la bande au
 * lieu de la découper.
 *
 * L'OBSERVATEUR NE SERT QU'UNE FOIS : dès que le filet est vu, il se
 * débranche. Un trait qui se retracerait à chaque remontée deviendrait un
 * tic — on l'a vu, on n'a pas besoin de le revoir.
 *
 * Le seuil est à `0px` avec une marge basse négative de 60 px : le filet ne
 * mesure qu'un pixel de haut, et sans cette marge il se déclencherait au ras
 * du bord inférieur, c'est-à-dire là où personne ne regarde encore.
 *
 * Le geste lui-même est dans `src/index.css` (`.filet-deroule`), avec son
 * repli sous « mouvement réduit ».
 */
function Filet() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    // Sans `IntersectionObserver` (très vieux navigateur), le filet s'affiche
    // tout de suite : mieux vaut un trait posé qu'un trait absent.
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
      { rootMargin: '0px 0px -60px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return <span ref={ref} aria-hidden="true" className="filet-deroule block w-full" />
}

function Etoiles({ note }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i <= Math.round(note) ? 'fill-[#C9A66B] text-[#C9A66B]' : 'text-[#F9F2E9]/25'
          }`}
          strokeWidth={1.4}
        />
      ))}
    </span>
  )
}

/** La note moyenne, au dixième — ou `null` s'il n'y a rien à moyenner. */
function moyenne(liste) {
  const notes = liste.map((a) => a.note).filter((n) => typeof n === 'number')
  if (!notes.length) return null
  return Math.round((notes.reduce((s, n) => s + n, 0) / notes.length) * 10) / 10
}

export function AvisClients() {
  const { t } = useLangue()
  const note = moyenne(avis)

  const cartes = avis.length
    ? avis.map((a, i) => ({
        cle: i,
        contenu: (
          <span className="flex h-full w-full flex-col justify-between p-4 text-left">
            <Quote className="h-4 w-4 text-[#C9A66B]" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-display text-[0.95rem] leading-[1.35] tracking-[-0.01em] text-[#F9F2E9]">
              {a.texte}
            </span>
            <span className="flex items-center justify-between gap-2">
              <span className="text-[0.76rem] text-[#F9F2E9]/70">{a.auteur}</span>
              <Etoiles note={a.note} />
            </span>
          </span>
        ),
      }))
    : /*
       * TROIS CADRES « À REMPLIR » ÉTAIENT EN LIGNE, VISIBLES PAR LES CLIENTS.
       *
       * Ils attendaient qu'on recopie les avis Google, et c'était juste tant
       * que le site n'était pas publié. Il l'est : afficher « À remplir » sur
       * une section d'avis donne à penser qu'il n'y en a pas, ou qu'on ne s'en
       * occupe pas.
       *
       * Un seul cadre les remplace, qui mène à la fiche Google — là où les
       * avis sont réellement, et où l'on peut en laisser un. Aucun témoignage
       * n'est inventé pour autant : `src/data/avis.js` reste vide, et la
       * section redeviendra un carrousel d'avis le jour où on l'aura
       * renseignée.
       */
      [
        {
          cle: 'fiche',
          href: agency.googleAvis,
          contenu: (
            <>
              <Quote className="h-5 w-5 text-[#C9A66B]" strokeWidth={1.4} aria-hidden="true" />
              <span className="text-[0.8rem] leading-snug text-[#F9F2E9]/85">
                {t('accueil.avisGoogle')}
              </span>
            </>
          ),
        },
      ]

  return (
    <div className="mt-14 sm:mt-16">
      <Filet />

      <div className="mt-12 flex flex-wrap items-end justify-between gap-5">
        <h3 className="font-display text-[length:clamp(1.4rem,2.3vw,1.9rem)] font-normal tracking-[-0.04em]">
          {t('accueil.avisTitre')}{' '}
          <em className="font-normal italic">{t('accueil.avisTitreEm')}</em>
        </h3>

        {note !== null ? (
          <p className="flex items-center gap-3">
            <span className="font-display text-[2rem] leading-none tracking-[-0.04em]">
              {note.toLocaleString('fr-FR', { minimumFractionDigits: 1 })}
            </span>
            <span>
              <Etoiles note={note} />
              <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.08em] text-[#F9F2E9]/55">
                {avis.length} {t('accueil.avisSur')}
              </span>
            </span>
          </p>
        ) : null}
      </div>

      <div className="mt-8">
        <Eventail
          cartes={cartes}
          ratio="aspect-[4/3]"
          taille="petit"
          etiquettePrecedent={t('carrousel.precedent')}
          etiquetteSuivant={t('carrousel.suivant')}
        />
      </div>

      {!avis.length ? (
        <p className="mt-7 text-center">
          <a
            href={agency.googleAvis}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#C9A66B] underline-offset-4 hover:underline"
          >
            {t('accueil.avisGoogle')}
          </a>
        </p>
      ) : null}
    </div>
  )
}
