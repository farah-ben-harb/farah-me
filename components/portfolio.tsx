import {
  ArrowDown, EnvelopeSimple, GithubLogo, LinkedinLogo, Phone,
} from "@phosphor-icons/react/dist/ssr";
import { HomeProjects } from "./project-collection";
import { FocusMap } from "./focus-map";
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
          <h1>Farah <em>Ben Harb</em></h1>
          <p className="home-specialty">Cloud, DevSecOps & MLOps</p>
          <p className="home-summary">{t(
            "Je déploie des applications et des modèles d’IA sur Kubernetes. Chez Devoteam, j’ai automatisé la création d’infrastructures Azure avec Terraform.",
            "I deploy applications and AI models on Kubernetes. At Devoteam, I automated Azure infrastructure provisioning with Terraform.",
          )}</p>
          <a className="action action-primary" href="#projects">
            {t("Découvrir mes projets", "Explore my projects")}<ArrowDown aria-hidden="true" />
          </a>
        </div>
        <FocusMap locale={locale} />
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
