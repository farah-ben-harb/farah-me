"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { tr, type Locale } from "@/lib/portfolio-copy";

type Project = { name: string; href: string; tools: string };
const pageSize = 6;

export function ProjectTerminal({ locale, projects }: { locale: Locale; projects: Project[] }) {
  const [page, setPage] = useState(0);
  const [highlighted, setHighlighted] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const pageCount = Math.ceil(projects.length / pageSize);
  const start = page * pageSize;
  const visible = projects.slice(start, start + pageSize);
  const label = (fr: string, en: string) => tr(locale, [fr, en]);

  function changePage(step: number) {
    setPage(current => (current + step + pageCount) % pageCount);
    setHighlighted(0);
  }

  function navigate(event: KeyboardEvent<HTMLAnchorElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowUp: (index - 1 + visible.length) % visible.length,
      ArrowDown: (index + 1) % visible.length,
      Home: 0,
      End: visible.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    list.current?.querySelectorAll("a")[next]?.focus();
  }

  return (
    <nav className="project-terminal" aria-label={label("Explorer les projets", "Explore projects")}>
      <div className="terminal-bar">
        <span className="terminal-lights" aria-hidden="true" />
        farah@portfolio
      </div>
      <div className="terminal-body">
        <div className="terminal-command">
          <p className="terminal-line"><span aria-hidden="true">$</span> ls {label("projets", "projects")}</p>
          <div className="terminal-pages">
            <button type="button" onClick={() => changePage(-1)} aria-label={label("Projets précédents", "Previous projects")}>
              <ArrowLeft aria-hidden="true" />
            </button>
            <span aria-live="polite">{start + 1}–{start + visible.length} / {projects.length}</span>
            <button type="button" onClick={() => changePage(1)} aria-label={label("Projets suivants", "Next projects")}>
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
        <ol ref={list} start={start + 1} onMouseLeave={() => {
          if (!list.current?.contains(document.activeElement)) setHighlighted(0);
        }}>
          {visible.map(({ name, href, tools }, index) => (
            <li key={href}>
              <Link href={href} prefetch={false} aria-label={`${name} · ${tools}`}
                className={index === highlighted ? "is-active" : undefined}
                onMouseEnter={() => setHighlighted(index)} onFocus={() => setHighlighted(index)}
                onKeyDown={event => navigate(event, index)}>
                <span aria-hidden="true">{String(start + index + 1).padStart(2, "0")}</span>
                {name}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
        <p className="terminal-line terminal-preview" aria-hidden="true">
          <span>$</span> {visible[highlighted].tools} <span className="terminal-cursor" />
        </p>
      </div>
    </nav>
  );
}
