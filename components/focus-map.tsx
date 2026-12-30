"use client";

import Image from "next/image";
import { useState } from "react";
import { tr, type Locale } from "@/lib/portfolio-copy";
import lab from "@/public/project-media/cloud-lab.webp";

const domains = [
  { title: "Cloud", tools: "Azure · Terraform · Kubernetes" },
  { title: "DevSecOps", tools: "GitHub Actions · Trivy · Argo CD" },
  { title: "MLOps", tools: "Kubeflow · MLflow · FastAPI" },
];

export function FocusMap({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  return (
    <div className="focus-map" data-domain={active}>
      <div className="lab-scene">
        <Image src={lab} priority sizes="(max-width: 720px) 85vw, 520px"
          alt={tr(locale, ["Une station cloud miniature avec deux serveurs et une puce d’IA", "A miniature cloud station with two servers and an AI chip"])} />
        <div className="focus-controls" role="group" aria-label={tr(locale, ["Mes spécialités", "My specialities"])}>
          {domains.map(({ title }, index) => (
            <button key={title} type="button" aria-pressed={active === index} aria-controls="focus-tools"
              onClick={() => setActive(index)}>{title}</button>
          ))}
        </div>
      </div>
      <p id="focus-tools" aria-live="polite">{domains[active].tools}</p>
    </div>
  );
}
