import Link from "next/link";
import { ArrowUpRight, GitBranch } from "@phosphor-icons/react/dist/ssr";
import { TechStack } from "./tech-stack";
import { findCaseStudy, projectPath } from "@/lib/project-details";
import { tr, type Locale } from "@/lib/portfolio-copy";

type Text = readonly [string, string];
type Entry = {
  slug: string;
  title?: Text;
  summary?: Text;
  tools?: readonly string[];
  focus?: Text;
  companion?: { slug: string; label: Text };
};
type Category = { id: string; title: Text; navigation: Text; description: Text; entries: readonly Entry[]; featured?: boolean; compact?: boolean };

const categories: readonly Category[] = [
  {
    id: "featured-projects", title: ["Projets phares", "Featured projects"],
    navigation: ["Projets phares", "Featured projects"],
    description: ["De la livraison d’applications à la supervision de clusters Kubernetes.", "From application delivery to Kubernetes monitoring."],
    featured: true,
    entries: [
      {
        slug: "devorecruiter",
        focus: ["Cloud · DevSecOps", "Cloud · DevSecOps"],
        tools: ["Azure", "K3s", "GitHub Actions", "MCP"],
        companion: { slug: "devorecruiter-gitops", label: ["Configuration GitOps", "GitOps configuration"] },
      },
      {
        slug: "crm-intelligence-mlops",
        focus: ["MLOps · AWS", "MLOps · AWS"],
        tools: ["Kubeflow Pipelines", "MLflow", "AWS", "Terraform"],
      },
      { slug: "footballmatch-ai-platform-mlops", focus: ["MLOps · Plateforme IA", "MLOps · AI platform"], tools: ["FastAPI", "YOLO11", "MLflow", "K3s"] },
      { slug: "gitops-delivery-platform", focus: ["GitOps", "GitOps"], tools: ["Kubernetes", "Kustomize", "Argo CD", "Grafana"] },
      {
        slug: "k8s-cluster-automation", title: ["OpenStack & Kubernetes", "OpenStack & Kubernetes"],
        summary: ["Infrastructure OpenStack définie avec Heat. Configuration du cluster Kubernetes avec Ansible et kubeadm.", "OpenStack infrastructure defined with Heat. Kubernetes cluster setup with Ansible and kubeadm."],
        tools: ["OpenStack", "Heat", "Ansible", "Kubernetes"],
        companion: { slug: "openstack-heat-infrastructure", label: ["Infrastructure du cloud privé", "Private cloud infrastructure"] },
      },
      { slug: "kubernetes-anomaly-detection-openstack", focus: ["SRE · Observabilité", "SRE · Observability"] },
    ],
  },
  {
    id: "delivery-projects", title: ["Pipelines CI/CD", "CI/CD pipelines"],
    navigation: ["CI/CD", "CI/CD"],
    description: ["Contrôles de sécurité avec Jenkins et livraison d’une application Flask sur Azure.", "Security checks with Jenkins and delivery of a Flask application to Azure."],
    entries: [
      { slug: "devsecops-incident-platform", focus: ["DevSecOps", "DevSecOps"], tools: ["FastAPI", "PostgreSQL", "Docker", "Jenkins"] },
      { slug: "flask-azure-devops-pipeline", focus: ["CI/CD · Infrastructure as Code", "CI/CD · Infrastructure as Code"], tools: ["Flask", "Terraform", "Azure", "GitHub Actions"] },
    ],
  },
  {
    id: "application-projects", title: ["Applications & microservices", "Applications & microservices"],
    navigation: ["Applications", "Applications"],
    description: ["Application web et déploiement Kubernetes associés.", "Web application and its Kubernetes deployment."],
    entries: [
      {
        slug: "alif-app",
        companion: { slug: "Alif.tn-App-k8s", label: ["Déploiement Kubernetes associé", "Companion Kubernetes deployment"] },
      },
    ],
  },
  {
    id: "other-projects", title: ["Autres projets", "Other projects"],
    navigation: ["Autres projets", "Other projects"],
    description: ["Applications web et desktop, jeu et analyse de données.", "Web and desktop applications, a game, and data analysis."],
    compact: true,
    entries: [
      { slug: "Application-Airport-Management" },
      { slug: "wefarm-smart-agriculture-platform" },
      { slug: "SmartFarm-Desktop-Application" },
      { slug: "QuantumEscape-Game-2D-SDL" },
      { slug: "CampusIdeas-SPA" },
      { slug: "CryptoCurrency-Project" },
    ],
  },
];

function project(slug: string) {
  const result = findCaseStudy(slug);
  if (!result) throw new Error(`Unknown collection project: ${slug}`);
  return result;
}

export function ProjectCollection({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  return (
    <div className="project-collection" id="selected-projects">
      <nav className="collection-nav" aria-label={t("Parcourir les projets par catégorie", "Browse projects by category")}>
        {categories.map((category) => (
          <a key={category.id} href={`#${category.id}`}><strong>{tr(locale, category.navigation)}</strong></a>
        ))}
      </nav>
      {categories.map((category) => (
        <section className="collection-section" key={category.id} id={category.id} aria-labelledby={`${category.id}-title`}>
          <div className="collection-heading">
            <div><h3 id={`${category.id}-title`}>{tr(locale, category.title)}</h3></div>
            <p>{tr(locale, category.description)}</p>
          </div>
          <ul className={`category-grid${category.featured ? " category-grid-featured" : category.compact ? " category-grid-compact" : category.entries.length === 3 ? " category-grid-three" : category.entries.length === 1 ? " category-grid-single" : ""}`}>
            {category.entries.map((entry) => {
              const detail = project(entry.slug);
              const companion = entry.companion ? project(entry.companion.slug) : null;
              return (
                <li className={`collection-card${entry.title ? " collection-card-highlight" : ""}`} key={entry.slug} id={entry.slug}>
                  {entry.slug === "crm-intelligence-mlops" && <span id="ai-projects" />}
                  {entry.focus && <p className="project-focus-label">{tr(locale, entry.focus)}</p>}
                  <h4><Link className="project-details-link" href={projectPath(locale, entry.slug)} prefetch={false}>{entry.title ? tr(locale, entry.title) : detail.name}<ArrowUpRight aria-hidden="true" /></Link></h4>
                  <p className="collection-summary">{tr(locale, entry.summary ?? detail.description)}</p>
                  <TechStack tools={entry.tools ?? detail.technologies.slice(0, 4)} />
                  {detail.liveDemo && <a className="text-link collection-demo" href={detail.liveDemo}>
                    {t("Tester l’API", "Try the API")}<ArrowUpRight aria-hidden="true" />
                  </a>}
                  {companion && entry.companion && <div className="collection-links">
                    <Link className="companion-link" id={companion.slug} href={projectPath(locale, companion.slug)} prefetch={false}>
                      <GitBranch aria-hidden="true" /><span><small>{tr(locale, entry.companion.label)}</small><strong>{companion.name}</strong></span><ArrowUpRight aria-hidden="true" />
                    </Link>
                  </div>}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
