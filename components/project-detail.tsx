import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, GithubLogo, ArrowRight, PlayCircle } from "@phosphor-icons/react/dist/ssr";
import { ProjectGallery } from "./project-gallery";
import { TechStack } from "./tech-stack";
import { ThemeToggle } from "./theme-toggle";
import { tr, type Locale } from "@/lib/portfolio-copy";
import { projectPath, type CaseStudy } from "@/lib/project-details";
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
  const { linkedIn, video, captures } = project.media;
  const hasPreview = Boolean(video || captures);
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
        <section className={hasPreview ? "project-hero with-preview" : "project-hero"} aria-labelledby="project-title">
          <div>
            <h1 id="project-title">{project.name}</h1>
            <p className="project-lead">{tr(locale, project.description)}</p>
            <div className="actions">
              {linkedIn && (
                <a className="action action-primary linkedin-video" href={linkedIn.url}
                  target="_blank" rel="noopener noreferrer">
                  <PlayCircle aria-hidden="true" />
                  {t("Vidéo sur LinkedIn", "Video on LinkedIn")} · {linkedIn.duration}
                </a>
              )}
              <a className="action action-outline" href={project.repository}><GithubLogo aria-hidden="true" />{t("Code sur GitHub", "Code on GitHub")}</a>
            </div>
          </div>
          {video && (
            <video className="project-video" controls playsInline muted preload="metadata"
              src={video.src} aria-label={tr(locale, video.caption)} />
          )}
          {captures && <ProjectGallery captures={captures} locale={locale} />}
          <section className="project-tools" aria-labelledby="stack-title">
            <h2 id="stack-title">{t("Technologies utilisées", "Technologies used")}</h2>
            <TechStack tools={project.technologies} />
          </section>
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
      </main>
      <footer className="footer"><p>© 2026 {siteConfig.name}</p></footer>
    </div>
  );
}
