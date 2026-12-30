import Link from "next/link";
import { ArrowUpRight, Brain, Cloud, GitBranch, ShieldCheck, SoccerBall, ChartLineUp, Pulse, Plus } from "@phosphor-icons/react/dist/ssr";
import { findCaseStudy, projectPath } from "@/lib/project-details";
import { tr, type Locale } from "@/lib/portfolio-copy";

type Text = readonly [string, string];
type Entry = {
  slug: string;
  title?: Text;
  companion?: { slug: string; label: Text };
};
type Category = {
  id: string;
  title: Text;
  entries: readonly Entry[];
  compact?: boolean;
};

const categories: readonly Category[] = [
  {
    id: "featured-projects", title: ["IA & MLOps", "AI & MLOps"],
    entries: [
      { slug: "footballmatch-ai-platform-mlops" },
      {
        slug: "devorecruiter",
        companion: { slug: "devorecruiter-gitops", label: ["Déploiement GitOps", "GitOps deployment"] },
      },
      { slug: "crm-intelligence-mlops" },
      { slug: "kubernetes-anomaly-detection-openstack" },
    ],
  },
  {
    id: "delivery-projects", title: ["Cloud & DevSecOps", "Cloud & DevSecOps"],
    entries: [
      {
        slug: "k8s-cluster-automation", title: ["OpenStack & Kubernetes", "OpenStack & Kubernetes"],
        companion: { slug: "openstack-heat-infrastructure", label: ["Infrastructure du cloud privé", "Private cloud infrastructure"] },
      },
      { slug: "devsecops-incident-platform" },
      { slug: "gitops-delivery-platform" },
      { slug: "flask-azure-devops-pipeline" },
    ],
  },
  {
    id: "application-projects", title: ["Applications web", "Web applications"],
    entries: [
      {
        slug: "alif-app",
        companion: { slug: "Alif.tn-App-k8s", label: ["Déploiement Kubernetes", "Kubernetes deployment"] },
      },
      { slug: "CampusIdeas-SPA" },
      { slug: "wefarm-smart-agriculture-platform" },
    ],
  },
  {
    id: "other-projects", title: ["Autres projets", "Other projects"],
    compact: true,
    entries: [
      { slug: "Application-Airport-Management" },
      { slug: "SmartFarm-Desktop-Application" },
      { slug: "QuantumEscape-Game-2D-SDL" },
      { slug: "CryptoCurrency-Project" },
    ],
  },
];

function project(slug: string) {
  const result = findCaseStudy(slug);
  if (!result) throw new Error(`Unknown collection project: ${slug}`);
  return result;
}

const featured = [
  { slug: "devorecruiter", icon: Brain, domain: ["IA générative", "Generative AI"], tools: "Angular · FastAPI · RAG" },
  { slug: "k8s-cluster-automation", icon: Cloud, domain: ["Cloud privé", "Private cloud"], tools: "OpenStack · Ansible · Kubernetes" },
  { slug: "footballmatch-ai-platform-mlops", icon: SoccerBall, domain: ["Vision par ordinateur", "Computer vision"], tools: "YOLO11 · MLflow · Azure" },
  { slug: "crm-intelligence-mlops", icon: ChartLineUp, domain: ["MLOps", "MLOps"], tools: "Kubeflow · MLflow · AWS" },
  { slug: "devsecops-incident-platform", icon: ShieldCheck, domain: ["DevSecOps", "DevSecOps"], tools: "FastAPI · Gitleaks · Trivy" },
  { slug: "kubernetes-anomaly-detection-openstack", icon: Pulse, domain: ["Observabilité", "Observability"], tools: "Prometheus · Isolation Forest" },
] as const;

export function terminalProjects(locale: Locale) {
  return ["devorecruiter", "footballmatch-ai-platform-mlops", "crm-intelligence-mlops"].map(slug => ({
    name: slug === "footballmatch-ai-platform-mlops" ? "FootballMatch AI" : project(slug).name,
    href: projectPath(locale, slug),
  }));
}

export function HomeProjects({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const remaining = categories.flatMap(({ entries }) => entries.flatMap(({ slug, companion }) =>
    companion ? [slug, companion.slug] : [slug]
  )).filter(slug => !featured.some(item => item.slug === slug));

  return (
    <section className="section home-collection" id="projects" aria-labelledby="projects-title">
      <div className="section-title"><h2 id="projects-title">{t("Mes projets", "My projects")}</h2></div>
      <div className="feature-grid">
        {featured.map(({ slug, icon: Icon, domain, tools }) => {
          const detail = project(slug);
          return (
            <article key={slug} className="feature-card" id={slug}>
              <div className="feature-domain"><Icon aria-hidden="true" />{tr(locale, domain)}</div>
              <h3>
                <Link className="project-details-link" href={projectPath(locale, slug)} prefetch={false}>
                  {detail.name}<ArrowUpRight aria-hidden="true" />
                </Link>
              </h3>
              <p>{tr(locale, detail.description)}</p>
              <span className="feature-tools">{tools}</span>
              {detail.liveDemo && <a className="text-link collection-demo" href={detail.liveDemo}>
                {t("Tester l’API", "Try the API")}<ArrowUpRight aria-hidden="true" />
              </a>}
            </article>
          );
        })}
      </div>
      <details className="more-projects">
        <summary>{t(`Voir les ${remaining.length} autres projets`, `See ${remaining.length} more projects`)}<Plus aria-hidden="true" /></summary>
        <ul>
          {remaining.map(slug => (
            <li key={slug} id={slug}>
              <Link className="project-details-link" href={projectPath(locale, slug)} prefetch={false}>
                {project(slug).name}<ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

export function ProjectCollection({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  return (
    <div className="project-collection" id="selected-projects">
      <nav className="collection-nav" aria-label={t("Parcourir les projets par catégorie", "Browse projects by category")}>
        {categories.map((category) => (
          <a key={category.id} href={`#${category.id}`}><strong>{tr(locale, category.title)}</strong></a>
        ))}
      </nav>
      {categories.map((category) => (
        <section className="collection-section" key={category.id} id={category.id} aria-labelledby={`${category.id}-title`}>
          <h2 id={`${category.id}-title`}>{tr(locale, category.title)}</h2>
          <ul className={category.compact ? "category-grid category-grid-compact" : "category-grid"}>
            {category.entries.map((entry) => {
              const detail = project(entry.slug);
              const name = entry.title ? tr(locale, entry.title) : detail.name;
              const link = (
                <Link className="project-details-link" href={projectPath(locale, entry.slug)} prefetch={false}>
                  {name}<ArrowUpRight aria-hidden="true" />
                </Link>
              );
              return (
                <li className="collection-card" key={entry.slug} id={entry.slug}>
                  {entry.slug === "crm-intelligence-mlops" && <span id="ai-projects" />}
                  <h3>{link}</h3>
                  <p className="collection-summary">{tr(locale, detail.description)}</p>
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
      ))}
    </div>
  );
}
