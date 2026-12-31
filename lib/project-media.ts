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
      capture("gitops-services", "Les cinq applications Argo CD et leurs fichiers Helm, d’après les manifestes de développement.", "Five Argo CD applications and their Helm files, based on the development manifests."),
    ],
  },
  "Application-Airport-Management": {
    captures: [
      capture("airport-departures", "Résultat de FlightService sur quatre vols fictifs vers Paris. Trois départs sont prévus du 1ᵉʳ au 7 juin.", "FlightService results for four sample flights to Paris. Three depart between 1 and 7 June."),
    ],
  },
  "wefarm-smart-agriculture-platform": {
    captures: [
      capture("wefarm-plots", "Aperçu de la liste des terrains avec les photos de WeFarm et trois parcelles fictives.", "Land listings using WeFarm’s photos and three sample plots."),
    ],
  },
  "QuantumEscape-Game-2D-SDL": {
    captures: [
      capture("quantum-cover", "Décor du menu et vaisseau issus des fichiers du jeu.", "Menu artwork and spacecraft from the game assets."),
      capture("quantum-level", "Vue du premier niveau à partir du décor utilisé par SDL.", "First level using the background loaded by SDL."),
    ],
  },
  "SmartFarm-Desktop-Application": {
    captures: [
      capture("smartfarm-events", "Calendrier Qt de SmartFarm avec quatre événements fictifs liés aux fournisseurs.", "SmartFarm’s Qt calendar with four sample supplier events."),
    ],
  },
  "CryptoCurrency-Project": {
    captures: [
      capture("crypto-btc", "Cours moyen journalier du bitcoin calculé à partir de 4 885 relevés du jeu de données.", "Daily average Bitcoin price calculated from 4,885 records in the dataset."),
      capture("crypto-market", "Variations sur 24 heures et 7 jours pour les huit actifs du dernier relevé.", "One-day and seven-day price changes for the eight assets in the final snapshot."),
    ],
  },
  "CampusIdeas-SPA": {
    captures: [
      capture("campus-suggestion", "Fiche Angular d’une suggestion fictive de potager partagé sur le campus.", "Angular detail view for a sample campus garden proposal."),
    ],
  },
};
