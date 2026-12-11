import { useEffect, useRef } from 'react'
import { Quote, Star } from 'lucide-react'
import { avis as avisAgence } from '../../data/avis'
import { useLangue } from '../../lib/langue'
import { agency } from '../../data/agency'
import { useAvisGoogle } from '../../lib/useAvisGoogle'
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
 * ─── D'OÙ VIENNENT LES AVIS, ET DANS QUEL ORDRE ─────────────────────────
 *
 * 1. L'API Google Places, à l'exécution. C'est la source officielle, celle
 *    qui porte l'attribution exigée et qui reste à jour toute seule.
 * 2. À défaut, `src/data/avis.js`, si l'agence y a recopié des avis avec
 *    l'accord de leurs auteurs. Le fichier est vide à ce jour.
 * 3. À défaut encore, une carte qui mène à la fiche Google.
 *
 * AUCUN AVIS N'EST ÉCRIT ICI. Un avis client est une parole rapportée :
 * l'écrire à la place de quelqu'un, même « pour l'exemple », c'est publier un
 * faux témoignage sur un site commercial. Et ces textes appartiennent à leurs
 * auteurs et à Google — on les affiche par la voie prévue pour ça, ou pas du
 * tout.
 *
 * ─── LA NOTE VIENT DE LA FICHE, PAS DES CARTES ──────────────────────────
 *
 * Google ne rend que cinq avis au plus. Moyenner ces cinq-là donnerait un
 * chiffre qui n'est celui de personne : ni la note de la fiche, ni celle des
 * avis affichés une fois qu'on en a fait défiler trois. La note et le total
 * sont donc ceux que Google publie, repris tels quels — et absents tant que
 * la fiche n'a pas répondu.
 *
 * ─── RIEN NE SAUTE PENDANT LE CHARGEMENT ────────────────────────────────
 *
 * L'éventail garde sa hauteur dès le premier rendu, qu'il montre la carte de
 * repli ou cinq avis. Une section qui grandirait au moment où la réponse
 * arrive déplacerait tout ce qui est en dessous, sous les yeux de quelqu'un
 * qui est peut-être en train de lire.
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

/** Une carte d'avis — même dessin, quelle que soit la source. */
function CarteAvis({ a, mention }) {
  return (
    <span className="flex h-full w-full flex-col gap-3 p-5 text-left">
      <span className="flex items-center justify-between gap-2">
        <Etoiles note={a.note} />
        <Quote className="h-4 w-4 text-[#C9A66B]" strokeWidth={1.5} aria-hidden="true" />
      </span>

      {/* `line-clamp` COUPE À L'AFFICHAGE, PAS DANS LA DONNÉE. Le texte entier
          reste dans la page — un lecteur d'écran le lit en entier, et la carte
          mène à l'avis complet. Couper la chaîne en JavaScript aurait tronqué
          la parole de quelqu'un pour de bon. */}
      <span className="line-clamp-8 flex-1 font-display text-[0.95rem] leading-[1.4] tracking-[-0.01em] text-[#F9F2E9]">
        {a.texte}
      </span>

      <span className="block">
        <span className="block text-[0.78rem] text-[#F9F2E9]/80">{a.auteur}</span>
        <span className="mt-0.5 block font-mono text-[0.62rem] uppercase tracking-[0.08em] text-[#F9F2E9]/50">
          {[a.quand, mention].filter(Boolean).join(' · ')}
        </span>
      </span>
    </span>
  )
}

/** Une date ISO écrite en toutes lettres, ou rien si elle manque. */
function dateLongue(iso, langue) {
  if (!iso) return ''
  const d = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat(langue === 'de' ? 'de-DE' : 'fr-FR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(d)
}

export function AvisClients() {
  const { t, langue } = useLangue()
  const google = useAvisGoogle()

  // L'API d'abord, le fichier de l'agence ensuite. `moyenne` ne sert plus
  // qu'à ce second cas : la note de Google vient de Google.
  const depuisGoogle = google.avis.length > 0
  // Les avis du fichier portent une date ISO là où Google rend une tournure
  // relative (« il y a trois mois »). Une seule carte, deux sources : la
  // conversion se fait ici, pas dans le gabarit.
  const liste = depuisGoogle
    ? google.avis
    : avisAgence.map((a) => ({ ...a, quand: dateLongue(a.date, langue) }))
  const note = depuisGoogle ? google.note : moyenne(avisAgence)
  const total = depuisGoogle ? google.total : avisAgence.length || null
  const lienFiche = google.lien || agency.googleAvis

  const cartes = liste.length
    ? liste.map((a, i) => ({
        cle: a.lien ?? i,
        href: a.lien ?? lienFiche,
        externe: true,
        contenu: <CarteAvis a={a} mention={depuisGoogle ? t('accueil.avisMention') : null} />,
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
          href: lienFiche,
          externe: true,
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
    <div ref={google.ancre} className="mt-14 sm:mt-16">
      <Filet />

      <div className="mt-12 flex flex-wrap items-end justify-between gap-5">
        <h3 className="font-display text-[length:clamp(1.4rem,2.3vw,1.9rem)] font-normal tracking-[-0.04em]">
          {t('accueil.avisTitre')}{' '}
          <em className="font-normal italic">{t('accueil.avisTitreEm')}</em>
        </h3>

        {note !== null && total ? (
          <p className="flex items-center gap-3">
            <span className="font-display text-[2rem] leading-none tracking-[-0.04em]">
              {note.toLocaleString('fr-FR', { minimumFractionDigits: 1 })}
            </span>
            <span>
              <Etoiles note={note} />
              <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.08em] text-[#F9F2E9]/55">
                {total} {t('accueil.avisSur')}
              </span>
            </span>
          </p>
        ) : null}
      </div>

      {/* LE FORMAT A CHANGÉ : « petit » en 4/3, c'étaient des cartes de 150 px
          de large. On y tenait une citation de huit mots, pas un avis. Le
          grand 3/4 est le même cadre que les publications juste au-dessus —
          une seule géométrie pour les deux éventails du bloc. */}
      <div className="mt-8">
        <Eventail
          cartes={cartes}
          ratio="aspect-[3/4]"
          etiquettePrecedent={t('carrousel.precedent')}
          etiquetteSuivant={t('carrousel.suivant')}
        />
      </div>

      {/* Le lien vers la fiche reste, avis ou pas : c'est là qu'on en laisse
          un, et c'est l'attribution de ceux qu'on affiche. */}
      <p className="mt-7 text-center">
        <a
          href={lienFiche}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#C9A66B] underline-offset-4 hover:underline"
        >
          {t('accueil.avisGoogle')}
        </a>
      </p>
    </div>
  )
}
