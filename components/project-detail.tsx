import { ProjectGallery } from "./project-gallery";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, GithubLogo, ArrowRight, PlayCircle, Plus } from "@phosphor-icons/react/dist/ssr";
import { TechStack } from "./tech-stack";
import { ThemeToggle } from "./theme-toggle";
import { tr, type Locale } from "@/lib/portfolio-copy";
import { caseStudies, findCaseStudy, projectPath, type CaseStudy } from "@/lib/project-details";
import { siteConfig } from "@/lib/site";

export function caseStudyMetadata(project: CaseStudy, locale: Locale): Metadata {
  const title = `${project.name} | Farah Ben Harb`;
  const description = tr(locale, project.description);
  const url = projectPath(locale, project.slug);
  return {
    title, description, metadataBase: new URL(siteConfig.url),
    alternates: { canonical: url, languages: { fr: projectPath("fr", project.slug), en: projectPath("en", project.slug) } },
    openGraph: { title, description, url, type: "article", locale: locale === "fr" ? "fr_FR" : "en_US", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export function ProjectDetail({ project, locale }: { project: CaseStudy; locale: Locale }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const home = locale === "fr" ? "/" : "/en";
  const next = caseStudies[(caseStudies.findIndex((p) => p.slug === project.slug) + 1) % caseStudies.length];
  return (
    <div className="shell" id="top">
      <a className="skip-link" href="#project-content">{t("Aller au contenu", "Skip to content")}</a>
      <header className="site-header detail-header">
        <Link className="wordmark" href={home}>Farah Ben Harb</Link>
        <Link className="text-link back-to-projects" href={`${locale === "fr" ? "" : "/en"}/projects`}><ArrowLeft aria-hidden="true" />{t("Tous les projets", "All projects")}</Link>
        <nav className="language-nav" aria-label={t("Langue", "Language")}>
          <ThemeToggle locale={locale} />
          <Link aria-current={locale === "fr" ? "page" : undefined} href={projectPath("fr", project.slug)} hrefLang="fr" lang="fr" aria-label="Français">FR</Link>
          <Link aria-current={locale === "en" ? "page" : undefined} href={projectPath("en", project.slug)} hrefLang="en" lang="en" aria-label="English">EN</Link>
        </nav>
      </header>
      <main id="project-content">
        <section className="project-hero" aria-labelledby="project-title">
          <div>
            <h1 id="project-title">{project.name}</h1>
            <p className="project-lead">{tr(locale, project.description)}</p>
            <div className="actions">
              {project.media.linkedIn && (
                <a className="action action-primary linkedin-video" href={project.media.linkedIn.url}
                  target="_blank" rel="noopener noreferrer">
                  <PlayCircle aria-hidden="true" />
                  {t("Vidéo sur LinkedIn", "Video on LinkedIn")} · {project.media.linkedIn.duration}
                </a>
              )}
              {project.liveDemo && <a className="action action-outline demo-link" href={project.liveDemo}>{t("Tester l’API", "Try the API")}<ArrowUpRight aria-hidden="true" /></a>}
              <a className="action action-outline" href={project.repository}><GithubLogo aria-hidden="true" />{t("Code sur GitHub", "Code on GitHub")}</a>
            </div>
          </div>
          <ProjectGallery media={project.media} locale={locale} />
        </section>

        <section className="project-architecture" id="architecture" aria-labelledby="architecture-title">
          <h2 id="architecture-title">Architecture</h2>
          <ol className="architecture-flow" aria-label={t("Schéma d’architecture", "Architecture diagram")}>
            {project.flow.map((step, index) => (
              <li key={step[1]}>
                <strong>{tr(locale, step)}</strong>
                {index < project.flow.length - 1 && <ArrowRight aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <p>{tr(locale, project.architecture)}</p>
        </section>

        <section className="project-tools" aria-labelledby="stack-title">
          <h2 id="stack-title">{t("Technologies utilisées", "Technologies used")}</h2>
          <TechStack tools={project.technologies} />
        </section>

        <div className="project-body">
          <div className="project-narrative">
            <details className="detail-section">
              <summary><h2 id="features-title">{t("Réalisations", "Implementation")}</h2><Plus aria-hidden="true" /></summary>
              <ul className="feature-list">{project.features.map((feature) => <li key={feature[1]}>{tr(locale, feature)}</li>)}</ul>
            </details>
            <details className="detail-section">
              <summary><h2 id="deployment-title">{t("Déploiement", "Deployment")}</h2><Plus aria-hidden="true" /></summary>
              <p>{tr(locale, project.deployment)}</p>
            </details>
            <details className="detail-section">
              <summary><h2 id="validation-title">{t("Tests et validation", "Tests and validation")}</h2><Plus aria-hidden="true" /></summary>
              <p>{tr(locale, project.validation)}</p>
              {project.evidence && <a className="text-link" href={project.evidence}>{t("Résultats sur GitHub Actions", "GitHub Actions results")}<ArrowUpRight aria-hidden="true" /></a>}
            </details>
          </div>
          <aside className="project-sidebar" aria-label={t("Ressources du projet", "Project resources")}>
            <div className="resource-card">
              <h2>{t("Ressources", "Resources")}</h2>
              <a className="text-link" href={`${project.repository}#readme`}>README<ArrowUpRight aria-hidden="true" /></a>
              {project.resources?.map(resource => (
                <a className="text-link" key={resource.url} href={resource.url}>
                  {tr(locale, resource.label)}<ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
            {!!project.related?.length && <div className="resource-card">
              <h2>{t("Projets liés", "Related projects")}</h2>
              {project.related.map((slug) => {
                const related = findCaseStudy(slug);
                return related ? <Link className="text-link" key={slug} href={projectPath(locale, slug)}>{related.name}<ArrowRight aria-hidden="true" /></Link> : null;
              })}
            </div>}
          </aside>
        </div>
        <nav className="project-next" aria-label={t("Navigation entre projets", "Project navigation")}>
          <Link className="text-link" href={`${home === "/" ? "" : home}/projects`}><ArrowLeft aria-hidden="true" />{t("Tous les projets", "All projects")}</Link>
          <Link href={projectPath(locale, next.slug)}><span className="eyebrow">{t("Projet suivant", "Next project")}</span><strong>{next.name}</strong><ArrowRight aria-hidden="true" /></Link>
        </nav>
      </main>
      <footer className="footer"><p>© 2026 {siteConfig.name}</p><Link className="text-link" href={`${home}#contact`}>{t("Me contacter", "Get in touch")}<ArrowUpRight aria-hidden="true" /></Link></footer>
    </div>
  );
}
