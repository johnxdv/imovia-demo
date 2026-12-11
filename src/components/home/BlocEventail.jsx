import { enMots, useRevele } from '../../lib/useRevele'
import { OrbesDorees } from '../ui/OrbesDorees'
import { Eventail } from './Eventail'

/**
 * LE BLOC EN ÉVENTAIL — la direction artistique partagée.
 *
 * ─── POURQUOI CE COMPOSANT EXISTE ───────────────────────────────────────
 *
 * Trois sections de l'accueil doivent être IDENTIQUES : les réseaux, les
 * avis, l'équipe. Pas « cohérentes » — identiques, au pixel. Les écrire trois
 * fois, c'est garantir qu'elles divergeront dès la première retouche : on
 * ajuste un écart dans l'une, on oublie les deux autres, et trois mois plus
 * tard elles ne se ressemblent plus qu'approximativement.
 *
 * La mise en page vit donc ici une seule fois. Les trois sections ne
 * fournissent que leur titre et leurs cartes.
 *
 * Le GESTE lui-même — les cartes en arc, les flèches — vit dans `Eventail`,
 * parce que la bande des avis en a besoin à une taille plus petite dans la
 * même section. Ce composant ne garde que le décor : l'aplat, le titre, le
 * pied.
 */

export function BlocEventail({
  titreHaut,
  titreBas,
  cartes,
  ratio = 'aspect-[9/16]',
  texte,
  pied,
  etiquettePrecedent,
  etiquetteSuivant,
  serre = false,
  fond = 'fond-nuit',
  apres,
  encastre = false,
  avantTitre,
  revele = false,
}) {
  const reveleRef = useRevele()

  if (!cartes.length) return null

  return (
    /*
      DEUX FORMES POUR UNE MÊME MATIÈRE.

      `serre` supprime la respiration du HAUT : deux blocs de même couleur
      séparés par deux fois 112 px se lisent comme deux chapitres alors qu'ils
      n'en forment qu'un.

      `encastre` en fait une CARTE posée sur le fond de page — 32 px de marge,
      un rayon — au lieu d'une bande d'un bord à l'autre. C'est la forme du
      bloc des communes, et elle sert ici la même chose : on voit la page
      continuer derrière, et ce qui suit (le pied de page) retrouve un fond
      clair au lieu d'enchaîner sur un troisième aplat sombre.
    */
    <section
      className={
        encastre
          ? 'encart-page bg-ink py-10 sm:py-14'
          : `overflow-hidden text-[#F9F2E9] ${fond} pb-20 sm:pb-28 ${serre ? 'pt-6 sm:pt-8' : 'pt-20 sm:pt-28'}`
      }
    >
      <div
        ref={reveleRef}
        data-entete="sombre"
        className={[
          encastre
            ? `${fond} relative isolate mx-auto w-full max-w-large overflow-hidden rounded-[10px] px-5 py-16 text-[#F9F2E9] sm:px-8 sm:py-20`
            : 'container-large',
          revele ? 'revele' : '',
        ].join(' ')}
      >
        {/* Les orbes ne sont posées que dans la forme ENCASTRÉE : c'est celle
            de l'accueil, et la seule à porter l'aplat bleu sur une carte. La
            forme pleine largeur sert ailleurs, sur des fonds qui n'ont pas
            été pensés pour. `relative isolate` vient d'être ajouté juste
            au-dessus pour leur donner un cadre sans toucher à la pile
            existante. */}
        {encastre ? <OrbesDorees /> : null}
        {revele ? (
          /* Pas de `revele-bloc` ici : le bandeau d'horaires fait entrer ses
             cellules une à une, et une montée d'ensemble par-dessus se serait
             ajoutée à la leur — trente-six pixels au lieu de vingt-quatre, et
             deux fondus superposés. */
          <div>{avantTitre}</div>
        ) : (
          avantTitre
        )}

        {/* LE TITRE S'ÉCRIT, OU NE S'ÉCRIT PAS.

            Sous `revele`, chaque mot monte de derrière sa ligne, décalé de
            62 ms sur le précédent. La numérotation de la seconde ligne
            reprend là où la première s'arrête — sinon les deux lignes
            partiraient ensemble et le geste n'aurait plus de sens de
            lecture.

            Les autres blocs gardent un titre posé : trois sections qui
            s'écriraient l'une après l'autre feraient un site qui se raconte
            au lieu d'un site qui se montre. */}
        <h2 className="mx-auto max-w-[20ch] text-center font-display text-display-md font-normal leading-[1.1] tracking-[-0.05em]">
          <span className="block">{revele ? enMots(titreHaut) : titreHaut}</span>
          {titreBas ? (
            <span className="block">
              {revele ? enMots(titreBas, String(titreHaut).split(' ').length) : titreBas}
            </span>
          ) : null}
        </h2>

        <div className={`mt-10 sm:mt-12 ${revele ? 'revele-bloc' : ''}`} style={{ '--rang': 7 }}>
          <Eventail
            cartes={cartes}
            ratio={ratio}
            etiquettePrecedent={etiquettePrecedent}
            etiquetteSuivant={etiquetteSuivant}
          />
        </div>

        {texte || pied ? (
          <div
            className={`mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between ${
              revele ? 'revele-bloc' : ''
            }`}
            style={{ '--rang': 8 }}
          >
            {texte ? (
              <p className="max-w-[22rem] text-[0.92rem] leading-relaxed text-[#F9F2E9]/70">
                {texte}
              </p>
            ) : (
              <span />
            )}
            {pied}
          </div>
        ) : null}

        {revele ? (
          <div className="revele-bloc" style={{ '--rang': 9 }}>
            {apres}
          </div>
        ) : (
          apres
        )}
      </div>
    </section>
  )
}
