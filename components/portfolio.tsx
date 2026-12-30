import {
  ArrowDown, EnvelopeSimple, GithubLogo, LinkedinLogo, Phone,
} from "@phosphor-icons/react/dist/ssr";
import { terminalProjects, HomeProjects } from "./project-collection";
import { ProjectTerminal } from "./project-terminal";
import { ProfileSections } from "./profile";
import { SiteHeader } from "./site-header";
import { tr, type Locale } from "@/lib/portfolio-copy";
import { siteConfig } from "@/lib/site";

export function Portfolio({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: siteConfig.name,
    url: siteConfig.url, jobTitle: t("Élève-ingénieure Cloud & DevSecOps", "Cloud & DevSecOps engineering student"),
    sameAs: [siteConfig.github, siteConfig.linkedin],
  };

  return <div className="shell home-shell" id="top">
    <a className="skip-link" href="#content">{t("Aller au contenu", "Skip to content")}</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <SiteHeader locale={locale} current="home" />
    <main id="content">
      <header className="home-intro">
        <div>
          <p className="home-role">{t("Élève-ingénieure à ESPRIT", "Engineering student at ESPRIT")}</p>
          <h1>Farah <span>Ben Harb</span></h1>
          <p className="home-specialty">Cloud, DevSecOps & MLOps</p>
          <p className="home-summary">{t(
            "J’automatise le déploiement d’applications et de modèles d’IA sur Kubernetes. Chez Devoteam, j’ai créé des infrastructures Azure avec Terraform.",
            "I automate application and AI model deployments on Kubernetes. At Devoteam, I built Azure infrastructure with Terraform.",
          )}</p>
          <a className="action" href="#projects">
            {t("Découvrir mes projets", "Explore my projects")}<ArrowDown aria-hidden="true" />
          </a>
        </div>
        <ProjectTerminal locale={locale} projects={terminalProjects(locale)} />
      </header>
      <HomeProjects locale={locale} />
      <ProfileSections locale={locale} home />
      <section id="contact" className="section home-contact" aria-label="Contact">
        <h2>{t("Me contacter", "Get in touch")}</h2>
        <div className="contact-links">
          <a href={`mailto:${siteConfig.email}`}><EnvelopeSimple aria-hidden="true" />{siteConfig.email}</a>
          <a href={`tel:${siteConfig.phone}`} aria-label={`${t("Appeler Farah au", "Call Farah at")} ${siteConfig.phoneDisplay}`}><Phone aria-hidden="true" />{siteConfig.phoneDisplay}</a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinLogo aria-hidden="true" /> LinkedIn</a>
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer"><GithubLogo aria-hidden="true" /> GitHub</a>
        </div>
      </section>
    </main>
    <footer className="footer">
      <p>© 2026 Farah Ben Harb</p>
      <a className="text-link" href="#top">{t("Haut de page", "Back to top")}</a>
    </footer>
  </div>;
}
