import Link from "next/link";
import { ArrowUpRight, GitBranch } from "@phosphor-icons/react/dist/ssr";
import { findCaseStudy, projectPath } from "@/lib/project-details";
import { tr, type Locale } from "@/lib/portfolio-copy";

type Text = readonly [string, string];
type Entry = {
  slug: string;
  title?: Text;
  summary?: Text;
  companion?: { slug: string; label: Text };
};
type Category = { id: string; title: Text; navigation: Text; entries: readonly Entry[]; compact?: boolean };

const categories: readonly Category[] = [
  {
    id: "featured-projects", title: ["Projets phares", "Featured projects"],
    navigation: ["Projets phares", "Featured projects"],
    entries: [
      {
        slug: "devorecruiter",
        companion: { slug: "devorecruiter-gitops", label: ["Déploiement GitOps", "GitOps deployment"] },
      },
      { slug: "crm-intelligence-mlops" },
      { slug: "footballmatch-ai-platform-mlops" },
      {
        slug: "gitops-delivery-platform",
        summary: ["Déployer une API de gestion d’incidents sur Kubernetes avec Argo CD.", "Deploy an incident management API on Kubernetes with Argo CD."],
      },
      {
        slug: "k8s-cluster-automation", title: ["OpenStack & Kubernetes", "OpenStack & Kubernetes"],
        summary: ["Configurer un cluster Kubernetes sur OpenStack avec Ansible.", "Set up a Kubernetes cluster on OpenStack with Ansible."],
        companion: { slug: "openstack-heat-infrastructure", label: ["Infrastructure du cloud privé", "Private cloud infrastructure"] },
      },
      {
        slug: "kubernetes-anomaly-detection-openstack",
        summary: ["Repérer les pods Kubernetes qui consomment trop de ressources ou redémarrent anormalement.", "Identify Kubernetes pods with unusual resource use or restart patterns."],
      },
    ],
  },
  {
    id: "delivery-projects", title: ["Pipelines CI/CD", "CI/CD pipelines"],
    navigation: ["CI/CD", "CI/CD"],
    entries: [
      { slug: "devsecops-incident-platform" },
      { slug: "flask-azure-devops-pipeline" },
    ],
  },
  {
    id: "application-projects", title: ["Applications & microservices", "Applications & microservices"],
    navigation: ["Applications", "Applications"],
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
          <h2 id={`${category.id}-title`}>{tr(locale, category.title)}</h2>
          <ul className={category.compact ? "category-grid category-grid-compact" : "category-grid"}>
            {category.entries.map((entry) => {
              const detail = project(entry.slug);
              return (
                <li className="collection-card" key={entry.slug} id={entry.slug}>
                  {entry.slug === "crm-intelligence-mlops" && <span id="ai-projects" />}
                  <h3>
                    <Link className="project-details-link" href={projectPath(locale, entry.slug)} prefetch={false}>
                      {entry.title ? tr(locale, entry.title) : detail.name}<ArrowUpRight aria-hidden="true" />
                    </Link>
                  </h3>
                  <p className="collection-summary">{tr(locale, entry.summary ?? detail.description)}</p>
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
