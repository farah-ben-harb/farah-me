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
      capture("gitops-services", ["Applications", "Applications"], "Vue des cinq applications Argo CD reconstituée à partir des manifestes Helm de développement.", "Five Argo CD applications visualized from the development Helm manifests."),
      capture("gitops-bootstrap", ["Initialisation", "Bootstrap"], "Schéma d’initialisation d’après les manifestes. Kustomize regroupe le projet Argo CD et cinq applications.", "Bootstrap diagram based on the manifests. Kustomize groups the Argo CD project and five applications."),
      capture("gitops-frontend", ["Frontend", "Frontend"], "Synthèse des valeurs Helm du frontend en développement, dont les sondes de santé et les limites de ressources.", "Summary of the frontend Helm settings for development, including health probes and resource limits."),
    ],
  },
  "Application-Airport-Management": {
    captures: [
      capture("airport-departures", ["Départs", "Departures"], "Visualisation des résultats de FlightService sur quatre vols fictifs. Trois départs ont lieu du 1ᵉʳ au 7 juin.", "FlightService results visualized for four sample flights. Three depart between 1 and 7 June."),
      capture("airport-plane", ["Planning", "Schedule"], "Planning de démonstration pour trois vols fictifs affectés au même Boeing dans FlightService.", "Sample schedule for three flights assigned to the same Boeing in FlightService."),
      capture("airport-delay", ["Retard", "Delay"], "Visualisation du calcul C# de GetDelay. Le vol Tunis–Paris de l’exemple arrive avec 30 minutes de retard.", "Visualization of the C# GetDelay calculation. The sample Tunis–Paris flight arrives 30 minutes late."),
    ],
  },
  "wefarm-smart-agriculture-platform": {
    captures: [
      capture("wefarm-plots", ["Terrains", "Land listings"], "Aperçu de la liste des terrains avec les photos de WeFarm et trois parcelles fictives.", "Land listings using WeFarm’s photos and three sample plots."),
      capture("wefarm-equipment", ["Équipement", "Equipment"], "Fiche de démonstration avec une photo de WeFarm. Le stock et le prix sont fictifs.", "Demo listing with a WeFarm photo and sample stock and pricing."),
      capture("wefarm-events", ["Événements", "Events"], "Vue de démonstration de la réservation d’un atelier fictif à partir des photos de WeFarm.", "Sample workshop booking based on WeFarm’s event view and photos."),
    ],
  },
  "QuantumEscape-Game-2D-SDL": {
    captures: [
      capture("quantum-cover", ["Menu", "Menu"], "Menu reconstitué avec les boutons, le vaisseau et le décor du jeu.", "Menu reconstructed from the game’s buttons, spacecraft and background."),
      capture("quantum-level", ["Niveau 1", "Level 1"], "Vue du premier niveau à partir du décor utilisé par SDL.", "First level using the background loaded by SDL."),
      capture("quantum-passed", ["Réussite", "Victory"], "Écran de réussite chargé par SDL à partir du fichier passed.png du jeu.", "Success screen loaded by SDL from the game’s passed.png asset."),
    ],
  },
  "SmartFarm-Desktop-Application": {
    captures: [
      capture("smartfarm-events", ["Calendrier", "Calendar"], "Calendrier Qt restylé pour la démonstration avec quatre événements fictifs liés aux fournisseurs.", "Restyled Qt calendar with four sample supplier events."),
      capture("smartfarm-entry", ["Ajout", "New supplier"], "Formulaire Qt de démonstration pour ajouter un fournisseur avec des coordonnées fictives.", "Qt demo form for adding a supplier with sample contact details."),
      capture("smartfarm-suppliers", ["Fournisseurs", "Suppliers"], "Vue de démonstration de quatre fournisseurs fictifs avec recherche par nom et tri par produit.", "Demo view of four sample suppliers with name search and product sorting."),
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
      capture("campus-suggestion", ["Détail", "Details"], "Fiche Angular restylée pour la démonstration. La proposition fictive de potager a reçu dix votes.", "Restyled Angular demo showing a sample campus garden proposal with ten votes."),
      capture("campus-list", ["Suggestions", "Suggestions"], "Vue de démonstration de la liste Angular. Trois suggestions fictives affichent leur statut et leurs votes.", "Angular list demo showing the status and votes for three sample suggestions."),
      capture("campus-entry", ["Formulaire", "Form"], "Formulaire Angular restylé pour la démonstration, avec les champs obligatoires renseignés.", "Restyled Angular demo form with all required fields filled in."),
    ],
  },
};
