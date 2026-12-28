import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight, ChartLineUp, Cloud, EnvelopeSimple, FileText,
  GithubLogo, LinkedinLogo, MapPin, Phone, SoccerBall, Stack,
} from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "./site-header";
import { tr, type Locale } from "@/lib/portfolio-copy";
import { findCaseStudy, projectPath } from "@/lib/project-details";
import { siteConfig } from "@/lib/site";
import platformArt from "@/public/project-media/cloud-platform.webp";

const selectedProjects = [
  {
    slug: "devorecruiter",
    icon: Cloud,
    summary: [
      "Un assistant qui répond aux questions des recruteurs à partir de leurs documents.",
      "A recruiting assistant that finds answers in hiring documents.",
    ],
  },
  {
    slug: "crm-intelligence-mlops",
    icon: ChartLineUp,
    summary: [
      "Un modèle qui classe des profils techniques synthétiques, testé sur AWS.",
      "A model that classifies synthetic technical profiles, tested on AWS.",
    ],
  },
  {
    slug: "footballmatch-ai-platform-mlops",
    icon: SoccerBall,
    summary: [
      "Une API qui suit les joueurs et le ballon dans une vidéo de match.",
      "An API that tracks players and the ball in match footage.",
    ],
  },
  {
    slug: "k8s-cluster-automation",
    icon: Stack,
    title: ["OpenStack & Kubernetes", "OpenStack & Kubernetes"],
    summary: [
      "Un cloud privé où Ansible automatise la configuration d’un cluster Kubernetes.",
      "A private cloud lab where Ansible automates Kubernetes cluster setup.",
    ],
  },
] as const;

export function Portfolio({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const prefix = locale === "fr" ? "" : "/en";
  const cloudResume = `/resumes/farah-ben-harb-cloud-engineering-${locale}.pdf`;
  const resumeLabel = t("Ouvrir mon CV Cloud (PDF, nouvel onglet)", "Open my Cloud resume (PDF, new tab)");
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Person", name: siteConfig.name,
    url: siteConfig.url, jobTitle: t("Élève-ingénieure Cloud & DevSecOps", "Cloud & DevSecOps engineering student"),
    sameAs: [siteConfig.github, siteConfig.linkedin],
  };

  return <div className="shell" id="top">
    <a className="skip-link" href="#content">{t("Aller au contenu", "Skip to content")}</a>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
    <SiteHeader locale={locale} current="home" />
    <main id="content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{t("Élève-ingénieure à ESPRIT", "Engineering student at ESPRIT")}</p>
          <h1 id="hero-title">Farah Ben Harb<span>Cloud & DevSecOps</span></h1>
          <p className="hero-intro">{t(
            "J’automatise le déploiement d’applications et de modèles d’IA sur Kubernetes.",
            "I automate the deployment of applications and AI models on Kubernetes.",
          )}</p>
          <div className="hero-actions actions">
            <Link className="action action-primary" href={`${prefix}/projects`}>{t("Voir mes projets", "Explore projects")}<ArrowUpRight aria-hidden="true" /></Link>
            <a className="icon-link resume-link" id="resumes" href={cloudResume} hrefLang={locale} type="application/pdf" target="_blank" rel="noopener noreferrer" aria-label={resumeLabel} title={resumeLabel}>
              <FileText aria-hidden="true" /><span aria-hidden="true">{t("Mon CV", "Resume")}</span>
            </a>
          </div>
        </div>
        <Image className="hero-art" src={platformArt} alt="" sizes="(max-width: 672px) 80vw, (max-width: 896px) 360px, 480px" fetchPriority="high" />
        <aside className="hero-contact" id="contact" aria-label="Contact">
          <div>
            <h2><MapPin aria-hidden="true" /> Rouen, France</h2>
            <p className="hero-contact-note">{t("Stage de fin d’études · 6 mois dès mars 2027", "Final-year internship · 6 months from March 2027")}</p>
          </div>
          <div className="hero-contact-links">
            <a href={`mailto:${siteConfig.email}`}><EnvelopeSimple aria-hidden="true" />{siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone}`} aria-label={`${t("Appeler Farah au", "Call Farah at")} ${siteConfig.phoneDisplay}`}><Phone aria-hidden="true" />{siteConfig.phoneDisplay}</a>
            <a href={siteConfig.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinLogo aria-hidden="true" /> LinkedIn</a>
            <a href={siteConfig.github} target="_blank" rel="noopener noreferrer"><GithubLogo aria-hidden="true" /> GitHub</a>
          </div>
        </aside>
      </section>

      <section className="section home-work" id="projects">
        <div className="home-section-heading">
          <h2>{t("Projets phares", "Featured projects")}</h2>
          <Link className="text-link" href={`${prefix}/projects`}>{t("Tous les projets", "All projects")}<ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <ul className="home-project-list">{selectedProjects.map((entry) => {
          const project = findCaseStudy(entry.slug)!;
          const Icon = entry.icon;
          return <li key={entry.slug}>
            <Link href={projectPath(locale, entry.slug)} prefetch={false}>
              <Icon className="project-icon" aria-hidden="true" />
              <h3>{"title" in entry ? tr(locale, entry.title) : project.name}</h3>
              <p>{tr(locale, entry.summary)}</p>
              <ArrowUpRight className="project-arrow" aria-hidden="true" />
            </Link>
          </li>;
        })}</ul>
      </section>

      <section className="home-experience" id="experience">
        <h2>{t("Chez Devoteam", "At Devoteam")}</h2>
        <p>{t(
          "J’ai automatisé les déploiements sur Azure et relié Claude Desktop à Kubernetes pour faciliter le diagnostic des incidents.",
          "I automated deployments on Azure and connected Claude Desktop to Kubernetes tools to help diagnose incidents.",
        )}</p>
        <Link className="text-link" href={`${prefix}/profile`}>{t("Mon parcours", "My background")}<ArrowUpRight aria-hidden="true" /></Link>
      </section>
    </main>
    <footer className="footer"><p>© 2026 Farah Ben Harb</p><a className="text-link" href="#top">{t("Haut de page", "Back to top")}</a></footer>
  </div>;
}
