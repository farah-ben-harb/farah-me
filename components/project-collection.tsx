import Link from "next/link";
import { ArrowDown, ArrowUpRight, Brain, Cloud, GitBranch, Globe, SquaresFour } from "@phosphor-icons/react/dist/ssr";
import { findCaseStudy, projectPath } from "@/lib/project-details";
import { tr, type Locale } from "@/lib/portfolio-copy";
import { FootballShowcase } from "./featured-projects";
import { TechStack } from "./tech-stack";

type Text = readonly [string, string];
type Entry = {
  slug: string;
  title?: Text;
  tools?: readonly string[];
  companion?: { slug: string; label: Text };
};
type Category = {
  id: string;
  title: Text;
  icon: typeof Brain;
  entries: readonly Entry[];
  compact?: boolean;
};

const categories: readonly Category[] = [
  {
    id: "featured-projects", icon: Brain, title: ["IA & MLOps", "AI & MLOps"],
    entries: [
      { slug: "footballmatch-ai-platform-mlops" },
      {
        slug: "devorecruiter", tools: ["Angular", "NestJS", "FastAPI"],
        companion: { slug: "devorecruiter-gitops", label: ["Déploiement GitOps", "GitOps deployment"] },
      },
      { slug: "crm-intelligence-mlops", tools: ["Kubeflow", "MLflow", "AWS"] },
      { slug: "kubernetes-anomaly-detection-openstack", tools: ["Prometheus", "FastAPI", "Isolation Forest"] },
    ],
  },
  {
    id: "delivery-projects", icon: Cloud, title: ["Cloud & DevSecOps", "Cloud & DevSecOps"],
    entries: [
      {
        slug: "k8s-cluster-automation", tools: ["OpenStack", "Ansible", "Grafana"], title: ["OpenStack & Kubernetes", "OpenStack & Kubernetes"],
        companion: { slug: "openstack-heat-infrastructure", label: ["Infrastructure du cloud privé", "Private cloud infrastructure"] },
      },
      { slug: "devsecops-incident-platform", tools: ["Jenkins", "Gitleaks", "Trivy"] },
      { slug: "gitops-delivery-platform", tools: ["Kustomize", "Argo CD", "Kubernetes"] },
      { slug: "flask-azure-devops-pipeline", tools: ["Flask", "Terraform", "Azure"] },
    ],
  },
  {
    id: "application-projects", icon: Globe, title: ["Applications web", "Web applications"],
    entries: [
      {
        slug: "alif-app", tools: ["Angular", "Spring Boot", "MySQL"],
        companion: { slug: "Alif.tn-App-k8s", label: ["Déploiement Kubernetes", "Kubernetes deployment"] },
      },
      { slug: "CampusIdeas-SPA", tools: ["Angular", "TypeScript", "Bootstrap"] },
      { slug: "wefarm-smart-agriculture-platform", tools: ["Java"] },
    ],
  },
  {
    id: "other-projects", icon: SquaresFour, title: ["Autres projets", "Other projects"],
    compact: true,
    entries: [
      { slug: "Application-Airport-Management", tools: ["C#", ".NET"] },
      { slug: "SmartFarm-Desktop-Application", tools: ["C++", "Qt", "Arduino"] },
      { slug: "QuantumEscape-Game-2D-SDL", tools: ["C", "SDL"] },
      { slug: "CryptoCurrency-Project", tools: ["Python", "Jupyter"] },
    ],
  },
];

function project(slug: string) {
  const result = findCaseStudy(slug);
  if (!result) throw new Error(`Unknown collection project: ${slug}`);
  return result;
}

export function ProjectCollection({ locale, home = false }: { locale: Locale; home?: boolean }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  return (
    <div className={home ? "project-collection home-collection" : "project-collection"}
      id={home ? "projects" : "selected-projects"}>
      <nav className="collection-nav" aria-label={t("Parcourir les projets par catégorie", "Browse projects by category")}>
        {categories.map((category) => (
          <a key={category.id} href={`#${category.id}`}>
            {home && <category.icon aria-hidden="true" />}
            <strong>{tr(locale, category.title)}</strong>
            {home && <ArrowDown aria-hidden="true" />}
          </a>
        ))}
      </nav>
      {categories.map((category) => {
        const showcase = home && category.entries.find(entry => entry.slug === "footballmatch-ai-platform-mlops");
        const entries = category.entries.filter(entry => entry !== showcase);
        return (
          <section className="collection-section" key={category.id} id={category.id} aria-labelledby={`${category.id}-title`}>
            <h2 id={`${category.id}-title`}>{tr(locale, category.title)}</h2>
            {showcase && <FootballShowcase locale={locale} football={project(showcase.slug)} />}
            <ul className={category.compact ? "category-grid category-grid-compact" : "category-grid"}>
              {entries.map((entry) => {
                const detail = project(entry.slug);
                return (
                  <li className="collection-card" key={entry.slug} id={entry.slug}>
                    {entry.slug === "crm-intelligence-mlops" && <span id="ai-projects" />}
                    <h3>
                      <Link className="project-details-link" href={projectPath(locale, entry.slug)} prefetch={false}>
                        {entry.title ? tr(locale, entry.title) : detail.name}<ArrowUpRight aria-hidden="true" />
                      </Link>
                    </h3>
                    <p className="collection-summary">{tr(locale, detail.description)}</p>
                    {home && entry.tools && <TechStack tools={entry.tools} />}
                    {detail.liveDemo && <a className="text-link collection-demo" href={detail.liveDemo}>
                      {t("Tester l’API", "Try the API")}<ArrowUpRight aria-hidden="true" />
                    </a>}
                    {entry.companion && <div className="collection-links">
                      <Link className="companion-link" id={entry.companion.slug} href={projectPath(locale, entry.companion.slug)} prefetch={false}>
                        <GitBranch aria-hidden="true" />{tr(locale, entry.companion.label)}<ArrowUpRight aria-hidden="true" />
                      </Link>
                    </div>}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
