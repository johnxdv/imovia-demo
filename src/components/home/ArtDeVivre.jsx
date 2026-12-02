import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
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

export function ArtDeVivre() {
  const { t } = useLangue()
  const { sectionRef, coucheRef } = useParallaxe()
  const photo = photosSecteur.bliesVallee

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

      <div className="container-large flex min-h-[165vh] flex-col justify-between py-24 sm:py-32">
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

        {/* ---- Les rangées numérotées, en bas ------------------------- */}
        <div className="mt-24">
          <p className="intitule-rail !max-w-none !text-[#F9F2E9]/55">
            {t('accueil.aProposIntitule')}
          </p>

          <ul className="mt-10">
            {ENGAGEMENTS.map((cle, i) => (
              <li
                key={cle}
                className="grid grid-cols-1 gap-x-16 gap-y-3 border-t border-[#F9F2E9]/15 py-7 lg:grid-cols-[1fr_1fr]"
              >
                <h3 className="flex items-baseline gap-4 font-display text-[length:clamp(1.4rem,2.2vw,2rem)] font-normal tracking-[-0.03em]">
                  <span className="font-mono text-[0.72rem] tracking-[0.06em] text-[#C9A66B]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {t(`engagement.${cle}.titre`)}
                </h3>
                <p className="max-w-[34rem] text-[0.95rem] leading-relaxed text-[#F9F2E9]/70">
                  {t(`engagement.${cle}.texte`)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[#F9F2E9]/15 pt-8">
            <Link
              to="/equipe"
              className="group/v inline-flex items-center gap-2 text-[0.95rem] text-[#F9F2E9] underline decoration-[#F9F2E9]/35 underline-offset-[6px] transition-colors hover:decoration-[#F9F2E9]"
            >
              {t('accueil.faireConnaissance')}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-plan group-hover/v:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </Link>

            {/* Le crédit : la licence l'exige, et sa place est au bas de
                l'image qu'il concerne. */}
            <p className="text-[0.62rem] text-[#F9F2E9]/35">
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
      </div>
    </section>
  )
}
