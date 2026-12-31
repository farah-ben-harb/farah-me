import { otherProjects, projects } from "./portfolio-data";
import { projectMedia } from "./project-media";
import type { Locale } from "./portfolio-copy";

type Text = readonly [string, string];
type Detail = {
  description: Text;
  goals: readonly [Text, Text, Text];
  flow: readonly Text[];
  paths?: readonly { label: Text; steps: readonly Text[] }[];
  technologies?: string[];
};

const details: Record<string, Detail> = {
  "footballmatch-ai-platform-mlops": {
    description: ["Ma plateforme transforme une vidéo de match en séquences annotées et en données de suivi pour les analystes. Le traitement fonctionne sur CPU.", "I built a platform that turns match footage into annotated video and structured data for analysts. It runs on a CPU."],
    goals: [
      ["Détecter les joueurs et le ballon avec YOLO11, puis suivre leurs trajectoires avec ByteTrack.", "Detect players and the ball with YOLO11, then track their movements with ByteTrack."],
      ["Utiliser K-Means pour regrouper les joueurs par couleur de maillot.", "Group players by jersey colour using K-Means."],
      ["Comparer les analyses grâce aux métriques et aux vidéos enregistrées dans MLflow.", "Compare runs using the metrics and video clips stored in MLflow."],
    ],
    flow: [["Vidéo", "Video"], ["FastAPI · OpenCV", "FastAPI · OpenCV"], ["YOLO11 · ByteTrack", "YOLO11 · ByteTrack"], ["Vidéo annotée", "Annotated video"]],
    paths: [
      { label: ["Expériences", "Experiments"], steps: [["Résultats", "Results"], ["MLflow", "MLflow"], ["Métriques et vidéo", "Metrics and video"]] },
      { label: ["Livraison", "Delivery"], steps: [["GitHub Actions", "GitHub Actions"], ["Trivy", "Trivy"], ["GHCR", "GHCR"], ["Azure Container Apps", "Azure Container Apps"]] },
      { label: ["Supervision", "Monitoring"], steps: [["FastAPI", "FastAPI"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
    ],
    technologies: ["Python", "FastAPI", "OpenCV", "YOLO11", "ByteTrack", "K-Means", "MLflow", "GitHub Actions", "Docker", "Trivy", "GHCR", "K3s", "Helm", "Argo CD", "Azure Container Apps", "Prometheus", "Grafana"],
  },
  "crm-intelligence-mlops": {
    description: ["Mini CRM suggère une spécialité à partir des compétences d’un profil fictif. J’ai construit le pipeline qui permet de suivre chaque version du modèle, de l’entraînement au test sur AWS.", "Mini CRM suggests a specialisation based on a sample profile’s skills. I built a pipeline to track each model version from training to testing on AWS."],
    goals: [
      ["Distinguer les profils Backend, DevOps et MLOps à partir de leurs compétences.", "Classify profiles as Backend, DevOps or MLOps based on their skills."],
      ["Automatiser l’entraînement avec Kubeflow et enregistrer les modèles candidats dans MLflow.", "Automate training with Kubeflow and register candidate models in MLflow."],
      ["Tester une nouvelle version sur EC2 avant de la proposer pour la production.", "Test a new version on EC2 before proposing it for production."],
    ],
    flow: [["Compétences", "Skills"], ["TF-IDF", "TF-IDF"], ["Régression logistique", "Logistic regression"], ["FastAPI", "FastAPI"]],
    paths: [
      { label: ["Entraînement", "Training"], steps: [["Profils fictifs", "Synthetic profiles"], ["Kubeflow Pipelines", "Kubeflow Pipelines"], ["MLflow Model Registry", "MLflow Model Registry"]] },
      { label: ["Validation du modèle", "Model validation"], steps: [["AWS S3", "AWS S3"], ["AWS EC2", "AWS EC2"], ["FastAPI", "FastAPI"]] },
    ],
    technologies: ["Python", "FastAPI", "scikit-learn", "TF-IDF", "Kubeflow Pipelines", "MLflow Model Registry", "K3s", "AWS S3", "AWS ECR", "AWS EC2", "AWS SSM", "Terraform", "Ansible", "Docker", "GitHub Actions"],
  },
  devorecruiter: {
    description: ["J’ai développé un assistant qui répond aux questions des recruteurs à partir de leurs documents. Il cite les passages qui permettent de vérifier chaque réponse.", "I built an assistant that lets recruiters ask questions about their documents in natural language. Each answer points to the passages used so recruiters can verify the information."],
    goals: [
      ["Retrouver les passages pertinents dans ChromaDB et générer une réponse avec Groq.", "Retrieve relevant passages from ChromaDB and generate an answer with Groq."],
      ["Automatiser le traitement des fiches de poste avec n8n.", "Automate job description processing with n8n."],
      ["Tester chaque service et analyser ses dépendances avant de publier son image Docker.", "Test each service and scan its dependencies before publishing its Docker image."],
    ],
    flow: [["Angular", "Angular"], ["NestJS · BFF", "NestJS · BFF"], ["FastAPI · RAG", "FastAPI · RAG"], ["ChromaDB · Groq", "ChromaDB · Groq"]],
    paths: [
      { label: ["Livraison", "Delivery"], steps: [["GitHub Actions", "GitHub Actions"], ["Docker", "Docker"], ["Argo CD", "Argo CD"], ["K3s", "K3s"]] },
      { label: ["Supervision", "Monitoring"], steps: [["Kubernetes", "Kubernetes"], ["Dynatrace", "Dynatrace"], ["Alertes", "Alerts"]] },
    ],
    technologies: ["Angular", "TypeScript", "NestJS", "FastAPI", "RAG", "ChromaDB", "Groq", "HuggingFace", "LangChain", "PostgreSQL", "n8n", "Terraform", "Azure", "Docker", "GitHub Actions", "Trivy"],
  },
  "devorecruiter-gitops": {
    description: ["J’ai séparé le code de DevoRecruiter de sa configuration Kubernetes. Les cinq services ont chacun leur chart Helm et leur application Argo CD, ce qui permet de suivre les versions déployées dans Git.", "I separated DevoRecruiter’s source code from its Kubernetes configuration. Each of the five services has its own Helm chart and Argo CD application, so the team can track deployed versions in Git."],
    goals: [
      ["Associer chaque service à une image Docker précise et à ses paramètres de développement.", "Pin each service to a specific Docker image and its development settings."],
      ["Répercuter les changements de Git sur le cluster K3s avec Argo CD.", "Apply changes from Git to the K3s cluster with Argo CD."],
      ["Diagnostiquer les pods depuis Claude Desktop via MCP et consulter les métriques Dynatrace.", "Inspect pods from Claude Desktop through MCP and review metrics in Dynatrace."],
    ],
    flow: [["Images applicatives", "Application images"], ["Valeurs Helm", "Helm values"], ["Argo CD", "Argo CD"], ["Kubernetes", "Kubernetes"]],
    paths: [
      { label: ["Diagnostic", "Diagnostics"], steps: [["Claude Desktop", "Claude Desktop"], ["MCP", "MCP"], ["K3s", "K3s"]] },
      { label: ["Supervision", "Monitoring"], steps: [["K3s", "K3s"], ["Dynatrace", "Dynatrace"], ["Métriques et journaux", "Metrics and logs"]] },
    ],
    technologies: ["Helm", "Argo CD", "Kubernetes", "K3s", "GitOps", "MCP", "Claude Desktop", "Terraform", "Dynatrace", "PostgreSQL", "n8n"],
  },
  "devsecops-incident-platform": {
    description: ["J’ai associé un tableau de bord de suivi des incidents à une API FastAPI et à un pipeline Jenkins. Les équipes peuvent prioriser les incidents pendant que le pipeline contrôle la sécurité des nouvelles versions.", "I paired an incident dashboard with a FastAPI service and a Jenkins pipeline. Teams can prioritise incidents while the pipeline checks new releases for security issues."],
    goals: [
      ["Filtrer les incidents par service, gravité et statut pour repérer les urgences.", "Filter incidents by service, severity and status to identify urgent cases."],
      ["Conserver les incidents dans PostgreSQL et exposer les métriques à Prometheus.", "Store incident records in PostgreSQL and expose metrics to Prometheus."],
      ["Détecter les secrets et les vulnérabilités avant la publication de l’image Docker.", "Detect exposed secrets and vulnerabilities before publishing the Docker image."],
    ],
    flow: [["Tableau de bord", "Dashboard"], ["FastAPI", "FastAPI"], ["SQLAlchemy", "SQLAlchemy"], ["PostgreSQL", "PostgreSQL"]],
    paths: [
      { label: ["Pipeline", "Pipeline"], steps: [["Jenkins", "Jenkins"], ["Gitleaks · pip-audit", "Gitleaks · pip-audit"], ["Trivy", "Trivy"], ["GHCR", "GHCR"]] },
      { label: ["Supervision", "Monitoring"], steps: [["FastAPI", "FastAPI"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
    ],
    technologies: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "pytest", "Docker Compose", "Jenkins", "Gitleaks", "pip-audit", "Trivy", "GHCR", "Prometheus"],
  },
  "gitops-delivery-platform": {
    description: ["J’ai conçu un déploiement GitOps pour l’API d’incidents. Une modification de la version de l’image dans Git suffit à déclencher la synchronisation du cluster par Argo CD.", "I designed a GitOps workflow for the incident API. Updating the image version in Git triggers cluster synchronisation through Argo CD."],
    goals: [
      ["Adapter les manifestes Kubernetes au cluster kind avec Kustomize.", "Adapt Kubernetes manifests to the kind cluster using Kustomize."],
      ["Déployer l’API avec un volume persistant pour PostgreSQL.", "Deploy the API with persistent storage for PostgreSQL."],
      ["Collecter les métriques de l’API dans Prometheus et les visualiser dans Grafana.", "Collect API metrics in Prometheus and display them in Grafana."],
    ],
    flow: [["Git", "Git"], ["Kustomize", "Kustomize"], ["Argo CD", "Argo CD"], ["Kubernetes", "Kubernetes"]],
    paths: [
      { label: ["Livraison", "Delivery"], steps: [["Jenkins", "Jenkins"], ["GHCR", "GHCR"], ["Git", "Git"], ["Argo CD", "Argo CD"]] },
      { label: ["Supervision", "Monitoring"], steps: [["API · PostgreSQL", "API · PostgreSQL"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
    ],
    technologies: ["Git", "Jenkins", "GHCR", "Kustomize", "Argo CD", "Kubernetes", "kind", "PostgreSQL", "PVC", "Prometheus", "Grafana"],
  },
  "openstack-heat-infrastructure": {
    description: ["J’ai décrit un laboratoire OpenStack dans un modèle Heat réutilisable. Il réunit le réseau, les machines virtuelles et le stockage dans une configuration versionnée.", "I defined an OpenStack lab in a reusable Heat template. The network, virtual machines and storage share a single versioned configuration."],
    goals: [
      ["Séparer le réseau frontal du réseau interne avec Neutron.", "Separate the frontend and internal networks with Neutron."],
      ["Définir quatre instances Nova et deux volumes Cinder de 10 Go.", "Define four Nova instances and two 10 GB Cinder volumes."],
      ["Restreindre les accès d’administration avec des groupes de sécurité.", "Restrict administrative access using security groups."],
    ],
    flow: [["YAML", "YAML"], ["Heat", "Heat"], ["Neutron", "Neutron"], ["Nova · Cinder", "Nova · Cinder"]],
    paths: [
      { label: ["Réseau frontal", "Frontend network"], steps: [["Neutron", "Neutron"], ["Nova", "Nova"], ["Cinder", "Cinder"]] },
      { label: ["Réseau interne", "Internal network"], steps: [["Neutron", "Neutron"], ["Nova", "Nova"], ["Cinder", "Cinder"]] },
    ],
  },
  "k8s-cluster-automation": {
    description: ["Avec l’équipe SkySync, j’ai automatisé la création d’un cluster Kubernetes à trois nœuds sur OpenStack. Les playbooks Ansible couvrent sa configuration et la supervision des ressources.", "With the SkySync team, I automated the setup of a three-node Kubernetes cluster on OpenStack. Ansible playbooks cover configuration and resource monitoring."],
    goals: [
      ["Créer les machines virtuelles et le réseau privé avec Heat.", "Provision virtual machines and a private network with Heat."],
      ["Configurer le plan de contrôle et deux nœuds de travail avec kubeadm et Calico.", "Configure the control plane and two workers with kubeadm and Calico."],
      ["Surveiller le CPU et la mémoire et envoyer des alertes par e-mail.", "Monitor CPU and memory usage and send email alerts."],
    ],
    flow: [["Heat", "Heat"], ["Ansible · containerd", "Ansible · containerd"], ["kubeadm", "kubeadm"], ["Kubernetes · Calico", "Kubernetes · Calico"]],
    paths: [
      { label: ["Supervision", "Monitoring"], steps: [["Kubernetes", "Kubernetes"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
      { label: ["Alertes", "Alerts"], steps: [["Prometheus", "Prometheus"], ["Alertmanager", "Alertmanager"], ["E-mail", "Email"]] },
    ],
    technologies: ["OpenStack", "Heat", "Ansible", "containerd", "kubeadm", "Kubernetes", "Calico", "Helm", "Prometheus", "Grafana", "Alertmanager"],
  },
  "kubernetes-anomaly-detection-openstack": {
    description: ["J’ai développé un service qui repère les pods Kubernetes au comportement inhabituel. Il combine les métriques de Prometheus pour attribuer un score d’anomalie à chaque pod.", "I built a service that flags unusual behaviour in Kubernetes pods. It combines Prometheus metrics to assign an anomaly score to each pod."],
    goals: [
      ["Collecter l’utilisation du CPU, de la mémoire et le nombre de redémarrages.", "Collect CPU usage, memory consumption and restart counts."],
      ["Normaliser les mesures et détecter les écarts avec Isolation Forest.", "Scale the measurements and detect outliers with Isolation Forest."],
      ["Exposer les scores par pod avec FastAPI pour faciliter le diagnostic.", "Expose per-pod scores through FastAPI to help investigate issues."],
    ],
    flow: [["Prometheus", "Prometheus"], ["StandardScaler", "StandardScaler"], ["Isolation Forest", "Isolation Forest"], ["FastAPI · scores", "FastAPI · scores"]],
    paths: [
      { label: ["Collecte", "Collection"], steps: [["Kubernetes", "Kubernetes"], ["Prometheus", "Prometheus"], ["CPU · RAM · redémarrages", "CPU · RAM · restarts"]] },
    ],
    technologies: ["Python", "FastAPI", "Prometheus", "scikit-learn", "Isolation Forest", "Docker", "Kubernetes", "OpenStack"],
  },
  "flask-azure-devops-pipeline": {
    description: ["J’ai construit une chaîne CI/CD pour livrer une application Flask sur une VM Azure. Elle automatise les tests et la construction de l’image, puis laisse à l’équipe le choix du moment de la mise en ligne.", "I built a CI/CD pipeline for a Flask application on an Azure VM. It automates testing and image builds while letting the team choose when to release."],
    goals: [
      ["Tester l’application avec pytest et construire l’image Docker dans GitHub Actions.", "Test the application with pytest and build the Docker image in GitHub Actions."],
      ["Décrire la VM Azure avec Terraform et contrôler le déclenchement du déploiement.", "Define the Azure VM with Terraform and control when deployment starts."],
      ["Suivre le trafic et la santé du serveur avec Prometheus, Grafana et Alertmanager.", "Track traffic and server health with Prometheus, Grafana and Alertmanager."],
    ],
    flow: [["GitHub", "GitHub"], ["GitHub Actions", "GitHub Actions"], ["pytest", "pytest"], ["Docker", "Docker"]],
    paths: [
      { label: ["Livraison", "Delivery"], steps: [["GitHub Actions", "GitHub Actions"], ["Docker Hub", "Docker Hub"], ["Azure", "Azure"]] },
      { label: ["Supervision", "Monitoring"], steps: [["Flask", "Flask"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
      { label: ["Alertes", "Alerts"], steps: [["Prometheus", "Prometheus"], ["Alertmanager", "Alertmanager"], ["E-mail", "Email"]] },
    ],
    technologies: ["Python", "Flask", "pytest", "Docker", "Docker Compose", "GitHub Actions", "Terraform", "Azure", "Linux", "Prometheus", "Grafana", "Alertmanager"],
  },
  "alif-app": {
    description: ["Avec l’équipe SkySync, j’ai développé Alif pour faciliter la coordination entre refuges, donateurs et vétérinaires. Les associations y gèrent les ressources et les soins de leurs animaux.", "With the SkySync team, I built Alif to help shelters, donors and vets coordinate animal care and manage resources."],
    goals: [
      ["Suivre les dons financiers et matériels à chaque étape.", "Track monetary and material donations from pledge to receipt."],
      ["Anticiper les besoins alimentaires à partir des stocks disponibles.", "Forecast food requirements using available inventory."],
      ["Planifier les visites vétérinaires et rapprocher les signalements d’animaux perdus.", "Schedule veterinary appointments and match lost animal reports."],
    ],
    flow: [["Angular", "Angular"], ["API Gateway · Eureka", "API Gateway · Eureka"], ["Spring Boot", "Spring Boot"], ["MySQL", "MySQL"]],
    paths: [
      { label: ["Recommandations", "Recommendations"], steps: [["Stocks", "Inventory"], ["Python", "Python"], ["Produits suggérés", "Suggested products"]] },
    ],
    technologies: ["Angular", "Java", "Spring Boot", "Spring Cloud", "Eureka", "API Gateway", "MySQL", "Python", "Docker"],
  },
  "Alif.tn-App-k8s": {
    description: ["J’ai préparé les manifestes Kubernetes pour héberger Alif sur un cloud privé. Ils décrivent les services de l’application et le chemin des requêtes jusqu’à la base MySQL.", "I prepared Kubernetes manifests for hosting Alif on a private cloud. They define the application services and how requests reach the MySQL database."],
    goals: [
      ["Regrouper les composants d’Alif dans un espace de noms dédié.", "Group Alif components in a dedicated namespace."],
      ["Attribuer une adresse à l’interface web avec MetalLB.", "Assign an address to the web frontend with MetalLB."],
      ["Relier la passerelle aux services métier et à leur base MySQL.", "Connect the gateway to application services and their MySQL database."],
    ],
    flow: [["MetalLB", "MetalLB"], ["Service HTTP", "HTTP service"], ["Angular", "Angular"], ["API Gateway", "API Gateway"]],
    paths: [
      { label: ["Services", "Services"], steps: [["API Gateway", "API Gateway"], ["Spring Boot", "Spring Boot"], ["MySQL", "MySQL"]] },
    ],
    technologies: ["Kubernetes", "MetalLB", "YAML", "Docker", "Angular", "API Gateway", "MySQL"],
  },
  "Application-Airport-Management": {
    description: ["J’ai conçu un service C# qui aide à préparer le planning des départs. Il permet de retrouver les vols vers une destination et de calculer la charge de la semaine à partir du même programme de vols.", "I built a C# service to help plan departures. It uses a single flight schedule to find flights to a destination and calculate the weekly workload."],
    goals: [
      ["Filtrer les vols par destination avec LINQ pour retrouver leurs horaires.", "Filter flights by destination with LINQ to retrieve departure times."],
      ["Compter les départs sur une semaine à partir d’une date choisie.", "Count departures over a week starting from a chosen date."],
      ["Consulter les destinations et les dates de vol d’un avion donné.", "List destinations and flight dates for a selected aircraft."],
    ],
    flow: [["Console .NET", ".NET console"], ["FlightService", "FlightService"], ["Modèles C#", "C# models"], ["Entity Framework", "Entity Framework"]],
  },
  "wefarm-smart-agriculture-platform": {
    description: ["WeFarm réunit les annonces de terrains, les équipements et les activités agricoles dans une application JavaFX. Un agriculteur peut comparer les parcelles et contacter leur propriétaire depuis la même interface.", "WeFarm brings land listings, equipment and farm activities together in a JavaFX application. Farmers can compare plots and contact their owners from the same interface."],
    goals: [
      ["Comparer les terrains par localisation, superficie, prix et type de sol.", "Compare plots by location, area, price and soil type."],
      ["Faciliter les échanges entre agriculteurs et propriétaires autour d’une parcelle.", "Help farmers and owners discuss a specific plot."],
      ["Organiser les équipements et les stocks de produits de l’exploitation.", "Organise farm equipment and product inventory."],
    ],
    flow: [["Interface JavaFX", "JavaFX interface"], ["Contrôleurs", "Controllers"], ["Services Java", "Java services"], ["MySQL", "MySQL"]],
  },
  "QuantumEscape-Game-2D-SDL": {
    description: ["J’ai développé un jeu d’action en C où le joueur traverse des paysages extraterrestres et résout des énigmes pour s’échapper. SDL gère le défilement des décors, les animations et les interactions.", "I built a C action game in which players cross alien landscapes and solve puzzles to escape. SDL handles scrolling backgrounds, animation and interaction."],
    goals: [
      ["Faire défiler les décors au rythme des déplacements du personnage.", "Scroll the scenery as the player moves through each level."],
      ["Coordonner les mouvements des ennemis, les obstacles et les énigmes.", "Coordinate enemy movement, obstacles and puzzles."],
      ["Sauvegarder la partie pour reprendre la progression après une interruption.", "Save progress so a player can resume an interrupted game."],
    ],
    flow: [["Événements SDL", "SDL events"], ["État du jeu", "Game state"], ["Logique des niveaux", "Level logic"], ["Rendu · audio", "Rendering · audio"]],
  },
  "SmartFarm-Desktop-Application": {
    description: ["J’ai conçu une interface Qt pour relier les fiches fournisseurs aux événements d’une exploitation agricole. Le calendrier permet de repérer les livraisons à venir et de retrouver le fournisseur concerné.", "I designed a Qt interface that connects supplier records to farm events. The calendar shows upcoming deliveries and identifies the supplier for each one."],
    goals: [
      ["Rechercher les fournisseurs par nom et trier les fiches par produit.", "Search suppliers by name and sort records by product."],
      ["Associer chaque événement à une date et à un fournisseur.", "Attach a date and a supplier to each event."],
      ["Imprimer le calendrier pour partager le planning avec l’équipe.", "Print the event list to share the schedule with the team."],
    ],
    flow: [["Interface Qt", "Qt interface"], ["Modules C++", "C++ modules"], ["Gestion des stocks", "Inventory"], ["Suivi des fournisseurs", "Suppliers"]],
  },
  "CryptoCurrency-Project": {
    description: ["J’ai analysé près de 98 000 relevés de marché dans Jupyter pour étudier les variations de prix à court terme. Le notebook compare plusieurs modèles sur deux tâches distinctes, prévoir un prix et estimer le sens de son évolution.", "I analysed nearly 98,000 market records in Jupyter to study short-term price movements. The notebook compares models for two tasks, predicting a price and estimating the direction of change."],
    goals: [
      ["Préparer les séries de prix et étudier les corrélations entre volume et variations.", "Prepare price series and explore correlations between trading volume and price changes."],
      ["Regrouper les actifs selon leurs variations sur 24 heures et 7 jours.", "Group assets by their one-day and seven-day price movements."],
      ["Comparer les modèles de classification et de régression sur les données historiques.", "Compare classification and regression models on historical data."],
    ],
    flow: [["Données de marché", "Market data"], ["Préparation", "Preparation"], ["Modèles ML", "ML models"], ["Analyse notebook", "Notebook analysis"]],
  },
  "CampusIdeas-SPA": {
    description: ["J’ai créé une application Angular qui donne aux étudiants un espace pour proposer des idées et suivre leur adoption. Chaque fiche rassemble la proposition, son statut et les réactions de la communauté.", "I built an Angular application where students can propose ideas and track their progress. Each entry brings together the proposal, its status and community feedback."],
    goals: [
      ["Guider la saisie avec un formulaire qui vérifie le titre, la description et la catégorie.", "Guide contributors with a form that validates the title, description and category."],
      ["Retrouver une idée par son titre et consulter son statut.", "Find an idea by title and check its status."],
      ["Permettre aux étudiants de soutenir une proposition et de la garder en favoris.", "Let students support a proposal and save it to their favourites."],
    ],
    flow: [["Formulaire Angular", "Angular form"], ["Validation", "Validation"], ["Services REST", "REST services"], ["JSON Server", "JSON Server"]],
  },
};

const identities = [
  ...projects.map((p) => ({ ...p, slug: p.repository.split("/").at(-1)! })),
  ...otherProjects.map((p) => ({ ...p, technologies: p.stack.split(" · "), slug: p.repository.split("/").at(-1)! })),
];

export const caseStudies = identities.map((project) => {
  const content = details[project.slug];
  if (!content) throw new Error(`Missing project case study: ${project.slug}`);
  const media = projectMedia[project.slug];
  if (!media) throw new Error(`Missing project media: ${project.slug}`);
  return {
    name: project.name,
    slug: project.slug,
    repository: project.repository,
    ...content,
    media,
    technologies: content.technologies ?? project.technologies,
  };
});
export type CaseStudy = (typeof caseStudies)[number];
export const findCaseStudy = (slug: string) => caseStudies.find((project) => project.slug === slug);
export const projectPath = (locale: Locale, slug: string) => `${locale === "en" ? "/en" : ""}/projects/${slug}`;
