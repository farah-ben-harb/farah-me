"use client";

import { ArrowLeft, ArrowRight, ArrowsOut, X } from "@phosphor-icons/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { tr, type Locale } from "@/lib/portfolio-copy";
import type { ProjectMedia } from "@/lib/project-media";

export function ProjectGallery({ captures, locale }: { captures: NonNullable<ProjectMedia["captures"]>; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const capture = captures[index];
  const caption = tr(locale, capture.caption);
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const enlarge = t("Agrandir", "Enlarge");

  function move(step: number) {
    setZoomed(false);
    setIndex(current => (current + step + captures.length) % captures.length);
  }

  function openViewer() {
    dialog.current?.showModal();
  }

  return (
    <figure className="project-media">
      <div className="gallery-stage">
        <button className="project-media-frame" type="button" onClick={openViewer}
          aria-label={`${enlarge} · ${tr(locale, capture.title)}`}>
          <Image src={capture.src} alt={caption} fill unoptimized />
        </button>
        {captures.length > 1 && (
          <div className="gallery-thumbnails" role="group" aria-label={t("Choisir une vue", "Select a view")}>
            {captures.map((item, position) => (
              <button key={item.src} type="button" aria-pressed={position === index} onClick={() => setIndex(position)}>
                <Image src={item.src} alt="" width={192} height={120} unoptimized />
                {tr(locale, item.title)}
              </button>
            ))}
          </div>
        )}
      </div>
      <figcaption>
        <span aria-live="polite">{caption}</span>
        <button className="gallery-enlarge" type="button" onClick={openViewer}>
          <ArrowsOut aria-hidden="true" />{enlarge}
        </button>
      </figcaption>
      <dialog ref={dialog} onClose={() => setZoomed(false)} className="gallery-dialog" aria-label={t("Visuels du projet", "Project previews")}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="gallery-view">
          <button type="button" className="gallery-close" aria-label={t("Fermer", "Close")} onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </button>
          <div className="gallery-image">
            <button type="button" aria-pressed={zoomed} aria-label={t("Zoom sur la capture", "Zoom into screenshot")}
              onClick={() => setZoomed(value => !value)}>
              <Image src={capture.src} alt={caption} fill unoptimized />
            </button>
          </div>
          <div className="gallery-footer">
            <span aria-live="polite">{caption}</span>
            <div className="gallery-controls">
              <button type="button" className="gallery-zoom" onClick={() => setZoomed(value => !value)}>
                {zoomed ? t("Réduire", "Zoom out") : t("Zoom", "Zoom in")}
              </button>
              <button type="button" aria-label={t("Visuel précédent", "Previous preview")} onClick={() => move(-1)}>
                <ArrowLeft aria-hidden="true" />
              </button>
              <span>{index + 1} / {captures.length}</span>
              <button type="button" aria-label={t("Visuel suivant", "Next preview")} onClick={() => move(1)}>
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </figure>
  );
}
