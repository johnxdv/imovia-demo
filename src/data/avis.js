/**
 * AVIS CLIENTS — LE SECOURS, SI L'API GOOGLE NE RÉPOND PAS.
 *
 * ════════════════════════════════════════════════════════════════════════
 *  CE FICHIER EST VOLONTAIREMENT VIDE. AUCUN AVIS N'A ÉTÉ INVENTÉ.
 * ════════════════════════════════════════════════════════════════════════
 *
 * Un avis client est une parole rapportée : l'écrire à la place de quelqu'un,
 * même « pour l'exemple », c'est publier un faux témoignage sur un site
 * commercial.
 *
 * ─── CE FICHIER EST DEVENU UN SECOURS, PAS LA SOURCE ─────────────────────
 *
 * Les avis affichés viennent maintenant de l'API Google Places, à
 * l'exécution : c'est la voie officielle, elle porte l'attribution exigée et
 * elle reste à jour sans que personne n'y touche. Voir `api/avis-google.js`.
 *
 * Ce fichier ne sert plus que si l'API ne répond rien — clé non posée, quota
 * dépassé — ET que l'agence a recueilli l'accord des auteurs pour recopier
 * leurs avis ici. Sans cet accord, il reste vide, et la section montre un
 * lien vers la fiche.
 *
 * ─── COMMENT LE REMPLIR, LE CAS ÉCHÉANT ──────────────────────────────────
 *
 * Un objet par avis, dans cet ordre :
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
