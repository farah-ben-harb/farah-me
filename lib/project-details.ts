import { otherProjects, projects } from "./portfolio-data";
import { projectMedia } from "./project-media";
import type { Locale } from "./portfolio-copy";

type Text = readonly [string, string];
type Detail = {
  description: Text;
  architecture: Text;
  flow: readonly Text[];
  features: readonly Text[];
  validation: Text;
  deployment: Text;
  limits: readonly Text[];
  related?: readonly string[];
  technologies?: string[];
  evidence?: string;
  resources?: readonly { label: Text; url: string }[];
};

// Editorial facts come from the repositories and existing validation reports,
// not from the presence of a deployment configuration alone.
const details: Record<string, Detail> = {
  "footballmatch-ai-platform-mlops": {
    description: ["Mon API suit les joueurs et le ballon dans une vidéo de match et renvoie une vidéo annotée. J’ai testé le traitement sur K3s et déployé la démo sur Azure.", "My API tracks players and the ball in match footage and returns an annotated video. I tested video processing on K3s and deployed the demo on Azure."],
    architecture: ["FastAPI reçoit la vidéo et lance l’analyse en arrière-plan. OpenCV extrait les images, YOLO11 détecte les joueurs et le ballon, puis ByteTrack suit leurs déplacements. MLflow conserve les résultats.", "FastAPI starts the analysis in the background. OpenCV extracts frames, YOLO11 detects players and the ball, and ByteTrack follows their movements. MLflow records the results."],
    flow: [["Vidéo", "Video"], ["FastAPI · OpenCV", "FastAPI · OpenCV"], ["YOLO11 · ByteTrack", "YOLO11 · ByteTrack"], ["Vidéo annotée", "Annotated video"]],
    features: [["Upload, statut des traitements, résultats, vidéo annotée et documentation API.", "Upload, job status, results, annotated video and API documentation."], ["Healthchecks, métriques Prometheus et traçabilité des entrées et artefacts MLflow.", "Health checks, Prometheus metrics and input/artifact traceability through MLflow."], ["Registry optionnel : enregistrement candidat, smoke test et promotion explicite.", "Optional Registry: candidate registration, smoke testing and explicit promotion."]],
    validation: ["J’ai validé le traitement vidéo sur un cluster K3s à un seul nœud. La CI teste l’API et analyse les dépendances et les images Docker. La démo Swagger permet d’explorer les points d’accès de l’API.", "I validated video processing on a single-node K3s cluster. CI tests the API and scans dependencies and Docker images. The Swagger demo lets you explore the API endpoints."],
    deployment: ["Compose : FastAPI, PostgreSQL/pgvector, MLflow et volumes. K3s : API sous Helm, avec MLflow/PostgreSQL/Ollama sur la VM. Azure Container Apps : chemin indépendant depuis GHCR, stockage éphémère et MLflow SQLite. Prometheus/Grafana sont optionnels via un overlay sur la VM ; Azure expose /metrics sans stack de supervision démontrée.", "Compose: FastAPI, PostgreSQL/pgvector, MLflow and volumes. K3s: Helm-managed API, with MLflow/PostgreSQL/Ollama on the VM host. Azure Container Apps: an independent GHCR path with ephemeral storage and SQLite-backed MLflow. Prometheus/Grafana are optional via a VM overlay; Azure exposes /metrics without an evidenced monitoring stack."],
    limits: [["CPU, jobs en mémoire et stockage éphémère sur la démo Azure. Pas de garantie de disponibilité continue.", "CPU inference, in-memory jobs and ephemeral storage on the Azure demo. No continuous-availability guarantee."], ["Les groupes de couleurs ne prouvent pas l’identité des équipes. Une production multi-utilisateur demanderait authentification, file de jobs et stockage durable.", "Colour clusters do not prove team identity. Multi-user production would require authentication, a job queue and durable storage."]],
    evidence: "https://github.com/farah-ben-harb/footballmatch-ai-platform-mlops/actions/runs/50939993933",
    resources: [
      { label: ["Déploiement sur Azure", "Azure deployment"], url: "https://github.com/farah-ben-harb/footballmatch-ai-platform-mlops/blob/main/docs/deployment/azure-container-apps.md" },
      { label: ["Assistant RAG local", "Local RAG assistant"], url: "https://github.com/farah-ben-harb/footballmatch-ai-platform-mlops/blob/main/docs/phases/phase-08-rag-assistant.md" },
      { label: ["Tableau de bord Grafana", "Grafana dashboard"], url: "https://github.com/farah-ben-harb/footballmatch-ai-platform-mlops/blob/main/helm/footballmatch-ai-platform/dashboards/footballmatch-api.json" },
    ],
    technologies: ["Python", "FastAPI", "YOLO11", "ByteTrack", "OpenCV", "MLflow", "Docker", "K3s", "Helm", "Argo CD", "Prometheus", "Grafana"],
  },
  "crm-intelligence-mlops": {
    description: ["À partir d’une liste de compétences, mon API classe un profil fictif en DevOps, Backend ou MLOps. J’ai testé le service sur AWS EC2.", "My API uses a list of skills to classify a synthetic profile as DevOps, Backend or MLOps. I tested the service on AWS EC2."],
    architecture: ["TF-IDF transforme les compétences en vecteurs. Une régression logistique prédit le domaine et FastAPI renvoie le résultat. Kubeflow orchestre l’entraînement et MLflow conserve les versions du modèle.", "TF-IDF turns skills into vectors. Logistic regression predicts the field and FastAPI returns the result. Kubeflow orchestrates training and MLflow tracks model versions."],
    flow: [["Compétences", "Skills"], ["TF-IDF", "TF-IDF"], ["Régression logistique", "Logistic regression"], ["Domaine prédit", "Predicted field"]],
    features: [["Données synthétiques équilibrées, entraînement, validation et artefact versionné.", "Balanced synthetic data, training, validation and versioned model artifact."], ["API de prédiction, suivi MLflow et pipeline Kubeflow documenté.", "Prediction API, MLflow tracking and a documented Kubeflow pipeline."], ["Parcours de publication S3 et validation canary EC2 via SSM, sans promotion automatique en production.", "S3 release path and EC2 canary validation through SSM, without automatic production promotion."]],
    validation: ["Le pipeline vérifie le score F1 macro avant d’enregistrer le modèle candidat. Sur EC2, j’ai contrôlé via AWS Systems Manager l’intégrité du modèle, les réponses de l’API canari et la disponibilité du service principal. La promotion exige une validation humaine.", "The pipeline checks the macro F1 score before registering a candidate model. On EC2, I used AWS Systems Manager to verify the model checksum, the canary API responses and the health of the primary service. Promotion requires human approval."],
    deployment: ["Docker Compose local, Kubeflow sur K3s et parcours AWS S3/ECR/EC2 documenté. La mise en service d’un modèle reste distincte de son enregistrement.", "Local Docker Compose, Kubeflow on K3s and a documented AWS S3/ECR/EC2 path. Serving a model remains separate from registering it."],
    limits: [["30 profils synthétiques : les scores ne démontrent pas une généralisation à des données RH réelles.", "30 synthetic profiles: scores do not establish generalisation to real recruitment data."], ["Démonstrateur à instance unique, sans démo publique vérifiée ni promotion de production automatique.", "Single-instance demonstration, without a verified public demo or automatic production promotion."]],
    technologies: ["Python", "FastAPI", "scikit-learn", "TF-IDF", "MLflow", "Kubeflow", "K3s", "AWS", "Terraform", "Ansible", "Docker", "GitHub Actions"],
    evidence: "https://github.com/farah-ben-harb/crm-intelligence-mlops/actions/runs/43736282419",
    resources: [
      { label: ["Pipeline Kubeflow", "Kubeflow pipeline"], url: "https://github.com/farah-ben-harb/crm-intelligence-mlops/blob/main/pipelines/kubeflow_pipeline.py" },
      { label: ["Infrastructure AWS", "AWS infrastructure"], url: "https://github.com/farah-ben-harb/crm-intelligence-mlops/tree/main/infra/aws" },
      { label: ["Validation du canari EC2", "EC2 canary validation"], url: "https://github.com/farah-ben-harb/crm-intelligence-mlops/blob/main/docs/DEMO.md" },
    ],
  },
  devorecruiter: {
    description: ["DevoRecruiter répond aux questions des recruteurs à partir de leurs documents et cite les sources de chaque réponse.", "DevoRecruiter answers recruiters’ questions using their documents and cites its sources."],
    architecture: ["Angular transmet la question à NestJS, qui appelle le service FastAPI. Celui-ci recherche les passages pertinents dans ChromaDB avant de générer une réponse avec Groq.", "Angular sends the question to NestJS, which calls FastAPI. The service retrieves relevant passages from ChromaDB before generating an answer with Groq."],
    flow: [["Angular", "Angular"], ["NestJS · BFF", "NestJS · BFF"], ["FastAPI · RAG", "FastAPI · RAG"], ["ChromaDB · Groq", "ChromaDB · Groq"]],
    technologies: ["Angular", "NestJS", "FastAPI", "RAG", "ChromaDB", "Groq", "HuggingFace", "LangChain", "PostgreSQL", "n8n", "Terraform", "Docker", "GitHub Actions"],
    features: [["Services frontend, BFF et RAG séparés, ingestion documentaire et réponses avec sources.", "Separate frontend, BFF and RAG services, document ingestion and source-backed responses."], ["Travail de durcissement OAuth, sessions, échanges HMAC et isolation des conversations documenté dans les PR de consolidation.", "OAuth, session, HMAC exchange and conversation-isolation hardening documented in the consolidation PRs."]],
    validation: ["Tests applicatifs, builds, smoke tests et audits sont séparés dans la CI. Le README signale un blocage de publication FastAPI lié aux advisories ChromaDB : une validation applicative ne vaut pas validation de sécurité complète.", "Application tests, builds, smoke tests and audits are separate CI controls. The README flags FastAPI publication as blocked by ChromaDB advisories: passing application tests is not full security approval."],
    deployment: ["Les services sont conteneurisés avec Docker. Une branche dédiée décrit la VM Azure avec Terraform. Le dépôt GitOps contient les charts Helm et les applications Argo CD pour K3s.", "Docker packages each service. A dedicated branch defines the Azure VM in Terraform. The companion GitOps repository holds Helm charts and Argo CD applications for K3s."],
    limits: [["Les gates de sécurité et les validations OAuth HTTPS/Kubernetes doivent être vérifiés avant une livraison réelle.", "Security gates and HTTPS/Kubernetes OAuth validation must be checked before a real release."], ["Les documents RH et credentials réels ne sont pas publiés comme démonstration.", "Real HR documents and credentials are not published as demo material."]],
    resources: [
      { label: ["Pipeline GitHub Actions", "GitHub Actions pipeline"], url: "https://github.com/farah-ben-harb/devorecruiter/blob/main/.github/workflows/pipeline.yml" },
      { label: ["Terraform sur Azure", "Terraform on Azure"], url: "https://github.com/farah-ben-harb/devorecruiter/tree/codex/publish-terraform-infra/infrastructure/terraform" },
    ],
    related: ["devorecruiter-gitops"],
  },
  "devorecruiter-gitops": {
    description: ["J’ai préparé les cinq services de DevoRecruiter pour Kubernetes avec Helm et Argo CD. Le dépôt GitOps sépare leur configuration du code applicatif.", "I prepared five DevoRecruiter services for Kubernetes using Helm and Argo CD. The GitOps repository separates deployment settings from application code."],
    architecture: ["Cinq charts Helm décrivent Angular, NestJS BFF, FastAPI, n8n et PostgreSQL. Les Applications et AppProjects Argo CD référencent les valeurs d’environnement ; le dépôt comporte aussi un service MCP d’infrastructure.", "Five Helm charts describe Angular, the NestJS BFF, FastAPI, n8n and PostgreSQL. Argo CD Applications and AppProjects reference environment values; the repository also contains an infrastructure MCP service."],
    flow: [["Images applicatives", "Application images"], ["Valeurs Helm", "Helm values"], ["Argo CD", "Argo CD"], ["Kubernetes", "Kubernetes"]],
    technologies: ["Helm", "Argo CD", "Kubernetes", "K3s", "GitOps", "MCP", "Dynatrace", "PostgreSQL", "n8n"],
    features: [["Charts des cinq services, configurations d’environnement et références Argo CD.", "Five service charts, environment configuration and Argo CD references."], ["Configuration des Secrets externes et option de volume persistant Chroma.", "External Secret configuration and an optional persistent Chroma volume."]],
    validation: ["Le rapport de la branche MCP documente cinq pods et cinq services sur le cluster de développement K3s. Il confirme l’installation de Dynatrace et la réception des métriques Kubernetes.", "The MCP branch report documents five pods and five services on the K3s development cluster. It confirms the Dynatrace installation and ingestion of Kubernetes metrics."],
    deployment: ["Argo CD applique les charts Helm sur K3s. Le serveur MCP permet à Claude Desktop de consulter les ressources du cluster et de prévisualiser les plans Terraform. Les opérations sensibles exigent une confirmation et sont journalisées.", "Argo CD applies Helm charts to K3s. The MCP server lets Claude Desktop inspect cluster resources and preview Terraform plans. Sensitive operations require confirmation and are logged."],
    limits: [["Une synchronisation exige de vérifier HTTPS, cookies OAuth, secret HMAC partagé, réseaux et sauvegardes.", "Synchronization requires checking HTTPS, OAuth cookies, the shared HMAC secret, networking and backups."], ["La vérification porte sur le cluster de développement.", "The verification covers the development cluster."]],
    resources: [
      { label: ["Serveur MCP", "MCP server"], url: "https://github.com/farah-ben-harb/devorecruiter-gitops/tree/codex/publish-mcp-infra/tools/mcp-infra" },
      { label: ["Validation K3s", "K3s verification"], url: "https://github.com/farah-ben-harb/devorecruiter-gitops/blob/codex/publish-mcp-infra/docs/final-report/04-k3s-kubernetes.md" },
      { label: ["Supervision Dynatrace", "Dynatrace monitoring"], url: "https://github.com/farah-ben-harb/devorecruiter-gitops/blob/codex/publish-mcp-infra/docs/final-report/06-dynatrace-observability.md" },
    ],
    related: ["devorecruiter"],
  },
  "devsecops-incident-platform": {
    description: ["Le tableau de bord permet de repérer les incidents prioritaires et de les filtrer par service, gravité ou statut. L’API expose aussi ses métriques à Prometheus.", "The dashboard helps teams prioritise incidents and filter them by service, severity or status. The API also exposes metrics to Prometheus."],
    architecture: ["Le tableau de bord interroge FastAPI. SQLAlchemy gère la persistance dans PostgreSQL et Prometheus collecte les métriques de l’API.", "The dashboard calls FastAPI. SQLAlchemy handles persistence in PostgreSQL and Prometheus collects API metrics."],
    flow: [["Tableau de bord", "Dashboard"], ["FastAPI", "FastAPI"], ["SQLAlchemy", "SQLAlchemy"], ["PostgreSQL", "PostgreSQL"]],
    technologies: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Pytest", "Docker", "Jenkins", "Gitleaks", "Trivy", "Prometheus"],
    features: [["API d’incidents, persistance PostgreSQL, healthchecks et métriques.", "Incident API, PostgreSQL persistence, health checks and metrics."], ["Image non-root, tests pytest et contrôles de secrets/analyse statique.", "Non-root image, pytest tests, secret scanning and static analysis."]],
    validation: ["Les 14 tests locaux ont réussi. La vidéo montre la recherche et les filtres sur trois incidents fictifs dans une base SQLite de test.", "All 14 local tests passed. The video shows search and filters with three sample incidents in a SQLite test database."],
    deployment: ["Stack Docker Compose locale ; chaîne Jenkins/GHCR/GitOps configurée, sans endpoint public vérifié.", "Local Docker Compose stack; configured Jenkins/GHCR/GitOps path without a verified public endpoint."],
    limits: [["Les étapes Jenkins et la livraison GitOps restent à vérifier dans un environnement réel.", "Jenkins stages and GitOps delivery still require validation in a real environment."]],
    evidence: "https://github.com/farah-ben-harb/devsecops-incident-platform/actions/runs/43032437149",
    related: ["gitops-delivery-platform"],
  },
  "gitops-delivery-platform": {
    description: ["J’ai configuré Argo CD et Kustomize pour livrer ensemble l’API d’incidents, PostgreSQL et la supervision sur Kubernetes.", "I configured Argo CD and Kustomize to deliver the incident API, PostgreSQL and monitoring together on Kubernetes."],
    architecture: ["Une base Kustomize et un overlay kind alimentent les ressources Argo CD. PostgreSQL utilise un PVC ; les Secrets ne sont pas fournis en clair dans le rendu. Un ServiceMonitor et un dashboard Grafana complètent les manifests.", "A Kustomize base and kind overlay feed Argo CD resources. PostgreSQL uses a PVC; plaintext Secrets are not supplied in the rendered manifests. A ServiceMonitor and Grafana dashboard complement the stack."],
    flow: [["Git", "Git"], ["Kustomize", "Kustomize"], ["Argo CD", "Argo CD"], ["API · PostgreSQL", "API · PostgreSQL"]],
    features: [["Base/overlay, ressources Argo CD, persistance PostgreSQL et contextes de sécurité des Pods.", "Base/overlay, Argo CD resources, PostgreSQL persistence and Pod security contexts."], ["Rendu automatique et assertions sur les images, PVC, Secrets et références Argo CD.", "Automated rendering and assertions on images, PVCs, Secrets and Argo CD references."]],
    validation: ["Le run de référence valide Kustomize, les assertions de configuration et Gitleaks. Il n’exécute pas de synchronisation Argo CD ni de restauration de base.", "The reference run validates Kustomize, configuration assertions and Gitleaks. It does not execute Argo CD synchronization or database restoration."],
    deployment: ["Cluster kind prévu avec images GHCR et Secrets fournis par l’opérateur.", "Intended for kind with GHCR images and operator-supplied Secrets."],
    limits: [["L’état d’une éventuelle instance Argo CD externe n’est pas vérifié. Images, sauvegarde et rollback doivent être validés avant synchronisation.", "The state of any external Argo CD instance is not verified. Images, backup and rollback must be validated before synchronization."]],
    evidence: "https://github.com/farah-ben-harb/gitops-delivery-platform/actions/runs/43032449248",
    resources: [
      { label: ["Application Argo CD", "Argo CD application"], url: "https://github.com/farah-ben-harb/gitops-delivery-platform/blob/main/argocd/application.yaml" },
      { label: ["Dashboard Grafana", "Grafana dashboard"], url: "https://github.com/farah-ben-harb/gitops-delivery-platform/blob/main/base/grafana-dashboard-configmap.yaml" },
    ],
    related: ["devsecops-incident-platform"],
  },
  "openstack-heat-infrastructure": {
    description: ["Un modèle Heat décrit deux réseaux, quatre machines virtuelles et deux volumes pour un laboratoire OpenStack. Le réseau d’administration est paramétrable.", "A Heat template defines two networks, four virtual machines and two volumes for an OpenStack lab. The administration network is configurable."],
    architecture: ["Heat orchestre réseaux et sous-réseaux Neutron, routeur, instances Nova, volumes Cinder, floating IPs et groupes de sécurité. Les paramètres d’environnement adaptent le template au cloud cible.", "Heat orchestrates Neutron networks/subnets, a router, Nova instances, Cinder volumes, floating IPs and security groups. Environment parameters adapt the template to the target cloud."],
    flow: [["Modèle YAML", "YAML template"], ["Heat", "Heat"], ["Réseaux Neutron", "Neutron networks"], ["VM Nova · Cinder", "Nova VMs · Cinder"]],
    features: [["Templates réseau, calcul et stockage avec dépendances explicites.", "Network, compute and storage templates with explicit dependencies."], ["Accès d’administration restreint par admin_cidr et suppression de l’exposition publique MySQL.", "Administrative access restricted through admin_cidr and removal of public MySQL exposure."]],
    validation: ["Le run de référence valide quatre tests de templates/sécurité et Gitleaks. Il s’agit de vérifications statiques, pas d’un déploiement Heat.", "The reference run validates four template/security tests and Gitleaks. These are static checks, not a Heat deployment."],
    deployment: ["Cible OpenStack : images, flavours, réseaux et credentials doivent être fournis par le laboratoire.", "OpenStack target: images, flavours, networks and credentials must be supplied by the lab."],
    limits: [["Aucune création récente de stack sur un cloud cible n’est revendiquée. Les identifiants historiques exposés nécessitent un traitement hors Git.", "No recent stack creation on a target cloud is claimed. Historically exposed credentials require remediation outside Git."]],
    evidence: "https://github.com/farah-ben-harb/openstack-heat-infrastructure/actions/runs/43032446675",
    related: ["k8s-cluster-automation"],
  },
  "k8s-cluster-automation": {
    description: ["J’ai écrit des playbooks Ansible pour configurer un cluster Kubernetes sur OpenStack et préparer sa supervision avec Prometheus et Grafana.", "I wrote Ansible playbooks to configure a Kubernetes cluster on OpenStack and set up monitoring with Prometheus and Grafana."],
    architecture: ["Heat décrit les VM et réseaux. Ansible configure les prérequis, containerd et kubeadm, initialise le control plane et joint les workers. Calico fournit le réseau ; Helm et les manifests installent Prometheus, Grafana et Alertmanager.", "Heat defines VMs and networks. Ansible configures prerequisites, containerd and kubeadm, initializes the control plane and joins workers. Calico provides networking; Helm and manifests install Prometheus, Grafana and Alertmanager."],
    flow: [["OpenStack · Heat", "OpenStack · Heat"], ["Ansible · kubeadm", "Ansible · kubeadm"], ["Kubernetes · Calico", "Kubernetes · Calico"], ["Monitoring", "Monitoring"]],
    technologies: ["OpenStack", "Heat", "Ansible", "containerd", "kubeadm", "Kubernetes", "Calico", "Helm", "Prometheus", "Grafana", "Alertmanager"],
    features: [["Automatisation du control plane et des workers, réseau Calico et distribution contrôlée du kubeconfig.", "Control-plane and worker automation, Calico networking and controlled kubeconfig distribution."], ["Durcissement des accès réseau, injection SMTP hors Git et documentation des versions actuelles/proposées.", "Network-access hardening, SMTP injection outside Git and documentation of current/proposed versions."]],
    validation: ["La CI statique couvre les configurations Heat, Ansible, YAML et shell ainsi que le scan de secrets. Elle ne prouve pas un bootstrap réussi sur un cluster neuf.", "Static CI covers Heat, Ansible, YAML and shell configuration plus secret scanning. It does not prove a successful fresh-cluster bootstrap."],
    deployment: ["Lab OpenStack Ubuntu avec Kubernetes/containerd ; versions et compatibilité détaillées dans le dépôt.", "OpenStack Ubuntu lab with Kubernetes/containerd; versions and compatibility are detailed in the repository."],
    limits: [["Un déploiement OpenStack/Kubernetes complet reste à revalider.", "A complete OpenStack/Kubernetes deployment still requires revalidation."], ["La révocation effective de l’ancien identifiant SMTP reste non confirmée par son propriétaire.", "Actual revocation of the historical SMTP credential remains unconfirmed by its owner."]],
    related: ["openstack-heat-infrastructure"],
  },
  "kubernetes-anomaly-detection-openstack": {
    description: ["L’API attribue un score d’anomalie à chaque pod Kubernetes à partir de sa consommation CPU, de sa mémoire et de ses redémarrages.", "The API scores each Kubernetes pod for anomalies based on CPU usage, memory and restarts."],
    architecture: ["FastAPI interroge Prometheus, normalise l’historique avec StandardScaler et entraîne Isolation Forest. Les endpoints /detect et /metrics exposent les résultats et la télémétrie du service.", "FastAPI queries Prometheus, normalises historical metrics with StandardScaler and trains Isolation Forest. The /detect and /metrics endpoints expose results and service telemetry."],
    flow: [["Prometheus", "Prometheus"], ["StandardScaler", "StandardScaler"], ["Isolation Forest", "Isolation Forest"], ["FastAPI · scores", "FastAPI · scores"]],
    features: [["Collecte Prometheus, entraînement/détection et export de métriques.", "Prometheus collection, training/detection and metrics export."], ["Docker non-root, probes Kubernetes, ressources bornées et erreurs génériques.", "Non-root Docker, Kubernetes probes, bounded resources and generic errors."]],
    validation: ["Les quatre tests pytest ont réussi en local. J’ai également testé /detect avec 120 échantillons simulés et un pod présentant un pic de consommation.", "All four pytest tests passed locally. I also tested /detect with 120 simulated samples and a pod with a spike in resource usage."],
    deployment: ["Conteneur Docker et manifeste Kubernetes dépendant d’un endpoint Prometheus accessible.", "Docker container and Kubernetes manifest dependent on a reachable Prometheus endpoint."],
    limits: [["Détection indisponible avant entraînement réussi. Qualité dépendante de l’historique, des labels et des requêtes Prometheus.", "Detection is unavailable until training succeeds. Quality depends on metric history, labels and Prometheus queries."]],
    evidence: "https://github.com/farah-ben-harb/kubernetes-anomaly-detection-openstack/actions/runs/43030635364",
  },
  "flask-azure-devops-pipeline": {
    description: ["GitHub Actions teste l’application Flask et vérifie la construction de son image Docker. Terraform décrit la machine virtuelle Azure prévue pour l’héberger.", "GitHub Actions tests the Flask app and checks its Docker build. Terraform defines the Azure virtual machine intended to host it."],
    architecture: ["GitHub Actions teste l’application et contrôle le build Docker. Terraform décrit une VM Linux Azure. Prometheus, Grafana et Alertmanager constituent la stack de supervision Docker Compose.", "GitHub Actions tests the application and checks the Docker build. Terraform defines an Azure Linux VM. Prometheus, Grafana and Alertmanager form the Docker Compose monitoring stack."],
    flow: [["Flask · pytest", "Flask · pytest"], ["GitHub Actions", "GitHub Actions"], ["Docker · scans", "Docker · scans"], ["Terraform · Azure", "Terraform · Azure"]],
    features: [["Application Flask, tests, image non-root et métriques Prometheus.", "Flask application, tests, non-root image and Prometheus metrics."], ["Validation Terraform statique, credentials externalisés et publication/déploiement sous contrôle manuel.", "Static Terraform validation, externalised credentials and manually controlled publication/deployment."]],
    validation: ["Les trois tests pytest ont réussi en local. Les endpoints /health et /metrics répondent avec le statut HTTP 200.", "All three pytest tests passed locally. The /health and /metrics endpoints return HTTP 200."],
    deployment: ["Exécution Docker locale et chemin Terraform vers une VM Azure. Aucun lien d’application déployée n’est confirmé.", "Local Docker execution and a Terraform path to an Azure VM. No deployed application URL is confirmed."],
    limits: [["L’ancien secret SMTP reste à révoquer par le propriétaire ; sa suppression du code ne suffit pas.", "The historical SMTP credential still requires owner revocation; removing it from source is insufficient."], ["La livraison Azure et les alertes réelles restent à valider dans un environnement autorisé.", "Azure delivery and real alerting still require validation in an authorised environment."]],
    evidence: "https://github.com/farah-ben-harb/flask-azure-devops-pipeline/actions/runs/43025881321",
  },
  "alif-app": {
    description: ["Alif centralise les dons, les stocks et le suivi vétérinaire pour aider les associations à coordonner la prise en charge des animaux.", "Alif brings donations, inventory and veterinary records together to help animal welfare organisations coordinate care."],
    architecture: ["Angular accède à des microservices Spring Boot via une passerelle Spring Cloud. Eureka fournit la découverte des services ; MySQL conserve les données métier. Le dépôt comprend aussi des modules Python orientés IA.", "Angular accesses Spring Boot microservices through a Spring Cloud gateway. Eureka provides service discovery; MySQL stores business data. The repository also includes AI-oriented Python modules."],
    flow: [["Angular", "Angular"], ["Gateway · Eureka", "Gateway · Eureka"], ["Spring Boot", "Spring Boot"], ["MySQL", "MySQL"]],
    features: [["Modules frontend, services métier, gateway et découverte de services.", "Frontend modules, domain services, gateway and service discovery."]],
    validation: ["L’interface Angular a été compilée et ouverte en local pour vérifier la page d’accueil.", "The Angular frontend was built and opened locally to check the homepage."],
    deployment: ["Stack microservices locale ; manifests Kubernetes disponibles dans le dépôt complémentaire.", "Local microservice stack; Kubernetes manifests are available in the companion repository."],
    limits: [["Pas de démonstration publique de bout en bout vérifiée. Le visuel du dépôt n’est pas une preuve de déploiement.", "No verified public end-to-end demo. Repository artwork is not deployment evidence."]],
    related: ["Alif.tn-App-k8s"],
  },
  "Alif.tn-App-k8s": {
    description: ["Les manifestes Kubernetes décrivent les services Alif et leur base MySQL. MetalLB permet de les exposer sur un cloud privé.", "The Kubernetes manifests define Alif’s services and MySQL database. MetalLB provides external access on a private cloud."],
    architecture: ["Deployments et Services décrivent les composants Alif et MySQL. MetalLB fournit un chemin d’exposition adapté à un cluster sans load balancer cloud managé.", "Deployments and Services describe Alif components and MySQL. MetalLB provides an exposure path for a cluster without a managed cloud load balancer."],
    flow: [["MetalLB", "MetalLB"], ["Service HTTP", "HTTP service"], ["Frontend Angular", "Angular frontend"], ["API Gateway", "API Gateway"]],
    features: [["Manifests applicatifs, ressources MySQL et exemples de configuration MetalLB.", "Application manifests, MySQL resources and MetalLB configuration examples."]],
    validation: ["Preuves disponibles : manifests et documentation. Aucune exécution de cluster ou CI applicative complète n’est attestée.", "Available evidence: manifests and documentation. No cluster execution or complete application CI is established."],
    deployment: ["Kubernetes privé, dépendant des images Alif et de la configuration réseau du cluster.", "Private Kubernetes, dependent on Alif images and cluster networking configuration."],
    limits: [["Les manifests historiques demandent un durcissement de la persistance MySQL, des références d’images et des Secrets avant production.", "Historical manifests require hardening of MySQL persistence, image references and Secrets before production."]],
    related: ["alif-app"],
  },
  "Application-Airport-Management": {
    description: ["Cette application C# permet de retrouver les vols par destination et de calculer le nombre de départs sur une semaine.", "This C# application finds flights by destination and counts departures over a week."],
    architecture: ["Application C#/.NET organisée en couches pour séparer modèles métier, services et accès aux données.", "A layered C#/.NET application separating domain models, services and data access."],
    flow: [["Console .NET", ".NET console"], ["FlightService", "FlightService"], ["Modèles C#", "C# models"], ["Entity Framework", "Entity Framework"]],
    features: [["Gestion des entités aéroportuaires et organisation n-tier du code.", "Airport entity management and n-tier code organisation."]],
    validation: ["J’ai testé le service de vols en local avec quatre départs fictifs. La recherche par destination retourne les quatre vols et le compteur hebdomadaire en retient trois.", "I tested the flight service locally with four sample departures. The destination search returns all four flights and the weekly count includes three."],
    deployment: ["Application console .NET 8 avec une couche de persistance Entity Framework Core.", "A .NET 8 console application with an Entity Framework Core persistence layer."],
    limits: [["Les parcours de bout en bout doivent être rejoués avant une démonstration publique.", "End-to-end workflows need to be rerun before a public demonstration."]],
  },
  "wefarm-smart-agriculture-platform": {
    description: ["WeFarm regroupe la gestion des parcelles, des équipements et des événements agricoles dans une application Java.", "WeFarm brings land, equipment and event management together in a Java application."],
    architecture: ["Les vues JavaFX décrites en FXML sont reliées à des contrôleurs Java. Les services métier organisent les données agricoles dans MySQL.", "JavaFX views defined in FXML connect to Java controllers. Domain services organise agricultural data in MySQL."],
    flow: [["Interface JavaFX", "JavaFX interface"], ["Contrôleurs", "Controllers"], ["Services Java", "Java services"], ["MySQL", "MySQL"]],
    features: [["Modules de gestion agricole et organisation des activités et ressources.", "Agricultural management modules and organisation of activities and resources."]],
    validation: ["La vue de connexion JavaFX a été rendue localement à partir du fichier FXML.", "The JavaFX login screen was rendered locally from the FXML file."],
    deployment: ["Projet applicatif ; aucun environnement public actif vérifié.", "Application project; no verified active public environment."],
    limits: [["Intégration complète et qualité des fonctions prédictives à revalider sur des données adaptées.", "Complete integration and predictive-function quality require revalidation with suitable data."]],
  },
  "QuantumEscape-Game-2D-SDL": {
    description: ["Dans ce jeu 2D en C et SDL, le joueur évite les ennemis, résout des énigmes et peut reprendre sa partie après une sauvegarde.", "In this 2D game built with C and SDL, players avoid enemies, solve puzzles and resume saved games."],
    architecture: ["Une boucle de jeu SDL gère événements, état et affichage. Les modules prennent en charge niveaux, ennemis, énigmes, son et sauvegarde/chargement.", "An SDL game loop handles events, state and rendering. Modules cover levels, enemies, puzzles, sound and save/load functionality."],
    flow: [["Événements SDL", "SDL events"], ["État du jeu", "Game state"], ["Logique des niveaux", "Level logic"], ["Rendu · audio", "Rendering · audio"]],
    features: [["Jeu 2D, transitions d’état, interactions et persistance de partie dans le code.", "2D gameplay, state transitions, interactions and game persistence in source code."]],
    validation: ["Le menu reprend les images et les positions définies dans fonctions.c pour afficher les boutons du jeu.", "The menu uses the images and coordinates defined in fonctions.c to position the game buttons."],
    deployment: ["Application locale nécessitant SDL et les ressources du jeu.", "Local application requiring SDL and game assets."],
    limits: [["Pas de version navigateur ou de vidéo publique vérifiée.", "No verified browser version or public video."]],
  },
  "SmartFarm-Desktop-Application": {
    description: ["Cette application de bureau en C++ et Qt gère les stocks, les ventes et les fournisseurs d’une exploitation agricole.", "This C++ and Qt desktop application manages a farm’s inventory, sales and suppliers."],
    architecture: ["C++ et Qt portent l’interface et les modules de gestion : stocks, ventes, fournisseurs, équipements et événements. Arduino complète les interactions matérielles prévues par le projet.", "C++ and Qt provide the interface and management modules for stock, sales, suppliers, equipment and events. Arduino supports the project's hardware interactions."],
    flow: [["Interface Qt", "Qt interface"], ["Modules C++", "C++ modules"], ["Gestion des stocks", "Inventory"], ["Suivi des fournisseurs", "Suppliers"]],
    features: [["Modules de gestion de ferme, interface desktop et intégration matérielle dans le dépôt.", "Farm-management modules, desktop interface and hardware integration in the repository."]],
    validation: ["Les deux vues Qt ont été rendues localement à partir du fichier gestionfournisseurs.ui. Les interactions Arduino nécessitent la carte.", "Both Qt views were rendered locally from gestionfournisseurs.ui. Arduino interactions require the board."],
    deployment: ["Exécution locale Qt/C++, matériel nécessaire pour les fonctions Arduino.", "Local Qt/C++ execution, with hardware required for Arduino functionality."],
    limits: [["Les fonctions matérielles nécessitent une carte et un montage compatibles pour être rejouées.", "Hardware features require a compatible board and wiring to be reproduced."]],
  },
  "CryptoCurrency-Project": {
    description: ["J’ai regroupé les cryptomonnaies selon leurs variations de prix et comparé plusieurs modèles de prédiction dans Jupyter.", "I grouped cryptocurrencies by price movements and compared prediction models in Jupyter."],
    architecture: ["Des notebooks Python/Jupyter organisent l’exploration, la préparation des données, l’entraînement et la comparaison de modèles.", "Python/Jupyter notebooks organise exploration, data preparation, training and model comparison."],
    flow: [["Données de marché", "Market data"], ["Préparation", "Preparation"], ["Modèles ML", "ML models"], ["Analyse notebook", "Notebook analysis"]],
    features: [["Exploration, classification de direction et essais de prédiction de prix.", "Exploration, direction classification and price-prediction experiments."]],
    validation: ["Le notebook compare plusieurs modèles avec des courbes d’apprentissage et des matrices de confusion.", "The notebook compares several models using learning curves and confusion matrices."],
    deployment: ["Analyse locale en notebook, sans service de trading déployé.", "Local notebook analysis, without a deployed trading service."],
    limits: [["Travail exploratoire, pas un système de décision financière ni une démonstration de performance réelle.", "Exploratory work, not a financial decision system or evidence of real-world performance."]],
  },
  "CampusIdeas-SPA": {
    description: ["Cette application Angular permet aux étudiants de proposer, modifier et filtrer des idées pour la vie du campus.", "This Angular app lets students submit, edit and filter ideas for campus life."],
    architecture: ["Angular 18 organise une SPA TypeScript avec routage différé, formulaires réactifs et services REST. Bootstrap structure l’interface ; JSON Server soutient le développement local.", "Angular 18 provides a TypeScript SPA with lazy routing, reactive forms and REST services. Bootstrap structures the interface; JSON Server supports local development."],
    flow: [["Formulaire Angular", "Angular form"], ["Validation", "Validation"], ["Services REST", "REST services"], ["JSON Server", "JSON Server"]],
    features: [["CRUD des suggestions, filtrage, formulaires réactifs et modules chargés à la demande.", "Suggestion CRUD, filtering, reactive forms and lazy-loaded modules."]],
    validation: ["J’ai compilé l’interface et vérifié la validation du titre, de la description et de la catégorie dans le formulaire local.", "I built the interface and checked validation of the title, description and category in the local form."],
    deployment: ["SPA et backend de développement local, pas une API de production revendiquée.", "SPA and local development backend, not a claimed production API."],
    limits: [["Authentification et persistance de production restent à établir avant un usage réel.", "Production authentication and persistence remain to be established before real-world use."]],
  },
};

const identities = [
  ...projects.map((p) => ({ ...p, slug: p.repository.split("/").at(-1)! })),
  ...otherProjects.map((p) => ({ ...p, technologies: p.stack.split(" · "), slug: p.repository.split("/").at(-1)!, liveDemo: undefined })),
];

export const caseStudies = identities.map((project) => {
  const content = details[project.slug];
  if (!content) throw new Error(`Missing project case study: ${project.slug}`);
  const media = projectMedia[project.slug];
  if (!media?.captures.length) throw new Error(`Missing project visuals: ${project.slug}`);
  return { ...project, ...content, media, technologies: content.technologies ?? project.technologies };
});
export type CaseStudy = (typeof caseStudies)[number];
export const findCaseStudy = (slug: string) => caseStudies.find((project) => project.slug === slug);
export const projectPath = (locale: Locale, slug: string) => `${locale === "en" ? "/en" : ""}/projects/${slug}`;
