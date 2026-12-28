"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { tr, type Locale } from "@/lib/portfolio-copy";

type Preview = {
  name: string;
  href: string;
  category: string;
  summary: string;
  flow: string[];
};

export function ProjectExplorer({ projects, locale }: { projects: Preview[]; locale: Locale }) {
  const [selected, setSelected] = useState(0);
  const project = projects[selected];

  return (
    <section className="home-work" id="projects" aria-labelledby="projects-title">
      <div className="project-menu">
        <h2 id="projects-title">{tr(locale, ["Mes projets", "My projects"])}</h2>
        <ul className="home-project-list">
          {projects.map(({ name, href }, index) => (
            <li key={href}>
              <button type="button" aria-pressed={index === selected} aria-controls="project-preview"
                onClick={() => setSelected(index)}>
                {name}<ArrowRight aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <Link className="text-link" href={locale === "fr" ? "/projects" : "/en/projects"}>
          {tr(locale, ["Tous les projets", "All projects"])}<ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div id="project-preview" aria-live="polite" aria-atomic="true">
        <article className="project-preview" data-project={selected} key={project.href}>
          <p className="preview-category">{project.category}</p>
          <h3>{project.name}</h3>
          <p className="preview-summary">{project.summary}</p>
          <ol className="preview-flow" aria-label={tr(locale, ["Architecture", "Architecture"])}>
            {project.flow.map((step, index) => (
              <li key={step}>
                {step}{index < project.flow.length - 1 && <ArrowRight aria-hidden="true" />}
              </li>
            ))}
          </ol>
          <Link className="action action-primary" href={project.href} prefetch={false}>
            {tr(locale, ["Voir la fiche", "View project"])}<ArrowUpRight aria-hidden="true" />
          </Link>
        </article>
      </div>
    </section>
  );
}
