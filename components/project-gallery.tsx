"use client";

import { ArrowLeft, ArrowRight, ArrowsOut, X } from "@phosphor-icons/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { tr, type Locale } from "@/lib/portfolio-copy";
import type { ProjectMedia } from "@/lib/project-media";

export function ProjectGallery({ media, locale }: { media: ProjectMedia; locale: Locale }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const { captures } = media;
  const video = index === 0 ? media.video : undefined;
  const capture = captures[index];
  const caption = tr(locale, capture.caption);
  const t = (fr: string, en: string) => tr(locale, [fr, en]);
  const enlarge = t("Agrandir la capture", "Enlarge screenshot");

  function move(step: number) {
    setIndex(current => (current + step + captures.length) % captures.length);
  }

  const controls = captures.length > 1 && (
    <div className="gallery-controls">
      <button type="button" aria-label={t("Capture précédente", "Previous screenshot")} onClick={() => move(-1)}>
        <ArrowLeft aria-hidden="true" />
      </button>
      <span>{index + 1} / {captures.length}</span>
      <button type="button" aria-label={t("Capture suivante", "Next screenshot")} onClick={() => move(1)}>
        <ArrowRight aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <figure className="project-media">
      {video ? (
        <video controls playsInline muted preload="metadata" src={video} poster={capture.src} aria-label={caption} />
      ) : (
        <button className="project-media-frame" type="button" aria-label={enlarge} onClick={() => dialog.current?.showModal()}>
          <Image src={capture.src} alt={caption} fill unoptimized />
          <ArrowsOut aria-hidden="true" />
        </button>
      )}
      <figcaption>
        <span aria-live="polite">{caption}</span>
        {controls}
      </figcaption>
      {!video && (
        <dialog ref={dialog} className="gallery-dialog" aria-label={t("Captures du projet", "Project screenshots")}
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
              <Image src={capture.src} alt={caption} fill unoptimized />
            </div>
            <div className="gallery-footer"><span aria-live="polite">{caption}</span>{controls}</div>
          </div>
        </dialog>
      )}
    </figure>
  );
}
