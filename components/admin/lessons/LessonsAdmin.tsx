"use client";

import { useState } from "react";
import PageHeader, { PageBody } from "@/components/admin/layout/PageHeader";
import CatalogoAdmin from "./CatalogoAdmin";
import LessonsStats from "./LessonsStats";

// Formaciones interactivas: organizar rutas y estaciones, y ver quiénes las completaron
export default function LessonsAdmin() {
  const [tab, setTab] = useState<"catalogo" | "avance">("catalogo");
  return (
    <>
      <PageHeader
        title="Formaciones interactivas"
        description="Las formaciones de la web que se viven tocando, jugando y rezando: organízalas por eje y ruta, y mira quiénes las completaron."
        breadcrumbs={[{ label: "Formaciones interactivas" }]}
      />
      <PageBody>
        <div className="mb-6 inline-flex rounded-full bg-slate-100 p-1" role="tablist">
          {(
            [
              ["catalogo", "Rutas y estaciones"],
              ["avance", "Quiénes las completaron"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${tab === id ? "bg-white text-jmv-blue shadow" : "text-slate-600 hover:text-slate-900"}`}
            >
              {label}
            </button>
          ))}
        </div>
        {tab === "catalogo" ? <CatalogoAdmin /> : <LessonsStats />}
      </PageBody>
    </>
  );
}
