import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

/**
 * FRANÇAIS ET ALLEMAND — l'interface du site, dans les deux langues.
 *
 * POURQUOI L'ALLEMAND, ET PAS L'ANGLAIS
 *
 * L'agence est à Diebling, à onze kilomètres de la frontière. Son secteur
 * touche Sarrebruck, Blieskastel et Zweibrücken, et une part de ses acquéreurs
 * vient de Sarre et de Rhénanie-Palatinat. L'allemand n'est pas une langue de
 * prestige ajoutée pour faire international : c'est la langue des voisins.
 *
 * ─── CE QUI EST TRADUIT, ET CE QUI NE L'EST PAS ──────────────────────────
 *
 * TRADUIT : tout ce que ce dépôt écrit — navigation, boutons, intitulés de
 * section, libellés de formulaire, mentions des cartes de biens.
 *
 * PAS TRADUIT, ET C'EST ASSUMÉ : ce qui vient d'ailleurs. Les descriptions des
 * annonces arrivent du flux Modelo en français, les articles du journal sont
 * rédigés en français, les mentions légales sont un texte juridique français.
 * Les faire passer par une traduction automatique reviendrait à publier, sous
 * la responsabilité de l'agence, un texte que personne n'a relu — sur des
 * surfaces, des prix et des obligations légales. Ces blocs restent donc en
 * français, et le disent.
 *
 * ─── POURQUOI L'URL NE CHANGE PAS ────────────────────────────────────────
 *
 * Le choix de langue vit dans ce contexte et dans le stockage local, pas dans
 * l'adresse. C'est la seule façon de ne casser aucune des vingt-deux URL
 * existantes, qui sont indexées et liées depuis les articles. Le jour où il y
 * aura du CONTENU allemand — et pas seulement une interface allemande —, il
 * faudra des adresses à lui, et ce sera un autre chantier : une langue sans
 * contenu propre n'a rien à faire dans un sitemap.
 */

export const FR = 'fr'
export const DE = 'de'
export const CLE_LANGUE = 'immovia-langue'

export const LANGUES = [
  { code: FR, label: 'Français', court: 'FR' },
  { code: DE, label: 'Deutsch', court: 'DE' },
]

/**
 * LE DICTIONNAIRE.
 *
 * Une entrée par chaîne, le français d'abord — c'est la langue de référence,
 * celle du site tel qu'il existe. Une clé absente rend le français : il vaut
 * mieux un mot français au milieu d'une page allemande qu'un trou.
 */
const TEXTES = {
  /* ---- Navigation et en-tête ---------------------------------------- */
  'nav.accueil': ['Accueil', 'Startseite'],
  'nav.acheter': ['Acheter', 'Kaufen'],
  'nav.louer': ['Louer', 'Mieten'],
  'nav.vendre': ['Vendre', 'Verkaufen'],
  'nav.estimer': ['Estimer', 'Bewerten'],
  'nav.equipe': ['Équipe', 'Team'],
  'nav.contact': ['Contact', 'Kontakt'],
  'nav.recrutement': ['Recrutement', 'Karriere'],
  'nav.journal': ['Le journal', 'Journal'],
  'nav.favoris': ['Mes favoris', 'Meine Favoriten'],
  'nav.espaceVendeur': ['Espace vendeur', 'Verkäuferbereich'],
  'entete.estimerMonBien': ['Estimer mon bien', 'Immobilie bewerten'],
  'entete.menu': ['Menu', 'Menü'],
  'entete.fermer': ['Fermer', 'Schließen'],
  'entete.modeNuit': ['Passer en mode nuit', 'Zum Nachtmodus wechseln'],
  'entete.modeJour': ['Passer en mode jour', 'Zum Tagmodus wechseln'],
  'entete.langue': ['Langue', 'Sprache'],

  /* ---- Méga-menu ------------------------------------------------------ */
  'menu.acheterLouer': ['Acheter & louer', 'Kaufen & mieten'],
  'menu.biensVente': ['Biens à vendre', 'Immobilien zum Verkauf'],
  'menu.biensLocation': ['Biens à louer', 'Immobilien zur Miete'],
  'menu.vendre': ['Vendre', 'Verkaufen'],
  'menu.accompagnement': ['Notre accompagnement', 'Unsere Begleitung'],
  'menu.agence': ['L’agence', 'Die Agentur'],
  'menu.rejoindre': ['Nous rejoindre', 'Zum Team stoßen'],
  'menu.contacter': ['Nous contacter', 'Kontakt aufnehmen'],
  'menu.communes': ['Nos communes', 'Unsere Gemeinden'],
  'menu.quartiers': ['Quartiers de Sarreguemines', 'Stadtteile von Saargemünd'],
  'menu.secteur': ['Notre secteur', 'Unser Gebiet'],
  'menu.parType': ['Par type', 'Nach Objektart'],
  'menu.parBudget': ['Par budget', 'Nach Budget'],
  'menu.parCommune': ['Par commune', 'Nach Gemeinde'],
  'menu.voirTout': ['Voir tout', 'Alle ansehen'],
  'menu.biensAVendre': ['biens à vendre', 'Objekte zum Verkauf'],
  'menu.biensALouer': ['biens à louer', 'Objekte zur Miete'],
  'menu.aProximite': ['À proximité immédiate', 'In unmittelbarer Nähe'],
  'menu.alentours': ['Aux alentours', 'In der Umgebung'],
  'menu.plusLoin': ['Plus loin dans le secteur', 'Weiter im Gebiet'],
  'menu.moins10': ['moins de 10 km', 'unter 10 km'],
  'menu.de10a15': ['10 à 15 km', '10 bis 15 km'],
  'menu.plus15': ['15 km et plus', 'ab 15 km'],

  /* ---- Accueil -------------------------------------------------------- */
  'accueil.accrocheA': ['L’immobilier, avec ', 'Immobilien, mit '],
  'accueil.accrocheB': ['exigence et proximité.', 'Anspruch und Nähe.'],
  'accueil.sousTitre': [
    'Vente, location et estimation de biens d’exception, à Diebling et dans toute la Moselle.',
    'Verkauf, Vermietung und Bewertung außergewöhnlicher Immobilien, in Diebling und im ganzen Departement Moselle.',
  ],
  'accueil.aLaVente': ['À la vente', 'Zum Verkauf'],
  'accueil.aLaLocation': ['À la location', 'Zur Miete'],
  'accueil.titreVente': ['Nos biens à vendre, ', 'Unsere Immobilien zum Verkauf, '],
  'accueil.titreVenteEm': ['en Moselle-Est.', 'in Ostlothringen.'],
  'accueil.titreLocation': ['Nos biens à louer, ', 'Unsere Mietobjekte, '],
  'accueil.titreLocationEm': ['prêts à habiter.', 'bezugsfertig.'],
  'accueil.voirVentes': ['Voir tous les biens à vendre', 'Alle Verkaufsobjekte ansehen'],
  'accueil.voirLocations': ['Voir toutes les locations', 'Alle Mietobjekte ansehen'],
  'accueil.communesTitre': ['Trouvez votre bien, ', 'Finden Sie Ihre Immobilie, '],
  'accueil.communesTitreEm': ['commune par commune.', 'Gemeinde für Gemeinde.'],
  'accueil.toutesCommunes': ['Toutes nos communes', 'Alle unsere Gemeinden'],
  'accueil.reseauxTitreA': ['En direct', 'Direkt'],
  'accueil.reseauxTitreB': ['de nos réseaux', 'aus unseren Netzwerken'],
  'accueil.suivreInstagram': ['Nous suivre sur Instagram', 'Uns auf Instagram folgen'],
  'accueil.lettreIntitule': ['La lettre d’IMMOVIA', 'Der IMMOVIA-Newsletter'],
  'accueil.resterInforme': ['Restez ', 'Bleiben Sie '],
  'accueil.resterInformeEm': ['informé.', 'informiert.'],
  'accueil.lettreTexte': [
    'Les nouveaux biens, les analyses du marché de la Moselle-Est et les conseils de l’agence, quelques fois par an.',
    'Neue Objekte, Marktanalysen aus Ostlothringen und Tipps der Agentur — einige Male im Jahr.',
  ],
  'accueil.votreEmail': ['Votre adresse e-mail', 'Ihre E-Mail-Adresse'],
  'accueil.sInscrire': ['S’inscrire', 'Anmelden'],
  'accueil.vieMoselle': ['La vie en Moselle-Est', 'Das Leben in Ostlothringen'],
  'accueil.decouvrir': ['Découvrir', 'Entdecken'],
  'accueil.pourquoiA': ['Pourquoi', 'Warum'],
  'accueil.pourquoiB': ['nous choisir', 'uns wählen'],
  'accueil.confianceIntitule': ['Ils nous ont fait confiance', 'Sie haben uns vertraut'],
  'accueil.avisTitre': ['Ce qu’en disent ', 'Was unsere '],
  'accueil.avisTitreEm': ['nos clients.', 'Kunden sagen.'],
  'accueil.journalIntitule': ['Le journal', 'Das Journal'],
  'accueil.journalTitre': ['Le marché de la Moselle-Est, ', 'Der Markt in Ostlothringen, '],
  'accueil.journalTitreEm': ['vu de l’intérieur.', 'von innen gesehen.'],
  'accueil.lireJournal': ['Lire le journal', 'Journal lesen'],
  'accueil.agenceIntitule': ['L’agence', 'Die Agentur'],
  'accueil.parlonsA': ['Parlons de ', 'Sprechen wir über '],
  'accueil.parlonsB': ['votre projet.', 'Ihr Vorhaben.'],
  'accueil.horaires': ['Horaires', 'Öffnungszeiten'],

  /* ---- Carrousels ------------------------------------------------------ */
  'carrousel.precedents': ['Biens précédents', 'Vorherige Objekte'],
  'carrousel.suivants': ['Biens suivants', 'Nächste Objekte'],
  'carrousel.precedentes': ['Publications précédentes', 'Vorherige Beiträge'],
  'carrousel.suivantes': ['Publications suivantes', 'Nächste Beiträge'],
  'carrousel.precedent': ['Avis précédent', 'Vorherige Bewertung'],
  'carrousel.suivant': ['Avis suivant', 'Nächste Bewertung'],

  /* ---- Cartes de biens et recherche ----------------------------------- */
  'bien.votreConseiller': ['Votre conseiller', 'Ihr Berater'],
  'bien.chambres': ['ch.', 'Zi.'],
  'bien.sallesDeBain': ['sdb', 'Bäder'],
  'bien.pieces': ['pièces', 'Zimmer'],
  'bien.piece': ['pièce', 'Zimmer'],
  'bien.vendu': ['Vendu', 'Verkauft'],
  'bien.sousCompromis': ['Sous compromis', 'Reserviert'],
  'recherche.typeDeBien': ['Type de bien', 'Objektart'],
  'recherche.localisation': ['Localisation', 'Lage'],
  'recherche.budgetMax': ['Budget max (€)', 'Budget max. (€)'],
  'recherche.surfaceMin': ['Surface min (m²)', 'Fläche min. (m²)'],
  'recherche.rechercher': ['Rechercher', 'Suchen'],
  'recherche.tous': ['Tous', 'Alle'],
  'recherche.toutes': ['Toutes', 'Alle'],
  'recherche.indifferent': ['Indifférent', 'Beliebig'],
  'recherche.neuf': ['Neuf', 'Neubau'],
  'recherche.transaction': ['Transaction', 'Transaktion'],
  'recherche.vente': ['Vente', 'Kauf'],
  'recherche.location': ['Location', 'Miete'],
  'recherche.typeTransaction': ['Type de transaction', 'Art der Transaktion'],
  'recherche.rechercherUnBien': ['Rechercher un bien', 'Eine Immobilie suchen'],
  'recherche.etape': ['Étape', 'Schritt'],
  'recherche.precedent': ['Précédent', 'Zurück'],
  'recherche.suivant': ['Suivant', 'Weiter'],

  /* ---- Pages commune et quartier -------------------------------------- */
  'commune.biensA': ['Biens à', 'Immobilien in'],
  'commune.aucunBien': [
    'Aucun bien n’est disponible dans cette commune en ce moment.',
    'In dieser Gemeinde ist derzeit keine Immobilie verfügbar.',
  ],
  'commune.voirSecteur': ['Voir tout le secteur', 'Gesamtes Gebiet ansehen'],
  'commune.distance': ['de l’agence', 'von der Agentur'],
  'quartier.de': ['Quartier de Sarreguemines', 'Stadtteil von Saargemünd'],
  'quartier.ancienneCommune': ['Ancienne commune', 'Ehemalige Gemeinde'],
  'quartier.source': ['Source', 'Quelle'],

  /* ---- Pied de page ---------------------------------------------------- */
  'pied.informations': ['Informations', 'Informationen'],
  'pied.estimez': ['Estimez votre bien', 'Immobilie bewerten lassen'],
  'pied.vendreAvecNous': ['Vendre avec nous', 'Mit uns verkaufen'],
  'pied.articles': ['Articles', 'Artikel'],
  'pied.honoraires': ['Nos honoraires', 'Unsere Honorare'],
  'pied.mentions': ['Mentions légales', 'Impressum'],
  'pied.confidentialite': ['Politique de confidentialité', 'Datenschutzerklärung'],
  'pied.planDuSite': ['Plan du site', 'Sitemap'],
  'pied.legales': ['Informations légales', 'Rechtliche Hinweise'],
  'pied.biensRecents': ['Biens récents', 'Neueste Objekte'],
  'pied.droits': ['Tous droits réservés.', 'Alle Rechte vorbehalten.'],

  /* ---- Mention de langue ------------------------------------------------ */
  'langue.contenuFr': [
    '',
    'Objektbeschreibungen und Journalartikel erscheinen auf Französisch — sie stammen aus dem Bestand der Agentur und werden nicht maschinell übersetzt.',
  ],
}

const ContexteLangue = createContext({ langue: FR, t: (cle) => cle, changer: () => {} })

/** Le choix mémorisé, ou `null`. */
function langueMemorisee() {
  if (typeof window === 'undefined') return null
  try {
    const v = window.localStorage.getItem(CLE_LANGUE)
    return v === FR || v === DE ? v : null
  } catch {
    return null
  }
}

export function FournisseurLangue({ children }) {
  const [langue, setLangue] = useState(FR)

  // Le choix est lu APRÈS le premier rendu, comme le thème : au premier
  // passage, le serveur de prérendu et le navigateur doivent écrire la même
  // chose, et le stockage local n'existe que d'un côté.
  useEffect(() => {
    const memorisee = langueMemorisee()
    if (memorisee) setLangue(memorisee)
  }, [])

  // `<html lang>` suit : c'est lui que lisent les lecteurs d'écran pour
  // choisir leur voix, et un texte allemand lu avec une prononciation
  // française est inécoutable.
  useEffect(() => {
    document.documentElement.setAttribute('lang', langue)
  }, [langue])

  const changer = useCallback((suivante) => {
    setLangue(suivante)
    try {
      window.localStorage.setItem(CLE_LANGUE, suivante)
    } catch {
      // Sans stockage, le choix vaut pour la session.
    }
  }, [])

  const valeur = useMemo(() => {
    const index = langue === DE ? 1 : 0
    const t = (cle) => {
      const entree = TEXTES[cle]
      if (!entree) return cle
      return entree[index] || entree[0]
    }
    return { langue, t, changer }
  }, [langue, changer])

  return <ContexteLangue.Provider value={valeur}>{children}</ContexteLangue.Provider>
}

export const useLangue = () => useContext(ContexteLangue)
