import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight, ArrowUpRight, EnvelopeSimple, FileText,
  GithubLogo, LinkedinLogo, MapPin, Phone,
} from "@phosphor-icons/react/dist/ssr";
import { SiteHeader } from "./site-header";
import { TechStack } from "./tech-stack";
import { experience, tr, type Locale } from "@/lib/portfolio-copy";
import { findCaseStudy, projectPath } from "@/lib/project-details";
import { siteConfig } from "@/lib/site";
import platformArt from "@/public/project-media/cloud-platform.webp";

const selectedProjects = [
  {
    slug: "devorecruiter",
    focus: ["Cloud & DevSecOps", "Cloud & DevSecOps"],
    summary: [
      "Un assistant de recrutement qui cite ses sources. J’ai automatisé la livraison sur K3s et intégré un serveur MCP pour diagnostiquer le cluster.",
      "A recruiting assistant that cites its sources. I automated delivery to K3s and integrated an MCP server for cluster diagnostics.",
    ],
    tools: ["Azure", "K3s", "Argo CD", "MCP"],
  },
  {
    slug: "crm-intelligence-mlops",
    focus: ["MLOps & AWS", "MLOps & AWS"],
    summary: [
      "Un modèle de classification de profils synthétiques. Kubeflow contrôle sa qualité avant l’enregistrement dans MLflow et le test sur une instance EC2.",
      "A classifier for synthetic profiles. Kubeflow checks model quality before registration in MLflow and a canary test on EC2.",
    ],
    tools: ["Kubeflow Pipelines", "MLflow", "AWS", "Terraform"],
  },
  {
    slug: "footballmatch-ai-platform-mlops",
    focus: ["Vision par ordinateur", "Computer vision"],
    summary: [
      "Une API qui transforme une vidéo de match en séquences annotées. YOLO11 détecte les joueurs et le ballon, puis ByteTrack suit leurs déplacements.",
      "An API that turns match footage into annotated video. YOLO11 detects players and the ball, and ByteTrack follows their movements.",
    ],
    tools: ["FastAPI", "YOLO11", "ByteTrack", "MLflow"],
  },
  {
    slug: "k8s-cluster-automation",
    focus: ["Cloud privé & SRE", "Private cloud & SRE"],
    title: ["OpenStack & Kubernetes", "OpenStack & Kubernetes"],
    summary: [
      "Un laboratoire cloud privé. Heat décrit les réseaux et les volumes, Ansible configure Kubernetes et Prometheus collecte les métriques des pods.",
      "A private cloud lab. Heat defines networks and storage, Ansible configures Kubernetes and Prometheus collects pod metrics.",
    ],
    tools: ["OpenStack", "Heat", "Ansible", "Prometheus"],
    companion: "openstack-heat-infrastructure",
  },
] as const;

export function Portfolio({ locale }: { locale: Locale }) {
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const prefix = locale === "fr" ? "" : "/en";
  const cloudResume = `/resumes/farah-ben-harb-cloud-engineering-${locale}.pdf`;
  const resumeLabel = t("Ouvrir mon CV Cloud (PDF, nouvel onglet)", "Open my Cloud resume (PDF, new tab)");
  const devoteam = experience[0];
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
          <p className="eyebrow"><MapPin aria-hidden="true" /> Rouen, France</p>
          <h1 id="hero-title">Farah Ben Harb<span>Cloud & DevSecOps</span></h1>
          <p className="hero-intro">{t(
            "Élève-ingénieure en dernière année à ESPRIT, je sécurise les déploiements Kubernetes et j’automatise la mise en service de modèles d’IA.",
            "I’m a final-year computer engineering student at ESPRIT. I secure Kubernetes deployments and automate the delivery of AI models.",
          )}</p>
          <div className="hero-actions actions">
            <Link className="action action-primary" href={`${prefix}/projects`}>{t("Voir mes projets", "Explore projects")}<ArrowUpRight aria-hidden="true" /></Link>
            <Link className="action action-outline hero-contact-link" href={`${prefix}/profile`}>{t("Mon parcours", "My profile")}<ArrowDownRight aria-hidden="true" /></Link>
            <a className="icon-link resume-link" id="resumes" href={cloudResume} hrefLang={locale} type="application/pdf" target="_blank" rel="noopener noreferrer" aria-label={resumeLabel} title={resumeLabel}>
              <FileText aria-hidden="true" /><span aria-hidden="true">{t("CV", "Resume")}</span>
            </a>
          </div>
        </div>
        <Image className="hero-art" src={platformArt} alt="" sizes="(max-width: 672px) 80vw, (max-width: 896px) 360px, 480px" fetchPriority="high" />
        <aside className="hero-contact" id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">{t("Échangeons.", "Let’s talk.")}</h2>
            <p className="hero-contact-note">{t("Stage de fin d’études · 6 mois dès mars 2027", "Final-year internship · 6 months from March 2027")}</p>
          </div>
          <div className="hero-contact-links">
            <a href={`mailto:${siteConfig.email}`}><EnvelopeSimple aria-hidden="true" />{siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone}`} aria-label={`${t("Appeler Farah au", "Call Farah at")} ${siteConfig.phoneDisplay}`}><Phone aria-hidden="true" />{siteConfig.phoneDisplay}</a>
          </div>
          <div className="hero-contact-socials">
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
          return <li key={entry.slug}>
            <p className="project-focus-label">{tr(locale, entry.focus)}</p>
            <h3>
              <Link href={projectPath(locale, entry.slug)} prefetch={false}>
                {"title" in entry ? tr(locale, entry.title) : project.name}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </h3>
            <p className="home-project-summary">{tr(locale, entry.summary)}</p>
            <TechStack tools={entry.tools} />
            {project.liveDemo && <a className="text-link home-project-resource" href={project.liveDemo}>{t("Tester l’API", "Try the API")}<ArrowUpRight aria-hidden="true" /></a>}
            {"companion" in entry && <Link className="text-link home-project-resource" href={projectPath(locale, entry.companion)} prefetch={false}>{t("Infrastructure OpenStack", "OpenStack infrastructure")}<ArrowUpRight aria-hidden="true" /></Link>}
          </li>;
        })}</ul>
      </section>

      <section className="section home-profile" id="experience">
        <div className="home-section-heading">
          <h2>{t("Expérience", "Experience")}</h2>
          <Link className="text-link" href={`${prefix}/profile`}>{t("Voir mon parcours", "View my profile")}<ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="home-profile-grid">
          <div>
            <p className="eyebrow">{tr(locale, devoteam.period)}</p>
            <h3>{devoteam.company}</h3>
            <p className="role">{tr(locale, devoteam.role)}</p>
          </div>
          <div>
            <p className="experience-summary">{tr(locale, devoteam.summary)}</p>
            <TechStack tools={devoteam.tools} />
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><p>© 2026 Farah Ben Harb</p><Link className="text-link" href={`${prefix}/profile#education`}>{t("Formation & certifications", "Education & credentials")}<ArrowUpRight aria-hidden="true" /></Link></footer>
  </div>;
}
