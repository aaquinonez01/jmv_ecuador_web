"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import LoadingSpinner from "@/components/admin/ui/LoadingSpinner";
import PageHeader, { PageBody } from "@/components/admin/layout/PageHeader";
import { getLessonStatsAPI, listLessonsAPI, type LessonStats } from "@/lib/formaciones/api";

const fmt = (iso: string) =>
  new Intl.DateTimeFormat("es-EC", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Guayaquil" }).format(new Date(iso));

// Quiénes completaron cada formación interactiva de la web, por comunidad
export default function LessonsStats() {
  const [lessons, setLessons] = useState<{ slug: string; title: string }[]>([]);
  const [slug, setSlug] = useState<string | null>(null);
  const [stats, setStats] = useState<LessonStats | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    listLessonsAPI()
      .then((l) => {
        setLessons(l);
        setSlug(l[0]?.slug ?? null);
      })
      .catch(() => setError("No se pudieron cargar las formaciones."));
  }, []);

  useEffect(() => {
    if (!slug) return;
    setStats(null);
    getLessonStatsAPI(slug)
      .then(setStats)
      .catch(() => setError("No se pudo cargar el avance."));
  }, [slug]);

  const max = Math.max(1, ...(stats?.comunidades.map((c) => c.n) ?? [1]));

  return (
    <>
      <PageHeader
        title="Formaciones interactivas"
        description="Las formaciones de la web que se viven tocando, jugando y rezando. Aquí ves quiénes las completaron."
        breadcrumbs={[{ label: "Formaciones interactivas" }]}
      />
      <PageBody>
        {error && <p className="rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
        <div className="flex flex-wrap gap-2">
          {lessons.map((l) => (
            <button
              key={l.slug}
              type="button"
              onClick={() => setSlug(l.slug)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${slug === l.slug ? "bg-jmv-blue text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
            >
              {l.title}
            </button>
          ))}
        </div>
        {slug && !stats && !error && (
          <div className="py-16">
            <LoadingSpinner />
          </div>
        )}
        {stats && (
          <div className="mt-6 space-y-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">La completaron</p>
                <p className="text-3xl font-bold text-jmv-blue">{stats.total}</p>
              </div>
              <Link
                href={`/formacion/${stats.slug}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-jmv-blue hover:underline"
              >
                Abrir la formación <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <h2 className="font-semibold text-slate-800">Por comunidad</h2>
              {stats.comunidades.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500">Todavía nadie la ha completado.</p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {stats.comunidades.map((c) => (
                    <li key={c.comunidad ?? "-"} className="grid grid-cols-[minmax(0,12rem)_1fr_2.5rem] items-center gap-3 text-sm">
                      <span className="truncate text-slate-700">{c.comunidad ?? "Sin comunidad"}</span>
                      <span className="h-3 overflow-hidden rounded-full bg-slate-100">
                        <span className="block h-full rounded-full bg-jmv-blue" style={{ width: `${(c.n / max) * 100}%` }} />
                      </span>
                      <span className="text-right font-semibold text-slate-800">{c.n}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-3">Nombre</th>
                    <th className="p-3">Comunidad</th>
                    <th className="p-3">«¿Fiel o herejía?»</th>
                    <th className="p-3">Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.people.map((p, i) => (
                    <tr key={`${p.email}-${i}`} className="border-t border-slate-100">
                      <td className="p-3">
                        <span className="font-medium text-slate-800">{p.fullName ?? "—"}</span>
                        <span className="block text-xs text-slate-400">{p.email}</span>
                      </td>
                      <td className="p-3 text-slate-600">{p.comunidad ?? "—"}</td>
                      <td className="p-3 text-slate-600">{p.total ? `${p.score}/${p.total}` : "—"}</td>
                      <td className="p-3 text-slate-500">{fmt(p.completedAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        )}
      </PageBody>
    </>
  );
}
