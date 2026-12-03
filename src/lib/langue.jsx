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
  'menu.nosReseaux': ['Nos réseaux', 'Unsere Netzwerke'],
  'menu.quartiersCourt': ['quartiers', 'Stadtteile'],
  'menu.toutLeSecteur': ['Tout le secteur', 'Das ganze Gebiet'],
  'menu.toutesLocations': ['Toutes nos locations', 'Alle Mietobjekte'],
  'menu.biensAVendre': ['biens à vendre', 'Objekte zum Verkauf'],
  'menu.biensALouer': ['biens à louer', 'Objekte zur Miete'],
  'menu.aProximite': ['À proximité immédiate', 'In unmittelbarer Nähe'],
  'menu.alentours': ['Aux alentours', 'In der Umgebung'],
  'menu.plusLoin': ['Plus loin dans le secteur', 'Weiter im Gebiet'],
  'menu.moins10': ['moins de 10 km', 'unter 10 km'],
  'menu.de10a15': ['10 à 15 km', '10 bis 15 km'],
  'menu.plus15': ['15 km et plus', 'ab 15 km'],

  /* ---- Accueil -------------------------------------------------------- */
  // LES DEUX LIGNES DU SLOGAN, ET LA COUPURE ENTRE ELLES.
  //
  // La référence casse son slogan après la virgule — « Votre sérénité, » puis
  // « notre métier. » —, et laisse les deux lignes en romain. La coupure est
  // donc portée par le dictionnaire, et non par une largeur en `ch` : une
  // largeur réglée pour que le français tombe au bon endroit ferait couper
  // l'allemand n'importe où, et le texte le plus gros de la page est le
  // dernier endroit où laisser le hasard décider.
  'accueil.accrocheA': ['L’immobilier,', 'Immobilien,'],
  'accueil.accrocheB': ['avec exigence et proximité.', 'mit Anspruch und Nähe.'],
  // C'est la ligne de droite qui porte l'italique, comme chez eux
  // (« Villas et appartements à vendre » — l'italique sur « à vendre »).
  'accueil.sousTitreA': ['Vente, location et estimation de biens ', 'Verkauf, Vermietung und Bewertung '],
  'accueil.sousTitreEm': ['d’exception', 'außergewöhnlicher Immobilien'],
  'accueil.sousTitreB': [
    ', à Diebling et dans toute la Moselle.',
    ', in Diebling und im ganzen Departement Moselle.',
  ],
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
  'accueil.railVente': [
    'Maisons, appartements et terrains à vendre en Moselle-Est',
    'Häuser, Wohnungen und Grundstücke zum Verkauf in Ostlothringen',
  ],
  'accueil.railLocation': [
    'Appartements et locaux à louer dans le secteur de l’agence',
    'Wohnungen und Gewerbeflächen zur Miete im Gebiet der Agentur',
  ],
  'accueil.chapeauVente': [
    'Une sélection de maisons, d’appartements et de terrains, à la vente dans le secteur de l’agence.',
    'Eine Auswahl an Häusern, Wohnungen und Grundstücken, zum Verkauf im Gebiet der Agentur.',
  ],
  'accueil.chapeauLocation': [
    'Des appartements et des locaux professionnels, disponibles à la location dès maintenant.',
    'Wohnungen und Gewerbeflächen, ab sofort zur Miete verfügbar.',
  ],
  'accueil.voirVentes': ['Voir tous les biens à vendre', 'Alle Verkaufsobjekte ansehen'],
  'accueil.enLocation': ['En location', 'Zur Miete'],
  'accueil.voirLocations': ['Voir toutes les locations', 'Alle Mietobjekte ansehen'],
  'accueil.communesTitre': ['Trouvez votre bien, ', 'Finden Sie Ihre Immobilie, '],
  'accueil.communesTitreEm': ['commune par commune.', 'Gemeinde für Gemeinde.'],
  'accueil.toutesCommunes': ['Toutes nos communes', 'Alle unsere Gemeinden'],
  'accueil.communesChapeau': [
    'De Diebling à Sarreguemines, de Forbach à Saint-Avold : chaque commune a ses prix, ses quartiers et les biens que l’agence y propose.',
    'Von Diebling bis Saargemünd, von Forbach bis Sankt Avold: jede Gemeinde hat ihre Preise, ihre Viertel und die Objekte, die die Agentur dort anbietet.',
  ],
  'accueil.aVendre': ['à vendre', 'zum Verkauf'],
  'accueil.aLouer': ['à louer', 'zur Miete'],
  'accueil.reseauxTitreA': ['En direct', 'Direkt'],
  'accueil.reseauxTitreB': ['de nos réseaux', 'aus unseren Netzwerken'],
  'accueil.suivreInstagram': ['Nous suivre sur Instagram', 'Uns auf Instagram folgen'],
  'accueil.publication': ['Publication', 'Beitrag'],
  'accueil.cadreVide': [
    'Publication Instagram à venir',
    'Instagram-Beitrag folgt',
  ],
  'accueil.reseauxTexte': [
    'Nos biens en visite vidéo, et les coins de Moselle-Est que nous aimons, sur Instagram.',
    'Unsere Objekte im Video-Rundgang und die Ecken Ostlothringens, die wir mögen — auf Instagram.',
  ],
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
  // LA PHRASE DE LA BANDE PHOTOGRAPHIQUE, EN DEUX VOIX.
  // Romain puis italique, dans la foulée et sans retour à la ligne — la
  // seconde partie est une incise, pas une seconde phrase. Les mots sont ceux
  // de la page « À propos » de l'agence.
  'accueil.artPhraseA': ['On ne vit pas ici par hasard.', 'Man lebt nicht zufällig hier.'],
  'accueil.artPhraseB': [
    'Encore faut-il bien y choisir sa maison.',
    'Man muss nur das richtige Haus wählen.',
  ],
  'accueil.aProposIntitule': ['À propos d’IMMOVIA', 'Über IMMOVIA'],
  'accueil.faireConnaissance': ['Faire connaissance', 'Uns kennenlernen'],
  'engagement.proximite.titre': ['Proximité', 'Nähe'],
  'engagement.proximite.texte': [
    'En étant entièrement disponibles pour vous, en connaissant chaque quartier, chaque rue et les réalités de notre secteur pour vous apporter des conseils pertinents.',
    'Indem wir ganz für Sie da sind, jedes Viertel, jede Straße und die Gegebenheiten unseres Gebiets kennen, um Sie fundiert zu beraten.',
  ],
  'engagement.confiance.titre': ['Confiance', 'Vertrauen'],
  'engagement.confiance.texte': [
    'En construisant une relation basée sur la transparence, la sincérité et le respect de nos engagements.',
    'Indem wir eine Beziehung aufbauen, die auf Transparenz, Aufrichtigkeit und der Einhaltung unserer Zusagen beruht.',
  ],
  // TROIS ENGAGEMENTS, ET NON QUATRE. « Exigence » et « Innovation »
  // disaient la même chose par deux chemins — soigner la présentation d'un
  // bien, et employer les bons outils pour la diffuser. Les deux textes sont
  // fondus en un seul, sans qu'une idée soit perdue : la présentation
  // soignée, les photos professionnelles, la sélection des acquéreurs, les
  // méthodes éprouvées et les outils numériques y sont tous.
  'engagement.exigence.titre': ['Exigence', 'Anspruch'],
  // La fusion des deux engagements avait donné une phrase de trente-cinq
  // mots, avec un tiret au milieu pour recoller les morceaux. C'était du
  // français de synthèse : grammaticalement juste, et illisible à voix haute.
  // Deux phrases courtes disent la même chose et se lisent.
  'engagement.exigence.texte': [
    'Des photographies professionnelles, une présentation soignée, des acquéreurs choisis avec soin. Aux méthodes qui ont fait leurs preuves, nous ajoutons les meilleurs outils d’aujourd’hui.',
    'Professionelle Fotos, eine sorgfältige Präsentation, mit Bedacht ausgewählte Käufer. Zu den bewährten Methoden fügen wir die besten Werkzeuge von heute hinzu.',
  ],
  'accueil.pointAcheter': [
    'Découvrez nos biens disponibles et trouvez celui qui correspond à votre projet.',
    'Entdecken Sie unsere verfügbaren Objekte und finden Sie das, was zu Ihrem Vorhaben passt.',
  ],
  'accueil.pointLouer': [
    'Découvrez nos biens à louer et trouvez votre prochain chez-vous.',
    'Entdecken Sie unsere Mietobjekte und finden Sie Ihr nächstes Zuhause.',
  ],
  'accueil.pointVendre': [
    'De l’estimation à la signature, nous vous accompagnons à chaque étape.',
    'Von der Bewertung bis zur Unterschrift begleiten wir Sie bei jedem Schritt.',
  ],
  'accueil.pourquoiA': ['Pourquoi', 'Warum'],
  'accueil.pourquoiB': ['nous choisir', 'uns wählen'],
  'accueil.confianceIntitule': ['Ils nous ont fait confiance', 'Sie haben uns vertraut'],
  'accueil.avisTitre': ['Ce qu’en disent', 'Was unsere'],
  'accueil.avisTitreEm': ['nos clients.', 'Kunden sagen.'],
  'accueil.avisSur': ['avis vérifiés', 'geprüfte Bewertungen'],
  'accueil.avisCadreVide': ['Avis Google à venir', 'Google-Bewertung folgt'],
  'accueil.avisVides': [
    'Les avis Google de l’agence n’ont pas encore été repris ici. Aucun témoignage n’a été inventé pour remplir cette section : elle reste vide tant que de vrais avis n’y sont pas recopiés.',
    'Die Google-Bewertungen der Agentur wurden hier noch nicht übernommen. Es wurde kein Erfahrungsbericht erfunden, um diesen Abschnitt zu füllen: Er bleibt leer, bis echte Bewertungen eingetragen sind.',
  ],
  'accueil.avisGoogle': ['Voir la fiche Google de l’agence', 'Google-Eintrag der Agentur ansehen'],
  'accueil.journalIntitule': ['Le journal', 'Das Journal'],
  'accueil.journalTitre': ['Le marché de la Moselle-Est, ', 'Der Markt in Ostlothringen, '],
  'accueil.journalTitreEm': ['vu de l’intérieur.', 'von innen gesehen.'],
  'accueil.lireJournal': ['Lire le journal', 'Journal lesen'],
  'accueil.equipeTitreA': ['Une équipe engagée,', 'Ein engagiertes Team,'],
  'accueil.equipeTitreB': ['à vos côtés.', 'an Ihrer Seite.'],
  'accueil.equipeTexte': [
    'Deux conseillers qui connaissent le secteur, joignables directement, et qui suivent votre projet du premier rendez-vous à la signature.',
    'Zwei Berater, die das Gebiet kennen, direkt erreichbar sind und Ihr Vorhaben vom ersten Termin bis zur Unterschrift begleiten.',
  ],
  'accueil.rejoindreTexte': [
    'Nous cherchons des conseillers qui font de l’immobilier autrement.',
    'Wir suchen Berater, die Immobilien anders denken.',
  ],
  'accueil.agenceIntitule': ['L’agence', 'Die Agentur'],
  'accueil.parlonsA': ['Parlons de ', 'Sprechen wir über '],
  'accueil.parlonsB': ['votre projet.', 'Ihr Vorhaben.'],
  'accueil.horaires': ['Horaires', 'Öffnungszeiten'],
  'accueil.parlonsTexte': [
    'Une question, une visite, une estimation : passez nous voir à Diebling, ou écrivez-nous.',
    'Eine Frage, eine Besichtigung, eine Bewertung: Besuchen Sie uns in Diebling oder schreiben Sie uns.',
  ],

  /* ---- Carrousels ------------------------------------------------------ */
  'carrousel.precedents': ['Biens précédents', 'Vorherige Objekte'],
  'carrousel.suivants': ['Biens suivants', 'Nächste Objekte'],
  'carrousel.precedentes': ['Publications précédentes', 'Vorherige Beiträge'],
  'carrousel.suivantes': ['Publications suivantes', 'Nächste Beiträge'],
  'carrousel.pause': ['Mettre le carrousel en pause', 'Karussell anhalten'],
  'carrousel.reprendre': ['Reprendre le défilement', 'Weiterlaufen lassen'],
  'carrousel.page': ['Page', 'Seite'],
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
  'recherche.entree': ['Entrée', 'Enter'],
  'recherche.criteres': ['Recherche détaillée', 'Detailsuche'],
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
  'pied.creditsPhotos': ['Crédits photos', 'Bildnachweise'],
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
