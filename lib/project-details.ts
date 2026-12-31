import { otherProjects, projects } from "./portfolio-data";
import { projectMedia } from "./project-media";
import type { Locale } from "./portfolio-copy";

type Text = readonly [string, string];
type Detail = {
  description: Text;
  architecture: Text;
  flow: readonly Text[];
  paths?: readonly { label: Text; steps: readonly Text[] }[];
  diagram?: string;
  technologies?: string[];
};

const details: Record<string, Detail> = {
  "footballmatch-ai-platform-mlops": {
    description: ["À partir d’une vidéo de match, ma plateforme suit les joueurs et le ballon, puis renvoie une vidéo annotée et un bilan des détections. Le traitement fonctionne sur CPU.", "My platform tracks players and the ball in match footage, then returns an annotated video and a detection summary. It runs on a CPU."],
    architecture: ["FastAPI lance une tâche en arrière-plan. OpenCV extrait les images, YOLO11 détecte les joueurs et le ballon, puis ByteTrack attribue un identifiant à chaque trajectoire. MLflow conserve les paramètres, les métriques et la vidéo annotée pour comparer les analyses.", "FastAPI starts a background job. OpenCV samples frames, YOLO11 detects players and the ball, and ByteTrack assigns an ID to each track. MLflow stores parameters, metrics and annotated footage so runs can be compared."],
    flow: [["Vidéo", "Video"], ["FastAPI · OpenCV", "FastAPI · OpenCV"], ["YOLO11 · ByteTrack", "YOLO11 · ByteTrack"], ["Vidéo annotée", "Annotated video"]],
    paths: [
      { label: ["Expériences", "Experiments"], steps: [["Résultats", "Results"], ["MLflow", "MLflow"], ["Métriques et vidéo", "Metrics and video"]] },
      { label: ["Livraison", "Delivery"], steps: [["GitHub Actions", "GitHub Actions"], ["Trivy", "Trivy"], ["GHCR", "GHCR"], ["Azure Container Apps", "Azure Container Apps"]] },
      { label: ["Supervision", "Monitoring"], steps: [["FastAPI", "FastAPI"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
    ],
    technologies: ["Python", "FastAPI", "OpenCV", "YOLO11", "ByteTrack", "K-Means", "MLflow", "GitHub Actions", "Docker", "Trivy", "GHCR", "K3s", "Helm", "Argo CD", "Azure Container Apps", "Prometheus", "Grafana"],
  },
  "crm-intelligence-mlops": {
    description: ["Mini CRM suggère un domaine technique à partir des compétences d’un profil. Par exemple, Python, Airflow et MLflow orientent la prédiction vers le MLOps.", "Mini CRM suggests a technical specialisation based on a profile’s skills. For example, Python, Airflow and MLflow lead to an MLOps prediction."],
    architecture: ["Le modèle transforme les compétences en vecteurs TF-IDF et classe chaque profil parmi trois domaines, Backend, DevOps et MLOps. Kubeflow Pipelines orchestre l’entraînement sur 30 profils fictifs. MLflow conserve les versions du modèle que FastAPI peut charger.", "The model converts skills into TF-IDF vectors and classifies each profile as Backend, DevOps or MLOps. Kubeflow Pipelines orchestrates training on 30 synthetic profiles. MLflow tracks the model versions that FastAPI can load."],
    flow: [["Compétences", "Skills"], ["TF-IDF", "TF-IDF"], ["Régression logistique", "Logistic regression"], ["FastAPI", "FastAPI"]],
    paths: [
      { label: ["Entraînement", "Training"], steps: [["Profils fictifs", "Synthetic profiles"], ["Kubeflow Pipelines", "Kubeflow Pipelines"], ["MLflow Model Registry", "MLflow Model Registry"]] },
      { label: ["Validation du modèle", "Model validation"], steps: [["AWS S3", "AWS S3"], ["AWS EC2", "AWS EC2"], ["FastAPI", "FastAPI"]] },
    ],
    technologies: ["Python", "FastAPI", "scikit-learn", "TF-IDF", "Kubeflow Pipelines", "MLflow Model Registry", "K3s", "AWS S3", "AWS ECR", "AWS EC2", "AWS SSM", "Terraform", "Ansible", "Docker", "GitHub Actions"],
  },
  devorecruiter: {
    diagram: "/architecture/devorecruiter.png",
    description: ["DevoRecruiter aide les recruteurs à consulter leurs documents. L’assistant retrouve les passages utiles et cite les sources de chaque réponse.", "DevoRecruiter helps recruiters navigate their documents. The assistant finds relevant passages and cites its sources in each answer."],
    architecture: ["Angular transmet la question à NestJS, qui appelle le service FastAPI. Celui-ci recherche les passages pertinents dans ChromaDB avant de générer une réponse avec Groq.", "Angular sends the question to NestJS, which calls FastAPI. The service retrieves relevant passages from ChromaDB before generating an answer with Groq."],
    flow: [["Angular", "Angular"], ["NestJS · BFF", "NestJS · BFF"], ["FastAPI · RAG", "FastAPI · RAG"], ["ChromaDB · Groq", "ChromaDB · Groq"]],
    paths: [
      { label: ["Livraison", "Delivery"], steps: [["GitHub Actions", "GitHub Actions"], ["Docker", "Docker"], ["Argo CD", "Argo CD"], ["K3s", "K3s"]] },
      { label: ["Supervision", "Monitoring"], steps: [["Kubernetes", "Kubernetes"], ["Dynatrace", "Dynatrace"], ["Alertes", "Alerts"]] },
    ],
    technologies: ["Angular", "TypeScript", "NestJS", "FastAPI", "RAG", "ChromaDB", "Groq", "HuggingFace", "LangChain", "PostgreSQL", "n8n", "Terraform", "Azure", "Docker", "GitHub Actions", "Trivy"],
  },
  "devorecruiter-gitops": {
    description: ["J’ai automatisé le déploiement des cinq services de DevoRecruiter sur K3s. Depuis Claude Desktop, je peux consulter l’état du cluster grâce à un serveur MCP.", "I automated deployment of DevoRecruiter’s five services on K3s. An MCP server lets me inspect the cluster from Claude Desktop."],
    architecture: ["Cinq charts Helm décrivent Angular, NestJS BFF, FastAPI, n8n et PostgreSQL. Les Applications et AppProjects Argo CD référencent les valeurs d’environnement ; le dépôt comporte aussi un service MCP d’infrastructure.", "Five Helm charts describe Angular, the NestJS BFF, FastAPI, n8n and PostgreSQL. Argo CD Applications and AppProjects reference environment values; the repository also contains an infrastructure MCP service."],
    flow: [["Images applicatives", "Application images"], ["Valeurs Helm", "Helm values"], ["Argo CD", "Argo CD"], ["Kubernetes", "Kubernetes"]],
    paths: [
      { label: ["Diagnostic", "Diagnostics"], steps: [["Claude Desktop", "Claude Desktop"], ["MCP", "MCP"], ["K3s", "K3s"]] },
      { label: ["Supervision", "Monitoring"], steps: [["K3s", "K3s"], ["Dynatrace", "Dynatrace"], ["Métriques et journaux", "Metrics and logs"]] },
    ],
    technologies: ["Helm", "Argo CD", "Kubernetes", "K3s", "GitOps", "MCP", "Claude Desktop", "Terraform", "Dynatrace", "PostgreSQL", "n8n"],
  },
  "devsecops-incident-platform": {
    description: ["Le tableau de bord aide à repérer les incidents urgents par service, gravité et statut. J’ai conçu une chaîne de livraison qui contrôle les dépendances et l’image Docker de l’API.", "The dashboard helps teams find urgent incidents by service, severity and status. I designed a delivery pipeline that checks the API’s dependencies and Docker image."],
    architecture: ["Le tableau de bord interroge FastAPI. SQLAlchemy gère la persistance dans PostgreSQL et Prometheus collecte les métriques de l’API.", "The dashboard calls FastAPI. SQLAlchemy handles persistence in PostgreSQL and Prometheus collects API metrics."],
    flow: [["Tableau de bord", "Dashboard"], ["FastAPI", "FastAPI"], ["SQLAlchemy", "SQLAlchemy"], ["PostgreSQL", "PostgreSQL"]],
    paths: [
      { label: ["Pipeline", "Pipeline"], steps: [["Jenkins", "Jenkins"], ["Gitleaks · pip-audit", "Gitleaks · pip-audit"], ["Trivy", "Trivy"], ["GHCR", "GHCR"]] },
      { label: ["Supervision", "Monitoring"], steps: [["FastAPI", "FastAPI"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
    ],
    technologies: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "pytest", "Docker Compose", "Jenkins", "Gitleaks", "pip-audit", "Trivy", "GHCR", "Prometheus"],
  },
  "gitops-delivery-platform": {
    description: ["Une nouvelle version de l’API d’incidents se déploie en changeant sa référence dans Git. Argo CD synchronise le cluster Kubernetes avec cette configuration.", "A new incident API release starts with an image reference change in Git. Argo CD synchronises the Kubernetes cluster with that configuration."],
    architecture: ["Jenkins met à jour la référence de l’image GHCR dans Git. Kustomize adapte les manifestes au cluster kind. Argo CD synchronise l’API, PostgreSQL et les ressources de supervision. Prometheus collecte les métriques que Grafana affiche.", "Jenkins updates the GHCR image reference in Git. Kustomize adapts the manifests for the kind cluster. Argo CD synchronises the API, PostgreSQL and monitoring resources. Prometheus collects the metrics displayed in Grafana."],
    flow: [["Git", "Git"], ["Kustomize", "Kustomize"], ["Argo CD", "Argo CD"], ["Kubernetes", "Kubernetes"]],
    paths: [
      { label: ["Livraison", "Delivery"], steps: [["Jenkins", "Jenkins"], ["GHCR", "GHCR"], ["Git", "Git"], ["Argo CD", "Argo CD"]] },
      { label: ["Supervision", "Monitoring"], steps: [["API · PostgreSQL", "API · PostgreSQL"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
    ],
    technologies: ["Git", "Jenkins", "GHCR", "Kustomize", "Argo CD", "Kubernetes", "kind", "PostgreSQL", "PVC", "Prometheus", "Grafana"],
  },
  "openstack-heat-infrastructure": {
    description: ["J’ai décrit un laboratoire OpenStack dans un modèle Heat réutilisable. Il sépare le réseau frontal du réseau interne et prévoit quatre machines virtuelles et deux volumes.", "I defined a reusable OpenStack lab in a Heat template. It separates frontend and internal networks and provisions four virtual machines and two volumes."],
    architecture: ["Heat orchestre réseaux et sous-réseaux Neutron, routeur, instances Nova, volumes Cinder, floating IPs et groupes de sécurité. Les paramètres d’environnement adaptent le template au cloud cible.", "Heat orchestrates Neutron networks/subnets, a router, Nova instances, Cinder volumes, floating IPs and security groups. Environment parameters adapt the template to the target cloud."],
    flow: [["YAML", "YAML"], ["Heat", "Heat"], ["Neutron", "Neutron"], ["Nova · Cinder", "Nova · Cinder"]],
    paths: [
      { label: ["Réseau frontal", "Frontend network"], steps: [["Neutron", "Neutron"], ["Nova", "Nova"], ["Cinder", "Cinder"]] },
      { label: ["Réseau interne", "Internal network"], steps: [["Neutron", "Neutron"], ["Nova", "Nova"], ["Cinder", "Cinder"]] },
    ],
  },
  "k8s-cluster-automation": {
    description: ["Avec l’équipe SkySync, j’ai automatisé la création d’un cluster Kubernetes sur OpenStack. Ansible configure les trois nœuds et installe la supervision.", "With the SkySync team, I automated Kubernetes cluster setup on OpenStack. Ansible configures all three nodes and installs monitoring."],
    architecture: ["Heat prépare une machine pour le plan de contrôle et deux pour les applications. Ansible configure containerd et utilise kubeadm pour réunir les trois nœuds. Calico relie les pods. Prometheus surveille le CPU et la mémoire, Grafana affiche les métriques et Alertmanager relaie les alertes par e-mail.", "Heat provisions one control plane and two workers. Ansible configures containerd and uses kubeadm to join the three nodes. Calico connects the pods. Prometheus monitors CPU and memory, Grafana displays metrics and Alertmanager routes email alerts."],
    flow: [["Heat", "Heat"], ["Ansible · containerd", "Ansible · containerd"], ["kubeadm", "kubeadm"], ["Kubernetes · Calico", "Kubernetes · Calico"]],
    paths: [
      { label: ["Supervision", "Monitoring"], steps: [["Kubernetes", "Kubernetes"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
      { label: ["Alertes", "Alerts"], steps: [["Prometheus", "Prometheus"], ["Alertmanager", "Alertmanager"], ["E-mail", "Email"]] },
    ],
    technologies: ["OpenStack", "Heat", "Ansible", "containerd", "kubeadm", "Kubernetes", "Calico", "Helm", "Prometheus", "Grafana", "Alertmanager"],
  },
  "kubernetes-anomaly-detection-openstack": {
    description: ["Quels pods montrent un comportement inhabituel ? Mon API croise les mesures de CPU, de mémoire et de redémarrages pour signaler les anomalies sur Kubernetes.", "Which pods are behaving unusually? My API combines CPU, memory and restart metrics to flag anomalies on Kubernetes."],
    architecture: ["FastAPI interroge Prometheus, normalise l’historique avec StandardScaler et entraîne Isolation Forest. Les endpoints /detect et /metrics exposent les résultats et la télémétrie du service.", "FastAPI queries Prometheus, normalises historical metrics with StandardScaler and trains Isolation Forest. The /detect and /metrics endpoints expose results and service telemetry."],
    flow: [["Prometheus", "Prometheus"], ["StandardScaler", "StandardScaler"], ["Isolation Forest", "Isolation Forest"], ["FastAPI · scores", "FastAPI · scores"]],
    paths: [
      { label: ["Collecte", "Collection"], steps: [["Kubernetes", "Kubernetes"], ["Prometheus", "Prometheus"], ["CPU · RAM · redémarrages", "CPU · RAM · restarts"]] },
    ],
    technologies: ["Python", "FastAPI", "Prometheus", "scikit-learn", "Isolation Forest", "Docker", "Kubernetes", "OpenStack"],
  },
  "flask-azure-devops-pipeline": {
    description: ["J’ai construit une chaîne CI/CD pour une application Flask, des tests automatiques à la livraison sur une VM Azure. Un tableau de bord Grafana permet de suivre le trafic et la santé du serveur.", "I built a CI/CD pipeline for a Flask app, from automated testing to delivery on an Azure VM. A Grafana dashboard tracks traffic and server health."],
    architecture: ["GitHub Actions lance pytest et construit l’image Docker. Terraform décrit la VM Linux sur Azure. Prometheus collecte les métriques de l’application, de la machine et des conteneurs. Grafana affiche la latence et le trafic, et Alertmanager relaie les alertes.", "GitHub Actions runs pytest and builds the Docker image. Terraform defines the Azure Linux VM. Prometheus collects metrics from the app, host and containers. Grafana shows latency and traffic, and Alertmanager routes alerts."],
    flow: [["GitHub", "GitHub"], ["GitHub Actions", "GitHub Actions"], ["pytest", "pytest"], ["Docker", "Docker"]],
    paths: [
      { label: ["Livraison", "Delivery"], steps: [["GitHub Actions", "GitHub Actions"], ["Docker Hub", "Docker Hub"], ["Azure", "Azure"]] },
      { label: ["Supervision", "Monitoring"], steps: [["Flask", "Flask"], ["Prometheus", "Prometheus"], ["Grafana", "Grafana"]] },
      { label: ["Alertes", "Alerts"], steps: [["Prometheus", "Prometheus"], ["Alertmanager", "Alertmanager"], ["E-mail", "Email"]] },
    ],
    technologies: ["Python", "Flask", "pytest", "Docker", "Docker Compose", "GitHub Actions", "Terraform", "Azure", "Linux", "Prometheus", "Grafana", "Alertmanager"],
  },
  "alif-app": {
    description: ["Avec l’équipe SkySync, j’ai développé Alif pour relier refuges, donateurs et vétérinaires. Les associations peuvent suivre les dons, anticiper leurs besoins en nourriture et organiser les rendez-vous.", "With the SkySync team, I built Alif to connect shelters, donors and vets. Organisations can track donations, forecast food needs and schedule appointments."],
    architecture: ["L’interface Angular passe par une passerelle Spring Cloud qui vérifie les jetons d’accès. Eureka localise les microservices Spring Boot. MySQL conserve les données des associations et un service Python recommande des produits selon les stocks.", "The Angular frontend calls a Spring Cloud gateway that checks access tokens. Eureka locates the Spring Boot services. MySQL stores organisation data, and a Python service recommends products based on stock levels."],
    flow: [["Angular", "Angular"], ["API Gateway · Eureka", "API Gateway · Eureka"], ["Spring Boot", "Spring Boot"], ["MySQL", "MySQL"]],
    paths: [
      { label: ["Recommandations", "Recommendations"], steps: [["Stocks", "Inventory"], ["Python", "Python"], ["Produits suggérés", "Suggested products"]] },
    ],
    technologies: ["Angular", "Java", "Spring Boot", "Spring Cloud", "Eureka", "API Gateway", "MySQL", "Python", "Docker"],
  },
  "Alif.tn-App-k8s": {
    description: ["J’ai préparé les manifestes Kubernetes pour héberger Alif sur un cloud privé. MetalLB attribue une adresse à l’interface web et la passerelle dirige les requêtes vers les services métier.", "I prepared Kubernetes manifests for hosting Alif on a private cloud. MetalLB assigns an address to the web frontend and the gateway routes requests to the application services."],
    architecture: ["Deployments et Services décrivent les composants Alif et MySQL. MetalLB fournit un chemin d’exposition adapté à un cluster sans load balancer cloud managé.", "Deployments and Services describe Alif components and MySQL. MetalLB provides an exposure path for a cluster without a managed cloud load balancer."],
    flow: [["MetalLB", "MetalLB"], ["Service HTTP", "HTTP service"], ["Angular", "Angular"], ["API Gateway", "API Gateway"]],
    paths: [
      { label: ["Services", "Services"], steps: [["API Gateway", "API Gateway"], ["Spring Boot", "Spring Boot"], ["MySQL", "MySQL"]] },
    ],
    technologies: ["Kubernetes", "MetalLB", "YAML", "Docker", "Angular", "API Gateway", "MySQL"],
  },
  "Application-Airport-Management": {
    description: ["Cette application C# permet de retrouver les vols par destination et de calculer le nombre de départs sur une semaine.", "This C# application finds flights by destination and counts departures over a week."],
    architecture: ["Application C#/.NET organisée en couches pour séparer modèles métier, services et accès aux données.", "A layered C#/.NET application separating domain models, services and data access."],
    flow: [["Console .NET", ".NET console"], ["FlightService", "FlightService"], ["Modèles C#", "C# models"], ["Entity Framework", "Entity Framework"]],
  },
  "wefarm-smart-agriculture-platform": {
    description: ["WeFarm regroupe la gestion des parcelles, des équipements et des événements agricoles dans une application Java.", "WeFarm brings land, equipment and event management together in a Java application."],
    architecture: ["Les vues JavaFX décrites en FXML sont reliées à des contrôleurs Java. Les services métier organisent les données agricoles dans MySQL.", "JavaFX views defined in FXML connect to Java controllers. Domain services organise agricultural data in MySQL."],
    flow: [["Interface JavaFX", "JavaFX interface"], ["Contrôleurs", "Controllers"], ["Services Java", "Java services"], ["MySQL", "MySQL"]],
  },
  "QuantumEscape-Game-2D-SDL": {
    description: ["Dans ce jeu 2D en C et SDL, le joueur évite les ennemis, résout des énigmes et peut reprendre sa partie après une sauvegarde.", "In this 2D game built with C and SDL, players avoid enemies, solve puzzles and resume saved games."],
    architecture: ["Une boucle de jeu SDL gère événements, état et affichage. Les modules prennent en charge niveaux, ennemis, énigmes, son et sauvegarde/chargement.", "An SDL game loop handles events, state and rendering. Modules cover levels, enemies, puzzles, sound and save/load functionality."],
    flow: [["Événements SDL", "SDL events"], ["État du jeu", "Game state"], ["Logique des niveaux", "Level logic"], ["Rendu · audio", "Rendering · audio"]],
  },
  "SmartFarm-Desktop-Application": {
    description: ["Cette application de bureau en C++ et Qt gère les stocks, les ventes et les fournisseurs d’une exploitation agricole.", "This C++ and Qt desktop application manages a farm’s inventory, sales and suppliers."],
    architecture: ["C++ et Qt portent l’interface et les modules de gestion : stocks, ventes, fournisseurs, équipements et événements. Arduino complète les interactions matérielles prévues par le projet.", "C++ and Qt provide the interface and management modules for stock, sales, suppliers, equipment and events. Arduino supports the project's hardware interactions."],
    flow: [["Interface Qt", "Qt interface"], ["Modules C++", "C++ modules"], ["Gestion des stocks", "Inventory"], ["Suivi des fournisseurs", "Suppliers"]],
  },
  "CryptoCurrency-Project": {
    description: ["J’ai regroupé les cryptomonnaies selon leurs variations de prix et comparé plusieurs modèles de prédiction dans Jupyter.", "I grouped cryptocurrencies by price movements and compared prediction models in Jupyter."],
    architecture: ["Des notebooks Python/Jupyter organisent l’exploration, la préparation des données, l’entraînement et la comparaison de modèles.", "Python/Jupyter notebooks organise exploration, data preparation, training and model comparison."],
    flow: [["Données de marché", "Market data"], ["Préparation", "Preparation"], ["Modèles ML", "ML models"], ["Analyse notebook", "Notebook analysis"]],
  },
  "CampusIdeas-SPA": {
    description: ["Cette application Angular permet aux étudiants de proposer, modifier et filtrer des idées pour la vie du campus.", "This Angular app lets students submit, edit and filter ideas for campus life."],
    architecture: ["Angular 18 organise une SPA TypeScript avec routage différé, formulaires réactifs et services REST. Bootstrap structure l’interface ; JSON Server soutient le développement local.", "Angular 18 provides a TypeScript SPA with lazy routing, reactive forms and REST services. Bootstrap structures the interface; JSON Server supports local development."],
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
    ...project,
    ...content,
    media,
    technologies: content.technologies ?? project.technologies,
  };
});
export type CaseStudy = (typeof caseStudies)[number];
export const findCaseStudy = (slug: string) => caseStudies.find((project) => project.slug === slug);
export const projectPath = (locale: Locale, slug: string) => `${locale === "en" ? "/en" : ""}/projects/${slug}`;
