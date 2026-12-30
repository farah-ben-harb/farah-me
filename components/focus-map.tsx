"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowsOut, X } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { tr, type Locale } from "@/lib/portfolio-copy";
import computer from "@/public/project-media/retro-computer.webp";

type Project = { name: string; tools: string; href: string; description: string };

export function FocusMap({ locale, projects }: { locale: Locale; projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const project = projects[index];
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const label = t("Projets à l’écran", "Projects on screen");

  function move(direction: number) {
    setIndex(current => (current + direction + projects.length) % projects.length);
  }

  function screen(expanded: boolean) {
    const toggle = expanded ? t("Fermer", "Close") : t("Agrandir l’écran", "Enlarge screen");
    return (
      <div className="computer-screen" role="group" aria-label={label}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
        <div className="screen-bar">
          <span>{t("Projets", "Projects")} · {index + 1} / {projects.length}</span>
          <button type="button" aria-label={toggle} title={toggle}
            onClick={() => expanded ? dialog.current?.close() : dialog.current?.showModal()}>
            {expanded ? <X aria-hidden="true" /> : <ArrowsOut aria-hidden="true" />}
          </button>
        </div>
        <div className="screen-content" aria-live="polite" aria-atomic="true">
          <p className="screen-title">{project.name}</p>
          <p className="screen-tools">{project.tools}</p>
          {expanded && <p className="screen-description">{project.description}</p>}
        </div>
        <div className="screen-controls">
          <button type="button" aria-label={t("Projet précédent", "Previous project")} onClick={() => move(-1)}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <Link href={project.href} prefetch={false}>
            {t("Voir le projet", "View project")}<ArrowUpRight aria-hidden="true" />
          </Link>
          <button type="button" aria-label={t("Projet suivant", "Next project")} onClick={() => move(1)}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="focus-map">
      <div className="computer">
        <Image src={computer} alt="" preload sizes="(max-width: 672px) 90vw, 520px" />
        {screen(false)}
      </div>
      <dialog ref={dialog} className="project-monitor" aria-label={label}>
        {screen(true)}
      </dialog>
    </div>
  );
}
