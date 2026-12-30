import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { tr, type Locale } from "@/lib/portfolio-copy";

export function SiteHeader({ locale, current }: { locale: Locale; current: "home" | "projects" | "profile" }) {
  const prefix = locale === "fr" ? "" : "/en";
  const localized = (language: Locale) => `${language === "fr" ? "" : "/en"}${current === "home" ? "/" : `/${current}`}`;
  const links = current === "home" ? [
    { id: "projects", href: "#projects", label: tr(locale, ["Projets", "Projects"]) },
    { id: "skills", href: "#skills", label: tr(locale, ["Compétences", "Skills"]) },
    { id: "profile", href: "#education", label: tr(locale, ["Parcours", "Journey"]) },
    { id: "certifications", href: "#certifications", label: tr(locale, ["Certifications", "Certificates"]) },
    { id: "contact", href: "#contact", label: "Contact" },
  ] : [
    { id: "projects", href: `${prefix}/projects`, label: tr(locale, ["Projets", "Projects"]) },
    { id: "profile", href: `${prefix}/profile`, label: tr(locale, ["Parcours", "Profile"]) },
    { id: "contact", href: `${prefix}/#contact`, label: "Contact" },
  ];

  return (
    <header className="site-header">
      <Link className="wordmark" href={`${prefix}/`} aria-label="Farah Ben Harb">
        {current === "home" ? <><span aria-hidden="true">&gt;_</span>farah</> : "Farah Ben Harb"}
      </Link>
      <nav className="nav-links" aria-label={tr(locale, ["Navigation principale", "Main navigation"])}>
        {current !== "home" && <Link href={`${prefix}/`}>{tr(locale, ["Accueil", "Home"])}</Link>}
        {links.map(({ id, href, label }) => (
          <Link key={href} href={href} aria-current={id === current ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
      <a className="resume-link" id="resumes" href={`/resumes/farah-ben-harb-cloud-engineering-${locale}.pdf`}
        hrefLang={locale} type="application/pdf" target="_blank" rel="noopener noreferrer"
        aria-label={tr(locale, ["Ouvrir mon CV Cloud (PDF, nouvel onglet)", "Open my Cloud resume (PDF, new tab)"])}>
        {tr(locale, ["Mon CV", "Resume"])}<ArrowUpRight aria-hidden="true" />
      </a>
      <nav className="language-nav" aria-label={tr(locale, ["Langue", "Language"])}>
        <ThemeToggle locale={locale} />
        <Link aria-current={locale === "fr" ? "page" : undefined} aria-label="Français" href={localized("fr")} hrefLang="fr" lang="fr">FR</Link>
        <Link aria-current={locale === "en" ? "page" : undefined} aria-label="English" href={localized("en")} hrefLang="en" lang="en">EN</Link>
      </nav>
    </header>
  );
}
