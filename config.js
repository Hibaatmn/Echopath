/*
 * ===========================================================================
 *  EchoPath — configuration centralisée de la page vitrine
 * ===========================================================================
 *  Ce fichier est lu par la page à chaque ouverture : il se modifie avec un
 *  simple éditeur de texte, SANS recompiler le projet.
 *
 *  Règles :
 *   - Chemins RELATIFS au dossier de la page (ex. "documents/rapport.pdf").
 *   - Un livrable dont le fichier vaut null est affiché « Bientôt disponible »
 *     et ses boutons sont désactivés.
 *   - Après avoir déposé un fichier dans le bon dossier, renseigner son chemin
 *     ci-dessous (et éventuellement sa taille, à titre indicatif).
 * ===========================================================================
 */
window.ECHOPATH_VITRINE = {
  /* ------------------------------------------------------------------ */
  /* Lien de retour vers la page principale du professeur (facultatif).  */
  /* Exemple : { url: "../index.html", label: "Retour aux projets" }     */
  /* ------------------------------------------------------------------ */
  retour: null, // Site autonome : renseigner l’URL publique du portfolio si disponible.

  /* ------------------------------------------------------------------ */
  /* Logos officiels. Déposer les fichiers dans images/logos/, puis :    */
  /*   ensa: "images/logos/ensa-berrechid.png"                           */
  /*   universite: "images/logos/universite-hassan-premier.png"          */
  /* ------------------------------------------------------------------ */
  logos: {
    ensa: "images/logos/ensa-berrechid.png",
    universite: "images/logos/universite-hassan-premier.png",
  },

  /* ------------------------------------------------------------------ */
  /* Application EchoPath (serveur Python / Flask).                      */
  /* ------------------------------------------------------------------ */
  application: {
    // Adresse d'un serveur EchoPath joignable depuis le poste du visiteur,
    // par exemple "http://192.168.1.20:5000". null = aucun serveur en ligne :
    // la page affiche alors la procédure de lancement local.
    serverUrl: null,
    dashboardPath: "/",
    patientPath: "/patient",
    // Autoriser le visiteur à saisir lui-même une adresse (mémorisée dans son navigateur).
    allowVisitorUrl: true,
  },

  /* ------------------------------------------------------------------ */
  /* Code source et archive complète.                                    */
  /* ------------------------------------------------------------------ */
  code: {
    // Dépôt en ligne (GitHub, GitLab…), ex. "https://github.com/compte/echopath". null = aucun.
    repositoryUrl: null,
    // Explorateur intégré (généré par scripts/generer-code-source.mjs).
    browser: "downloads/code-source.js",
    // Archive ZIP complète de l'application.
    archive: "downloads/EchoPath-application.zip",
    archiveSize: "3,3 Mo",
  },

  // Guide d'installation (PDF), consulté depuis la section « Application ».
  installationGuide: { file: "documents/guide-installation.pdf", size: "131 Ko" },

  /* ------------------------------------------------------------------ */
  /* Documentation et simulation : une carte par entrée.                  */
  /*   viewer : "pdf" | "video" | "image" | "gallery" | "none"           */
  /*   icon   : file | article | slides | video | network | circuit |    */
  /*            photo | book                                             */
  /* ------------------------------------------------------------------ */
  documents: [
    {
      id: "rapport",
      title: "Rapport du projet",
      description: "Rapport complet : contexte, étude, conception, réalisation, tests et perspectives.",
      format: "PDF",
      icon: "file",
      viewer: "pdf",
      file: null, // ex. "documents/rapport-echopath.pdf"
      size: null,
    },
    {
      id: "article",
      title: "Article scientifique",
      description: "Article présentant la méthode de localisation acoustique par zones et les résultats.",
      format: "PDF",
      icon: "article",
      viewer: "pdf",
      file: null, // ex. "documents/article-echopath.pdf"
      size: null,
    },
    {
      id: "presentation",
      title: "Présentation",
      description: "Support de soutenance du projet.",
      format: "PDF ou PPTX",
      icon: "slides",
      viewer: "pdf", // mettre "none" pour un fichier .pptx (téléchargement uniquement)
      file: null, // ex. "documents/presentation-echopath.pdf"
      size: null,
    },
    {
      id: "video",
      title: "Vidéo de simulation",
      description:
        "Enregistrement d'écran du scénario automatique de démonstration (mode simulation), sans commentaire audio.",
      format: "MP4",
      icon: "video",
      viewer: "video",
      file: "videos/demonstration-simulation.mp4",
      poster: "images/captures/video-apercu.jpg",
      details:
        "On y voit successivement : la localisation à l'accueil, un déplacement vers le couloir, une double détection " +
        "qui suspend le guidage, une transition trop rapide refusée, la relocalisation, puis l'arrivée en salle de consultation.",
      size: "1,7 Mo",
    },
    {
      id: "architecture",
      title: "Schéma d'architecture IoT",
      description: "Capteurs de son, Raspberry Pi 5, traitement, Wi-Fi, supervision, smartphone et écouteurs.",
      format: "PNG",
      icon: "network",
      viewer: "image",
      file: "images/schemas/architecture-iot.png",
      size: "260 Ko",
    },
    {
      id: "montage",
      title: "Schéma du montage électronique",
      description: "Câblage des trois capteurs de son et des LED d'état sur la Raspberry Pi 5.",
      format: "PNG ou PDF",
      icon: "circuit",
      viewer: "image",
      file: null, // ex. "images/schemas/montage-electronique.png"
      size: null,
    },
    {
      id: "photos",
      title: "Photographies du prototype",
      description: "Maquette hospitalière, capteurs, Raspberry Pi 5 et montage réalisé.",
      format: "JPG",
      icon: "photo",
      viewer: "gallery", // les images sont listées dans « photos » ci-dessous
      file: null,
      size: null,
    },
    {
      id: "documentation",
      title: "Documentation technique",
      description: "Architecture logicielle, API REST, procédure de démonstration et résultats des tests.",
      format: "PDF",
      icon: "book",
      viewer: "pdf",
      file: "documents/documentation-technique.pdf",
      size: "319 Ko",
    },
  ],

  /* ------------------------------------------------------------------ */
  /* Photographies du prototype (galerie). Exemple :                     */
  /*   { file: "images/prototype/maquette.jpg", caption: "Maquette" }    */
  /* ------------------------------------------------------------------ */
  photos: [],

  /* Aperçu affiché dans l'en-tête (captures réelles de l'application). */
  apercu: {
    dashboard: "images/captures/dashboard-vue-ensemble.png",
    patient: "images/captures/patient-guidage.png",
  },

  /* ------------------------------------------------------------------ */
  /* Captures d'écran réelles de l'application (mode simulation).        */
  /* ------------------------------------------------------------------ */
  captures: [
    { file: "images/captures/dashboard-vue-ensemble.png", caption: "Tableau de bord — vue d'ensemble" },
    { file: "images/captures/dashboard-carte.png", caption: "Carte hospitalière et itinéraire" },
    { file: "images/captures/dashboard-simulation.png", caption: "Mode simulation" },
    { file: "images/captures/patient-ambigu.png", caption: "Interface patient — localisation ambiguë" },
  ],
};
