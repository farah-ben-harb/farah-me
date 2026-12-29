import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { tr, type Locale } from "@/lib/portfolio-copy";
import { projectPath, type CaseStudy } from "@/lib/project-details";
import { TechStack } from "./tech-stack";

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

export function FootballShowcase({ locale, football }: { locale: Locale; football: CaseStudy }) {
  return (
    <section className="hero" id={football.slug} aria-labelledby="hero-title">
      <div>
        <p className="eyebrow">{tr(locale, ["Vision par ordinateur", "Computer vision"])}</p>
        <h3 id="hero-title">{football.name}</h3>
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
  );
}
