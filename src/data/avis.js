/**
 * AVIS CLIENTS — EMPLACEMENTS À REMPLIR.
 *
 * ════════════════════════════════════════════════════════════════════════
 *  CE FICHIER EST VOLONTAIREMENT VIDE. AUCUN AVIS N'A ÉTÉ INVENTÉ.
 * ════════════════════════════════════════════════════════════════════════
 *
 * Un avis client est une parole rapportée : l'écrire à la place de quelqu'un,
 * même « pour l'exemple », c'est publier un faux témoignage sur un site
 * commercial. Tant que les vrais avis ne sont pas copiés ici, la section de la
 * page d'accueil affiche des emplacements vides, explicitement signalés comme
 * tels — elle ne montre rien plutôt que d'inventer.
 *
 * ─── COMMENT LA REMPLIR ──────────────────────────────────────────────────
 *
 * Reprenez les avis Google de l'agence (fiche Google Business Profile
 * d'IMMOVIA), un objet par avis, dans cet ordre :
 *
 *   {
 *     auteur: 'Prénom N.',          // tel qu'il est publié sur Google
 *     date: '2026-09-14',           // AAAA-MM-JJ, la date de l'avis
 *     note: 5,                      // de 1 à 5
 *     texte: 'Le texte de l’avis, recopié sans retouche.',
 *     lien: 'https://…',            // adresse de l'avis sur Google Maps
 *   }
 *
 * La section s'allume d'elle-même dès qu'il y a au moins un avis : il n'y a
 * rien d'autre à modifier dans le code.
 */
export const avis = []

/** Nombre d'emplacements montrés tant qu'aucun avis n'est renseigné. */
export const EMPLACEMENTS_AVIS = 3
