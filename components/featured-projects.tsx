import { tr, type Locale } from "@/lib/portfolio-copy";
import { findCaseStudy, projectPath } from "@/lib/project-details";
import { ProjectExplorer } from "./project-explorer";

const featured = [
  {
    slug: "devorecruiter",
    category: ["IA & Cloud", "AI & Cloud"],
    summary: [
      "Un assistant qui répond aux questions des recruteurs en citant ses sources.",
      "A recruiting assistant that answers questions and cites its sources.",
    ],
  },
  {
    slug: "footballmatch-ai-platform-mlops",
    title: "FootballMatch",
    category: ["Vision par ordinateur", "Computer vision"],
    summary: [
      "Une API qui suit les joueurs et le ballon dans une vidéo de match.",
      "An API that tracks players and the ball in match footage.",
    ],
  },
  {
    slug: "crm-intelligence-mlops",
    category: ["MLOps", "MLOps"],
    summary: [
      "Un modèle qui classe des profils techniques synthétiques en trois domaines.",
      "A model that classifies synthetic technical profiles into three fields.",
    ],
  },
  {
    slug: "k8s-cluster-automation",
    title: "OpenStack & Kubernetes",
    category: ["Infrastructure", "Infrastructure"],
    summary: [
      "Un cluster Kubernetes sur OpenStack, configuré automatiquement avec Ansible.",
      "A Kubernetes cluster on OpenStack, configured automatically with Ansible.",
    ],
  },
] as const;

export function FeaturedProjects({ locale }: { locale: Locale }) {
  const projects = featured.map((entry) => {
    const project = findCaseStudy(entry.slug)!;
    return {
      name: "title" in entry ? entry.title : project.name,
      href: projectPath(locale, project.slug),
      category: tr(locale, entry.category),
      summary: tr(locale, entry.summary),
      flow: project.flow.map((step) => tr(locale, step)),
    };
  });

  return <ProjectExplorer projects={projects} locale={locale} />;
}
