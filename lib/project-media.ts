type Caption = readonly [string, string];
type Capture = { src: string; title: Caption; caption: Caption };
type LinkedInVideo = { url: string; duration: string };
type LocalVideo = { src: string; caption: Caption };
export type ProjectMedia =
  | { linkedIn: LinkedInVideo; video?: LocalVideo; captures?: never }
  | { linkedIn?: never; video: LocalVideo; captures?: never }
  | { linkedIn?: never; video?: never; captures: readonly [Capture, ...Capture[]] };

function capture(name: string, title: Caption, fr: string, en: string): Capture {
  return { src: `/project-media/${name}.webp`, title, caption: [fr, en] };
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
      capture("gitops-services", ["Applications", "Applications"], "Les cinq applications Argo CD et leurs fichiers Helm, d’après les manifestes de développement.", "Five Argo CD applications and their Helm files, based on the development manifests."),
      capture("gitops-bootstrap", ["Initialisation", "Bootstrap"], "Le manifeste Kustomize regroupe le projet Argo CD et les cinq applications de développement.", "Kustomize groups the Argo CD project and its five development applications."),
      capture("gitops-frontend", ["Frontend", "Frontend"], "Configuration Helm du frontend en développement, avec le service Kubernetes et les deux sondes de santé.", "Development Helm settings for the frontend, including its Kubernetes service and both health probes."),
    ],
  },
  "Application-Airport-Management": {
    captures: [
      capture("airport-departures", ["Départs", "Departures"], "Résultat de FlightService sur quatre vols fictifs vers Paris. Trois départs sont prévus du 1ᵉʳ au 7 juin.", "FlightService results for four sample flights to Paris. Three depart between 1 and 7 June."),
      capture("airport-plane", ["Planning", "Schedule"], "Planning de trois vols fictifs affectés au même Boeing dans FlightService.", "Three sample flights assigned to the same Boeing in FlightService."),
      capture("airport-delay", ["Retard", "Delay"], "Sur le vol Tunis–Paris de l’exemple C#, GetDelay calcule 30 minutes de retard à l’arrivée.", "GetDelay calculates a 30-minute arrival delay for the sample Tunis–Paris flight in the C# console."),
    ],
  },
  "wefarm-smart-agriculture-platform": {
    captures: [
      capture("wefarm-plots", ["Terrains", "Land listings"], "Aperçu de la liste des terrains avec les photos de WeFarm et trois parcelles fictives.", "Land listings using WeFarm’s photos and three sample plots."),
      capture("wefarm-equipment", ["Équipement", "Equipment"], "Exemple de fiche d’équipement avec une photo de WeFarm, un stock et un prix fictifs.", "Sample equipment listing with a WeFarm photo and illustrative stock and pricing."),
      capture("wefarm-events", ["Événements", "Events"], "Aperçu de la réservation d’un atelier fictif à partir de la vue des événements de WeFarm.", "Sample workshop booking based on WeFarm’s events view."),
    ],
  },
  "QuantumEscape-Game-2D-SDL": {
    captures: [
      capture("quantum-cover", ["Menu", "Menu"], "Décor du menu et vaisseau issus des fichiers du jeu.", "Menu artwork and spacecraft from the game assets."),
      capture("quantum-level", ["Niveau 1", "Level 1"], "Vue du premier niveau à partir du décor utilisé par SDL.", "First level using the background loaded by SDL."),
      capture("quantum-passed", ["Réussite", "Victory"], "Écran de réussite chargé par SDL à partir du fichier passed.png du jeu.", "Success screen loaded by SDL from the game’s passed.png asset."),
    ],
  },
  "SmartFarm-Desktop-Application": {
    captures: [
      capture("smartfarm-events", ["Calendrier", "Calendar"], "Calendrier Qt de SmartFarm avec quatre événements fictifs liés aux fournisseurs.", "SmartFarm’s Qt calendar with four sample supplier events."),
      capture("smartfarm-entry", ["Ajout", "New supplier"], "Formulaire Qt de création d’un fournisseur avec des coordonnées fictives.", "Qt form for adding a supplier with sample contact details."),
      capture("smartfarm-suppliers", ["Fournisseurs", "Suppliers"], "Liste Qt de quatre fournisseurs fictifs avec recherche par nom et tri par produit.", "Qt list of four sample suppliers with name search and product sorting."),
    ],
  },
  "CryptoCurrency-Project": {
    captures: [
      capture("crypto-btc", ["Bitcoin", "Bitcoin"], "Cours moyen journalier du bitcoin calculé à partir de 4 885 relevés du jeu de données.", "Daily average Bitcoin price calculated from 4,885 records in the dataset."),
      capture("crypto-market", ["Marché", "Market"], "Variations sur 24 heures et 7 jours pour les huit actifs du dernier relevé.", "One-day and seven-day price changes for the eight assets in the final snapshot."),
      capture("crypto-comparison", ["Comparaison", "Comparison"], "Comparaison des cours moyens de BTC, ETH et SOL sur 194 jours communs, en base 100 au premier jour.", "Average BTC, ETH and SOL prices across 194 shared dates, indexed to 100 on the first day."),
    ],
  },
  "CampusIdeas-SPA": {
    captures: [
      capture("campus-suggestion", ["Détail", "Details"], "Fiche Angular d’une suggestion fictive de potager partagé sur le campus.", "Angular detail view for a sample campus garden proposal."),
      capture("campus-list", ["Suggestions", "Suggestions"], "Liste Angular de trois suggestions fictives avec leur statut et leurs votes.", "Angular list of three sample suggestions showing their status and votes."),
      capture("campus-entry", ["Formulaire", "Form"], "Saisie d’une idée de potager dans le formulaire Angular avec validation des champs obligatoires.", "A campus garden proposal in the Angular form with required fields validated."),
    ],
  },
};
