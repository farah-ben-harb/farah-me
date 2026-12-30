type Caption = readonly [string, string];
type Capture = { src: string; caption: Caption };
type LinkedInVideo = { url: string; duration: string };
type LocalVideo = { src: string; caption: Caption };
export type ProjectMedia =
  | { linkedIn: LinkedInVideo; video?: LocalVideo; captures?: never }
  | { linkedIn?: never; video: LocalVideo; captures?: never }
  | { linkedIn?: never; video?: never; captures: readonly [Capture, ...Capture[]] };

function capture(name: string, fr: string, en: string): Capture {
  return { src: `/project-media/${name}.webp`, caption: [fr, en] };
}

const linkedInVideos = {
  football: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7522972662667706368/", duration: "0:24" },
  incidents: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7489980674485948416/", duration: "0:23" },
  azure: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7474064218867224577/", duration: "0:38" },
  alif: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7464338788245241856/", duration: "2:50" },
  openStack: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7459562236429127680/", duration: "0:53" },
};

export const projectMedia: Record<string, ProjectMedia> = {
  "footballmatch-ai-platform-mlops": { linkedIn: linkedInVideos.football },
  "devsecops-incident-platform": {
    linkedIn: linkedInVideos.incidents,
    video: {
      src: "/project-media/incidents.mp4",
      caption: ["Recherche et filtrage des incidents", "Searching and filtering incidents"],
    },
  },
  "gitops-delivery-platform": { linkedIn: linkedInVideos.incidents },
  "openstack-heat-infrastructure": { linkedIn: linkedInVideos.openStack },
  "k8s-cluster-automation": { linkedIn: linkedInVideos.openStack },
  "kubernetes-anomaly-detection-openstack": { linkedIn: linkedInVideos.alif },
  "flask-azure-devops-pipeline": { linkedIn: linkedInVideos.azure },
  "alif-app": { linkedIn: linkedInVideos.alif },
  "Alif.tn-App-k8s": { linkedIn: linkedInVideos.alif },
  devorecruiter: {
    video: {
      src: "/project-media/devorecruiter.mp4",
      caption: ["Pipeline GitHub Actions, synchronisation Argo CD et tableau de bord", "GitHub Actions pipeline, Argo CD sync and dashboard"],
    },
  },
  "crm-intelligence-mlops": {
    video: {
      src: "/project-media/mini-crm.mp4",
      caption: ["Prédiction du domaine technique à partir des compétences", "Predicting a technical domain from a list of skills"],
    },
  },
  "devorecruiter-gitops": {
    captures: [
      capture("devo-gitops", "Le manifeste Argo CD associe le chart Helm du frontend aux valeurs de développement.", "The Argo CD manifest pairs the frontend Helm chart with development values."),
    ],
  },
  "Application-Airport-Management": {
    captures: [
      capture("airport", "Exécution locale du service C# avec quatre vols fictifs. Trois sont programmés sur la semaine sélectionnée.", "Local C# service run with four sample flights. Three fall within the selected week."),
    ],
  },
  "wefarm-smart-agriculture-platform": {
    captures: [
      capture("wefarm", "Aperçu de l’écran de connexion WeFarm rendu à partir de la vue JavaFX.", "WeFarm sign-in screen rendered from the JavaFX view."),
    ],
  },
  "QuantumEscape-Game-2D-SDL": {
    captures: [
      capture("quantum", "Menu reconstitué à partir des sprites et des coordonnées du jeu SDL.", "Menu reconstructed from the SDL game’s sprites and coordinates."),
    ],
  },
  "SmartFarm-Desktop-Application": {
    captures: [
      capture("qt0", "Formulaire d’ajout de fournisseur dans l’interface Qt.", "The supplier form in the Qt interface."),
      capture("qt3", "Calendrier des événements et commandes de gestion.", "The event calendar and management controls."),
    ],
  },
  "CryptoCurrency-Project": {
    captures: [
      capture("chart68", "Graphique du notebook Jupyter comparant les variations sur 24 heures et 7 jours après regroupement par K-Means.", "Jupyter notebook plot comparing 24-hour and 7-day changes after K-Means clustering."),
      capture("chart15", "Matrice de corrélation des variables du marché dans le notebook.", "Market variable correlation matrix from the notebook."),
    ],
  },
  "CampusIdeas-SPA": {
    captures: [
      capture("campus-form", "Une proposition de potager illustre la validation des champs du formulaire Angular.", "A campus garden proposal illustrates Angular form validation."),
    ],
  },
};
