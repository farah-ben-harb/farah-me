import Link from "next/link";
import {
  ArrowUpRight, EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin, Phone,
} from "@phosphor-icons/react/dist/ssr";
import { FeaturedProjects } from "./featured-projects";
import { SiteHeader } from "./site-header";
import { tr, type Locale } from "@/lib/portfolio-copy";
import { siteConfig } from "@/lib/site";

export function Portfolio({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const prefix = locale === "fr" ? "" : "/en";
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: siteConfig.name,
    url: siteConfig.url, jobTitle: t("Élève-ingénieure Cloud & DevSecOps", "Cloud & DevSecOps engineering student"),
    sameAs: [siteConfig.github, siteConfig.linkedin],
  };

  return <div className="shell" id="top">
    <a className="skip-link" href="#content">{t("Aller au contenu", "Skip to content")}</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <SiteHeader locale={locale} current="home" />
    <main id="content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{t("Élève-ingénieure à ESPRIT", "Engineering student at ESPRIT")}</p>
          <h1 id="hero-title">Cloud & DevSecOps</h1>
        </div>
        <p className="hero-intro">{t(
          "J’automatise le déploiement d’applications et de modèles d’IA sur Kubernetes.",
          "I automate the deployment of applications and AI models on Kubernetes.",
        )}</p>
      </section>

      <FeaturedProjects locale={locale} />

      <section className="home-experience" id="experience">
        <p>{t("Expérience chez Devoteam · Cloud & DevOps 2026", "Experience at Devoteam · Cloud & DevOps 2026")}</p>
        <Link className="text-link" href={`${prefix}/profile`}>{t("Mon parcours", "My background")}<ArrowUpRight aria-hidden="true" /></Link>
      </section>

      <aside className="contact" id="contact" aria-label="Contact">
        <div>
          <h2><MapPin aria-hidden="true" /> Rouen, France</h2>
          <p className="contact-note">{t("Stage de fin d’études · 6 mois dès mars 2027", "Final-year internship · 6 months from March 2027")}</p>
        </div>
        <div className="contact-links">
          <a href={`mailto:${siteConfig.email}`}><EnvelopeSimple aria-hidden="true" />{siteConfig.email}</a>
          <a href={`tel:${siteConfig.phone}`} aria-label={`${t("Appeler Farah au", "Call Farah at")} ${siteConfig.phoneDisplay}`}><Phone aria-hidden="true" />{siteConfig.phoneDisplay}</a>
          <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinLogo aria-hidden="true" /> LinkedIn</a>
          <a href={siteConfig.github} target="_blank" rel="noopener noreferrer"><GithubLogo aria-hidden="true" /> GitHub</a>
        </div>
      </aside>
    </main>
    <footer className="footer"><p>© 2026 Farah Ben Harb</p><a className="text-link" href="#top">{t("Haut de page", "Back to top")}</a></footer>
  </div>;
}
