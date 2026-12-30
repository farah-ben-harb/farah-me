"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import Link from "next/link";
import type { KeyboardEvent } from "react";
import { tr, type Locale } from "@/lib/portfolio-copy";

type Project = { name: string; href: string };

export function ProjectTerminal({ locale, projects }: { locale: Locale; projects: Project[] }) {
  function navigate(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const step = event.key === "ArrowUp" ? -1 : 1;
    const next = (index + step + projects.length) % projects.length;
    event.currentTarget.closest("ol")?.querySelectorAll("a")[next]?.focus();
  }

  return (
    <nav className="project-terminal" aria-label={tr(locale, ["Projets à découvrir", "Featured projects"])}>
      <div className="terminal-bar">
        <span className="terminal-lights" aria-hidden="true" />
        farah@portfolio
      </div>
      <div className="terminal-body">
        <p className="terminal-line" aria-hidden="true">
          <span>$</span> ls {tr(locale, ["projets", "projects"])}
        </p>
        <ol>
          {projects.map(({ name, href }, index) => (
            <li key={href}>
              <Link href={href} prefetch={false} onKeyDown={event => navigate(event, index)}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {name}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
        <p className="terminal-line" aria-hidden="true">
          <span>$</span> <span className="terminal-cursor" />
        </p>
      </div>
    </nav>
  );
}
