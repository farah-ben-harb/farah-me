import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { tr, type Locale } from "@/lib/portfolio-copy";
import { findCaseStudy, projectPath } from "@/lib/project-details";

const otherProjects = [
  {
    slug: "devorecruiter",
    summary: [
      "Un assistant qui répond aux questions des recruteurs en citant ses sources.",
      "A recruiting assistant that answers questions and cites its sources.",
    ],
  },
  {
    slug: "crm-intelligence-mlops",
    summary: [
      "Un modèle qui classe des profils techniques synthétiques en trois domaines.",
      "A model that classifies synthetic technical profiles into three fields.",
    ],
  },
  {
    slug: "k8s-cluster-automation",
    title: "OpenStack & Kubernetes",
    summary: [
      "Un cluster Kubernetes configuré automatiquement avec Ansible.",
      "A Kubernetes cluster configured automatically with Ansible.",
    ],
  },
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
          <p className="eyebrow">{football.name}</p>
          <h1 id="hero-title">{tr(locale, ["Suivre le jeu", "Track the game"])}<br />
            {tr(locale, ["en vidéo.", "on video."])}</h1>
          <p className="hero-intro">{tr(locale, [
            "Mon API détecte les joueurs et le ballon, suit leurs déplacements et produit une vidéo annotée.",
            "My API detects players and the ball, tracks their movements and produces an annotated video.",
          ])}</p>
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
          <h2 id="projects-title">{tr(locale, ["Autres projets", "Other projects"])}</h2>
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
                  <p>{tr(locale, entry.summary)}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
