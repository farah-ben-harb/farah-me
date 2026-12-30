type Caption = readonly [string, string];
type Capture = { src: string; caption: Caption };
export type ProjectMedia = {
  captures: readonly Capture[];
  video?: string;
  linkedIn?: { url: string; duration: string };
};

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
  "footballmatch-ai-platform-mlops": {
    linkedIn: linkedInVideos.football,
    captures: [
      capture("football", "Swagger présente les routes d’analyse vidéo et de suivi des traitements.", "Swagger lists the video analysis and job tracking endpoints."),
      capture("football-upload", "Le formulaire permet de choisir la vidéo, le seuil de confiance et la fréquence d’analyse.", "The upload form lets users choose a video, confidence threshold and sampling rate."),
    ],
  },
  "crm-intelligence-mlops": {
    captures: [
      capture("crm", "Test local de /predict sur trois profils fictifs. L’API renvoie DevOps, Backend et MLOps.", "Local /predict test with three synthetic profiles. The API returns DevOps, Backend and MLOps."),
    ],
  },
  devorecruiter: {
    captures: [
      capture("assistant", "Aperçu local de l’assistant technique avec une question sur la sécurité Docker.", "Local preview of the technical assistant with a sample Docker security question."),
      capture("devorecruiter", "Écran de connexion de l’application Angular.", "The Angular application’s sign-in screen."),
    ],
  },
  "devorecruiter-gitops": {
    captures: [
      capture("devo-gitops", "Le manifeste Argo CD associe le chart Helm du frontend aux valeurs de développement.", "The Argo CD manifest pairs the frontend Helm chart with development values."),
    ],
  },
  "devsecops-incident-platform": {
    linkedIn: linkedInVideos.incidents,
    video: "/project-media/incidents.mp4",
    captures: [
      capture("queue", "Démo locale sur trois incidents fictifs. La recherche et les filtres isolent les incidents par service, gravité ou statut.", "Local demo with three sample incidents. Search and filters narrow the queue by service, severity or status."),
      capture("incidents", "Le tableau de bord affiche l’état de l’API et de la base de données.", "The dashboard shows API and database health."),
    ],
  },
  "gitops-delivery-platform": {
    linkedIn: linkedInVideos.incidents,
    captures: [
      capture("gitops", "L’application Argo CD cible l’environnement kind et active la synchronisation automatique.", "The Argo CD application targets the kind environment and enables automatic sync."),
      capture("kustomize", "La base Kustomize réunit l’API, PostgreSQL, le ServiceMonitor et le tableau de bord Grafana.", "The Kustomize base groups the API, PostgreSQL, ServiceMonitor and Grafana dashboard."),
    ],
  },
  "openstack-heat-infrastructure": {
    linkedIn: linkedInVideos.openStack,
    captures: [
      capture("heat", "Inventaire extrait du modèle Heat. Il décrit notamment deux réseaux, quatre instances Nova et deux volumes Cinder.", "Inventory from the Heat template, including two networks, four Nova instances and two Cinder volumes."),
    ],
  },
  "k8s-cluster-automation": {
    linkedIn: linkedInVideos.openStack,
    captures: [
      capture("k8s", "Extrait du playbook Ansible qui prépare containerd, initialise le cluster et installe Calico.", "Ansible playbook excerpt covering containerd setup, cluster initialisation and Calico installation."),
    ],
  },
  "kubernetes-anomaly-detection-openstack": {
    linkedIn: linkedInVideos.alif,
    captures: [
      capture("anomaly", "Sur des métriques simulées, /detect signale le pod api-demo avec un score négatif et anomaly_flag à 1.", "With simulated metrics, /detect flags the api-demo pod with a negative score and anomaly_flag set to 1."),
    ],
  },
  "flask-azure-devops-pipeline": {
    linkedIn: linkedInVideos.azure,
    captures: [
      capture("flask", "Test local de Flask. Prometheus comptabilise les deux requêtes réussies sur / et /health.", "Local Flask test. Prometheus counts the successful requests to / and /health."),
    ],
  },
  "alif-app": {
    linkedIn: linkedInVideos.alif,
    captures: [
      capture("alif-home", "Accueil de la plateforme Alif pour les associations de protection animale.", "Alif’s homepage for animal welfare organisations."),
      capture("alif-donations", "Visuel du module de dons issu du dépôt Alif.", "Donation module artwork from the Alif repository."),
    ],
  },
  "Alif.tn-App-k8s": {
    linkedIn: linkedInVideos.alif,
    captures: [
      capture("alif-k8s", "Le service Kubernetes de l’interface Alif utilise un LoadBalancer sur le port 80.", "The Alif frontend Kubernetes service uses a LoadBalancer on port 80."),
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
