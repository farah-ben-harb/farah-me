"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { tr, type Locale } from "@/lib/portfolio-copy";

type Project = { name: string; href: string; tools: string };

export function ProjectTerminal({ locale, projects }: { locale: Locale; projects: Project[] }) {
  const [highlighted, setHighlighted] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  function navigate(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowUp: (index - 1 + projects.length) % projects.length,
      ArrowDown: (index + 1) % projects.length,
      Home: 0,
      End: projects.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    list.current?.querySelectorAll("a")[next]?.focus();
  }

  return (
    <nav className="project-terminal" aria-label={tr(locale, ["Projets à découvrir", "Featured projects"])}>
      <div className="terminal-bar">
        <span className="terminal-lights" aria-hidden="true" />
        ~/portfolio
      </div>
      <div className="terminal-body">
        <p className="terminal-line"><span aria-hidden="true">$</span> ls {tr(locale, ["projets", "projects"])}</p>
        <ol ref={list} onMouseLeave={() => {
          if (!list.current?.contains(document.activeElement)) setHighlighted(0);
        }}>
          {projects.map(({ name, href, tools }, index) => (
            <li key={href}>
              <Link href={href} prefetch={false} aria-label={`${name} · ${tools}`}
                className={index === highlighted ? "is-active" : undefined}
                onMouseEnter={() => setHighlighted(index)} onFocus={() => setHighlighted(index)}
                onKeyDown={event => navigate(event, index)}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {name}
              </Link>
            </li>
          ))}
        </ol>
        <p className="terminal-line terminal-preview" aria-hidden="true">
          <span>$</span> {projects[highlighted].tools} <span className="terminal-cursor" />
        </p>
      </div>
    </nav>
  );
}
