import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { tr, type Locale } from "@/lib/portfolio-copy";
import { findCaseStudy, projectPath } from "@/lib/project-details";
import { TechStack } from "./tech-stack";

const otherProjects = [
  { slug: "devorecruiter", tools: ["Angular", "NestJS", "FastAPI"] },
  { slug: "crm-intelligence-mlops", tools: ["Kubeflow", "MLflow", "AWS"] },
  { slug: "k8s-cluster-automation", title: "OpenStack & Kubernetes", tools: ["OpenStack", "Ansible", "Grafana"] },
] as const;

function FootballPitch() {
  return (
    <div className="pitch" aria-hidden="true">
      <div className="pitch-field">
        <span className="pitch-center" />
        <span className="player" style={{ left: "32%", top: "29%" }} />
        <span className="player" style={{ left: "42%", top: "49%" }} />
        <span className="player" style={{ left: "25%", top: "77%" }} />
        <span className="player" style={{ left: "76%", top: "57%" }} />
        <span className="player opponent" style={{ left: "62%", top: "18%" }} />
        <span className="player opponent" style={{ left: "70%", top: "41%" }} />
        <span className="player opponent" style={{ left: "56%", top: "66%" }} />
        <span className="player opponent" style={{ left: "17%", top: "45%" }} />
        <span className="pitch-ball" />
      </div>
    </div>
  );
}

export function FeaturedProjects({ locale }: { locale: Locale }) {
  const football = findCaseStudy("footballmatch-ai-platform-mlops")!;
  const prefix = locale === "fr" ? "" : "/en";
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div>
          <p className="eyebrow">{tr(locale, ["Vision par ordinateur", "Computer vision"])}</p>
          <h2 id="hero-title">FootballMatch</h2>
          <p className="hero-intro">{tr(locale, football.description)}</p>
          <TechStack tools={["FastAPI", "YOLO11", "MLflow", "Azure"]} />
          <div className="actions">
            <Link className="action action-primary" href={projectPath(locale, football.slug)}>
              {tr(locale, ["Voir le projet", "View project"])}<ArrowUpRight aria-hidden="true" />
            </Link>
            {football.liveDemo && <a className="text-link demo-link" href={football.liveDemo}>
              {tr(locale, ["Tester l’API", "Try the API"])}<ArrowUpRight aria-hidden="true" />
            </a>}
          </div>
        </div>
        <FootballPitch />
      </section>

      <section className="home-work" id="projects" aria-labelledby="projects-title">
        <div className="home-heading">
          <h2 id="projects-title">{tr(locale, ["Projets sélectionnés", "Selected projects"])}</h2>
          <Link className="text-link" href={`${prefix}/projects`}>
            {tr(locale, ["Tous les projets", "All projects"])}<ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <ul className="home-project-list">
          {otherProjects.map((entry) => {
            const project = findCaseStudy(entry.slug)!;
            return (
              <li key={entry.slug}>
                <Link href={projectPath(locale, entry.slug)} prefetch={false}>
                  <h3>{"title" in entry ? entry.title : project.name}<ArrowUpRight aria-hidden="true" /></h3>
                  <p>{tr(locale, project.description)}</p>
                  <TechStack tools={entry.tools} />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
