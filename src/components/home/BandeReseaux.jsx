import { Instagram, Linkedin } from 'lucide-react'
import { agency } from '../../data/agency'
import { useLangue } from '../../lib/langue'
import { BlocEventail } from './BlocEventail'
import { AvisClients } from './AvisClients'

/**
 * EN DIRECT DE NOS RÉSEAUX.
 *
 * ════════════════════════════════════════════════════════════════════════
 *  EMPLACEMENTS À REMPLIR : les cartes attendent les publications Instagram
 *  de l'agence. Aucune image n'a été posée à leur place.
 * ════════════════════════════════════════════════════════════════════════
 *
 * POURQUOI DES CADRES VIDES PLUTÔT QUE DES IMAGES DE REMPLACEMENT : une photo
 * de banque dans un cadre Instagram donne à croire que l'agence publie ce
 * contenu-là. Les cadres restent vides et étiquetés — on voit exactement ce
 * qui manque, et où ça ira.
 *
 * COMMENT LES REMPLIR : remplacer `PUBLICATIONS` par la liste réelle, chaque
 * entrée portant sa vignette (`photo`), son lien (`href`) et sa légende
 * (`etiquette`). La mise en page ne change pas.
 */
const PUBLICATIONS = []

/** Nombre de cadres montrés tant qu'aucune publication n'est renseignée. */
const CADRES_VIDES = 5

const ICONES = { Instagram, LinkedIn: Linkedin }

export function BandeReseaux() {
  const { t } = useLangue()

  const cartes = PUBLICATIONS.length
    ? PUBLICATIONS
    : Array.from({ length: CADRES_VIDES }, (_, i) => ({
        cle: i,
        contenu: (
          <>
            <Instagram className="h-6 w-6 text-[#F9F2E9]/45" strokeWidth={1.4} aria-hidden="true" />
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#F9F2E9]/55">
              À remplir
            </span>
            <span className="text-[0.78rem] leading-snug text-[#F9F2E9]/40">
              {t('accueil.cadreVide')}
            </span>
          </>
        ),
      }))

  return (
    <BlocEventail
      titreHaut={t('accueil.reseauxTitreA')}
      titreBas={t('accueil.reseauxTitreB')}
      cartes={cartes}
      texte={t('accueil.reseauxTexte')}
      etiquettePrecedent={t('carrousel.precedentes')}
      etiquetteSuivant={t('carrousel.suivantes')}
      // La bande des avis vit DANS ce bloc : une seule section, un seul
      // aplat, un seul dégradé du haut jusqu'en bas.
      apres={<AvisClients />}
      pied={
        <div className="sm:text-right">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#F9F2E9]/55">
            {t('accueil.resterInforme')}
            {t('accueil.resterInformeEm')}
          </p>
          <ul className="mt-4 flex items-center gap-3 sm:justify-end">
            {agency.social.map((reseau) => {
              const Icone = ICONES[reseau.label]
              return (
                <li key={reseau.label}>
                  <a
                    href={reseau.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={reseau.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F9F2E9]/25 text-[#F9F2E9]/80 transition-colors duration-300 ease-plan hover:border-[#F9F2E9] hover:text-[#F9F2E9]"
                  >
                    {Icone ? (
                      <Icone className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      reseau.label
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      }
    />
  )
}
