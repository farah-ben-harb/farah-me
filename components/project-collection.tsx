import Link from "next/link";
import { ArrowUpRight, Brain, Cloud, GitBranch, Globe, SquaresFour } from "@phosphor-icons/react/dist/ssr";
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
        slug: "devorecruiter",
        companion: { slug: "devorecruiter-gitops", label: ["Déploiement GitOps", "GitOps deployment"] },
      },
      { slug: "crm-intelligence-mlops" },
      { slug: "kubernetes-anomaly-detection-openstack" },
    ],
  },
  {
    id: "delivery-projects", icon: Cloud, title: ["Cloud & DevSecOps", "Cloud & DevSecOps"],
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
    id: "application-projects", icon: Globe, title: ["Applications web", "Web applications"],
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
    id: "other-projects", icon: SquaresFour, title: ["Autres projets", "Other projects"],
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

export function ProjectCollection({ locale, home = false }: { locale: Locale; home?: boolean }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  return (
    <div className={home ? "project-collection home-collection" : "project-collection"}
      id={home ? "projects" : "selected-projects"}>
      {home ? (
        <h2 className="home-project-title">{t("Mes projets", "My projects")}</h2>
      ) : (
        <nav className="collection-nav" aria-label={t("Parcourir les projets par catégorie", "Browse projects by category")}>
          {categories.map((category) => (
            <a key={category.id} href={`#${category.id}`}><strong>{tr(locale, category.title)}</strong></a>
          ))}
        </nav>
      )}
      {categories.map((category) => {
        const Heading = home ? "h3" : "h2";
        return (
          <section className="collection-section" key={category.id} id={category.id} aria-labelledby={`${category.id}-title`}>
            <Heading id={`${category.id}-title`}>
              {home && <category.icon aria-hidden="true" />}
              {tr(locale, category.title)}
            </Heading>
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
                    {home ? link : <h3>{link}</h3>}
                    {!home && <p className="collection-summary">{tr(locale, detail.description)}</p>}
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
