import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "./site-header";
import { Credentials } from "./credentials";
import { TechStack } from "./tech-stack";
import { education, experience, tr, type Locale } from "@/lib/portfolio-copy";
import { skillGroups, skillLabel } from "@/lib/skills";
import { findCaseStudy, projectPath } from "@/lib/project-details";

export function Profile({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  return (
    <div className="shell" id="top">
      <a className="skip-link" href="#content">{t("Aller au contenu", "Skip to content")}</a>
      <SiteHeader locale={locale} current="profile" />
      <main id="content">
        <header className="page-intro">
          <h1>{t("Mon parcours", "My background")}</h1>
          <nav className="page-jump-links" aria-label={t("Sections du parcours", "Profile sections")}>
            <a href="#education">{t("Formation", "Education")}</a>
            <a href="#experience">{t("Expérience", "Experience")}</a>
            <a href="#skills">{t("Compétences", "Skills")}</a>
            <a href="#certifications">{t("Certifications", "Credentials")}</a>
          </nav>
        </header>
        <ProfileSections locale={locale} />
      </main>
      <footer className="footer"><p>© 2026 Farah Ben Harb</p><Link className="text-link" href={locale === "fr" ? "/" : "/en"}>{t("Retour à l’accueil", "Back to home")}<ArrowUpRight aria-hidden="true" /></Link></footer>
    </div>
  );
}

export function ProfileSections({ locale, home = false }: { locale: Locale; home?: boolean }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const skills = (
      <section className="section" id="skills">
        <div className="section-title"><h2>{t("Compétences", "Skills")}</h2></div>
        <div className="skills-grid">
            {skillGroups.map((group) => <details className="skills-card" key={group.id} data-skill-group={group.id}>
              <summary><span>{tr(locale, group.title)}</span><span aria-hidden="true">+</span></summary>
              <div className="skills-card-content">
                <TechStack tools={group.tools.map(tool => skillLabel(tool, locale))} />
                {"note" in group && <p className="skills-note">{tr(locale, group.note)}</p>}
                <div className="skill-evidence"><p className="eyebrow">{t("Réalisations associées", "Related work")}</p>
                  {group.projects.map(slug => <Link key={slug} href={projectPath(locale, slug)} prefetch={false}>{findCaseStudy(slug)!.name}<ArrowUpRight aria-hidden="true" /></Link>)}
                  {"experience" in group && <a href="#experience">{t("Expériences professionnelles", "Professional experience")}<ArrowUpRight aria-hidden="true" /></a>}
                </div>
              </div>
            </details>)}
        </div>
      </section>
  );
  return (
    <>
      {home && skills}
      <section className="section" id="education" aria-labelledby="education-title">
        <div className="section-title"><h2 id="education-title">{t("Formation", "Education")}</h2></div>
        <ol className="education-list">
            {education.map(item => (
              <li key={item.period}>
                <p className="education-period">{item.period}</p>
                <div>
                  <h3>{tr(locale, item.title)}</h3>
                  <p className="education-school">{item.school}</p>
                  {"detail" in item && <p className="education-detail">{tr(locale, item.detail)}</p>}
                </div>
              </li>
            ))}
        </ol>
      </section>
      <section className="section" id="experience">
        <div className="section-title"><h2>{t("Expérience", "Experience")}</h2></div>
        <div className="timeline experience-list">
            {experience.map((item) => <article key={item.company}>
              <p className="eyebrow">{tr(locale, item.period)}</p><h3>{item.company}</h3><p className="role">{tr(locale, item.role)}</p>
              <p className="experience-summary">{tr(locale, item.summary)}</p>
              <details className="project-tools">
                <summary>{t("Technologies utilisées", "Technologies used")}</summary>
                <TechStack tools={item.tools} />
              </details>
            </article>)}
        </div>
      </section>
      {!home && skills}
      <section className="section" id="certifications">
        <div className="section-title"><h2>{t("Certifications & formations", "Certifications & training")}</h2></div>
        <Credentials locale={locale} />
      </section>
    </>
  );
}
