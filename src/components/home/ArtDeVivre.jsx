import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useLangue } from '../../lib/langue'
import { useParallaxe } from '../../lib/useParallaxe'
import { photosSecteur } from '../../data/photos'

/**
 * « LA VIE EN MOSELLE-EST » — un chapitre entier posé sur une seule image.
 *
 * ─── CE QUE LA RÉFÉRENCE FAIT ICI, ET QUE J'AVAIS MANQUÉ ────────────────
 *
 * Ma première version était une bande photographique de 86 vh avec une phrase
 * dessus. La leur n'est pas une bande : c'est une SECTION DE 1,65 ÉCRAN, et
 * tout le propos y descend par-dessus la même photographie — la phrase
 * d'abord, puis des rangées numérotées. On ne traverse pas une illustration,
 * on traverse un lieu.
 *
 * ─── LES TROIS COUCHES ──────────────────────────────────────────────────
 *
 *   la fenêtre …… découpe, ne bouge jamais ;
 *   la couche mobile …… translatée de −15 % à +15 % de la hauteur ;
 *   l'image …… posée dedans, en `cover`.
 *
 * La loi du mouvement, relevée au pixel, est dans `useParallaxe`.
 *
 * ─── LE VOILE EST UNE RAMPE, PAS UN VOILE ───────────────────────────────
 *
 * Chez eux : `linear-gradient(transparent 0 %, noir 100 %)` sur toute la
 * hauteur. Ce n'est pas un assombrissement uniforme, c'est une pente. La
 * phrase du haut repose donc sur l'image presque brute, tandis que les
 * rangées du bas reposent sur du quasi-noir — ce qui permet d'y mettre du
 * texte dense sans jamais écraser le premier plan. Un voile plat aurait
 * terni la photographie partout pour ne servir qu'en bas.
 *
 * ─── LA HAUTEUR MINIMALE N'EST PAS DÉCORATIVE ───────────────────────────
 *
 * 165 vh. En dessous d'environ 118 vh, la course de ±15 % découvrirait un
 * liseré en bas de l'image : la démonstration est dans `useParallaxe`. Ne pas
 * la baisser sans refaire le calcul.
 */

/** Ce qu'IMMOVIA met en avant — les engagements que le site porte déjà. */
const ENGAGEMENTS = ['proximite', 'confiance', 'exigence', 'innovation']

/** Durée d'affichage d'un engagement avant de passer au suivant. */
const CADENCE = 5200

export function ArtDeVivre() {
  const { t } = useLangue()
  const { sectionRef, coucheRef } = useParallaxe()
  const reduire = useReducedMotion()
  const [actif, setActif] = useState(0)

  /*
   * DEUX PAUSES DIFFÉRENTES, ET IL FALLAIT LES SÉPARER.
   *
   * `fige` est DÉFINITIF : un clic sur un chiffre, et c'est le visiteur qui
   * mène. Reprendre tout seul après un délai aurait repris la main sous ses
   * yeux, ce qui est précisément ce qu'il venait d'empêcher.
   *
   * `survol` est TEMPORAIRE : le temps de lire, pas davantage.
   *
   * Première version : un seul état, posé au survol et jamais levé — il n'y
   * avait pas de `onMouseLeave`. Résultat, le cycle s'arrêtait à la première
   * approche du curseur et ne repartait plus jamais, ce qui ressemblait
   * exactement à un cycle qui ne marche pas.
   */
  const [fige, setFige] = useState(false)
  const [survol, setSurvol] = useState(false)

  const choisir = (i) => {
    setActif(i)
    setFige(true)
  }

  useEffect(() => {
    if (reduire || fige || survol) return undefined
    const id = setInterval(() => setActif((i) => (i + 1) % ENGAGEMENTS.length), CADENCE)
    return () => clearInterval(id)
  }, [reduire, fige, survol])
  const photo = photosSecteur.nancyStanislas

  return (
    <section
      ref={sectionRef}
      data-entete="sombre"
      className="relative isolate min-h-[165vh] overflow-hidden bg-[#1A1613] text-[#F9F2E9]"
    >
      {/* ---- La fenêtre, puis la couche mobile, puis l'image ---------- */}
      <div className="absolute inset-0 -z-10 overflow-clip">
        <div ref={coucheRef} className="relative h-full w-full will-change-transform">
          <img
            src={photo.src}
            alt={photo.alt}
            width={2600}
            height={1733}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>

      {/* La rampe. En noir littéral : elle assombrit une photographie, et une
          photographie ne s'éclaircit pas parce qu'on est passé en mode jour. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-black/45 to-black"
      />

      {/* LE VOILE DU HAUT, POUR LA BARRE DE NAVIGATION.
          La barre n'a aucun fond : son encre repose directement sur ce qui
          passe dessous. Sur cette photographie, le haut est tantôt un
          feuillage sombre, tantôt une façade claire — et l'encre ivoire y
          disparaissait sur la façade. Ce dégradé court, sur les deux cents
          premiers pixels, lui rend un appui sans toucher au reste de l'image.
          C'est exactement ce que fait déjà le hero, et pour la même raison. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-52 bg-gradient-to-b from-black/55 to-transparent"
      />

      {/* Le filet d'ouverture, 1 px d'ivoire à 20 % — leur détail. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[#F9F2E9]/20" />

      <div
        onMouseEnter={() => setSurvol(true)}
        onMouseLeave={() => setSurvol(false)}
        onFocusCapture={() => setSurvol(true)}
        onBlurCapture={() => setSurvol(false)}
        className="container-large flex min-h-[165vh] flex-col justify-between py-24 sm:py-32"
      >
        {/* ---- La phrase, en haut ------------------------------------- */}
        <div className="lg:flex lg:items-start lg:gap-4">
          <p className="intitule-rail mb-8 !text-[#F9F2E9]/70 lg:mb-0 lg:w-[198px] lg:shrink-0">
            {t('accueil.vieMoselle')}
          </p>

          <p className="max-w-[46rem] font-display text-[length:clamp(1.9rem,3.4vw,3.1rem)] font-normal leading-[1.22] tracking-[-0.03em]">
            {t('accueil.artPhraseA')}{' '}
            <em className="font-normal italic text-[#F9F2E9]/85">{t('accueil.artPhraseB')}</em>
          </p>
        </div>

        {/* ---- CE QU'IMMOVIA MET EN AVANT, UN À LA FOIS ---------------
          Les quatre engagements se succèdent au lieu de s'empiler : quand
          l'un arrive, le précédent s'efface. Quatre paragraphes posés côte à
          côte se survolent et ne se lisent pas ; un seul, grand, se lit.

          Plus de filets entre eux non plus — ils séparaient une liste, et il
          n'y a plus de liste.

          LE CYCLE S'ARRÊTE AU SURVOL, et les chiffres sont cliquables : il
          n'y a rien de plus agaçant qu'un texte qui change au moment où on
          le finit. Sous `prefers-reduced-motion`, il ne tourne pas du tout —
          le premier engagement s'affiche et les chiffres restent le seul
          moyen d'en changer. */}
      <div className="mt-24">
        <p className="intitule-rail !max-w-none !text-[#F9F2E9]/55">
          {t('accueil.aProposIntitule')}
        </p>

        <div className="mt-10 grid gap-x-16 gap-y-8 lg:grid-cols-[auto_1fr] lg:items-start">
          {/* Les chiffres, en colonne : ils servent d'index et de commande. */}
          <ul className="flex gap-5 lg:flex-col lg:gap-4">
            {ENGAGEMENTS.map((cle, i) => (
              <li key={cle}>
                <button
                  type="button"
                  onClick={() => choisir(i)}
                  aria-current={i === actif}
                  aria-label={t(`engagement.${cle}.titre`)}
                  className={`font-mono text-[0.85rem] tracking-[0.06em] transition-colors duration-500 ease-plan ${
                    i === actif ? 'text-[#C9A66B]' : 'text-[#F9F2E9]/30 hover:text-[#F9F2E9]/70'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </button>
              </li>
            ))}
          </ul>

          {/* LA ZONE DE TEXTE GARDE SA HAUTEUR.
              Les quatre engagements n'ont pas la même longueur ; sans
              `grid` superposée, la page sauterait à chaque changement et
              entraînerait tout ce qui suit. Ici les quatre occupent la même
              cellule, et c'est le plus long qui fixe la hauteur. */}
          <div className="grid">
            {ENGAGEMENTS.map((cle, i) => (
              <div
                key={cle}
                aria-hidden={i !== actif}
                className={`col-start-1 row-start-1 transition-all duration-700 ease-plan ${
                  i === actif
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-3 opacity-0'
                }`}
              >
                <h3 className="font-display text-[length:clamp(1.8rem,3vw,2.6rem)] font-normal tracking-[-0.03em]">
                  {t(`engagement.${cle}.titre`)}
                </h3>
                <p className="mt-5 max-w-[42rem] text-[1.02rem] leading-relaxed text-[#F9F2E9]/70">
                  {t(`engagement.${cle}.texte`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Le crédit de la photographie : la licence l'exige. */}
        <p className="mt-16 text-[0.62rem] text-[#F9F2E9]/35">
          {photo.lieu} · {photo.auteur} ·{' '}
          <a
            href={photo.licenceHref}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-2 transition-colors hover:text-[#F9F2E9]/70"
          >
            {photo.licence}
          </a>
        </p>
      </div>
      </div>
    </section>
  )
}
