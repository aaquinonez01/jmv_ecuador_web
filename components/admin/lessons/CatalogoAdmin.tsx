"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUp, CheckCircle2, ExternalLink, Pencil, Plus, Trash2, TriangleAlert } from "lucide-react";
import Button from "@/components/admin/ui/Button";
import ConfirmDialog from "@/components/admin/ui/ConfirmDialog";
import InputField from "@/components/admin/ui/InputField";
import LoadingSpinner from "@/components/admin/ui/LoadingSpinner";
import Modal from "@/components/admin/ui/Modal";
import SelectField from "@/components/admin/ui/SelectField";
import TextareaField from "@/components/admin/ui/TextareaField";
import { EJES, PROGRAMADAS, PUNTOS_POR_FORMACION, ejeDe, hrefFormacion, hrefRuta, type EstadoEstacion } from "@/components/formaciones/catalogo";
import { errorMessage } from "@/lib/fiestas/api";
import {
  createFormacionAPI,
  createRutaAPI,
  deleteFormacionAPI,
  deleteRutaAPI,
  getCatalogoAdminAPI,
  updateFormacionAPI,
  updateRutaAPI,
  type FormacionAdmin,
  type FormacionInput,
  type RutaAdmin,
  type RutaInput,
} from "@/lib/formaciones/api";
import { useToast } from "@/lib/hooks/useToast";

// Admin de las formaciones interactivas: rutas (cada una en uno de los 5 ejes) y sus estaciones.
// El contenido interactivo de cada formación está en la web; aquí se organiza: a qué ruta va,
// en qué orden, sus textos de presentación y su estado (borrador, próximamente, publicada).

const ESTADOS: { id: EstadoEstacion; name: string }[] = [
  { id: "borrador", name: "Borrador (no se ve)" },
  { id: "pronto", name: "Próximamente (se ve con candado)" },
  { id: "publicada", name: "Publicada (se puede vivir)" },
];

const ESTADO_STYLE: Record<EstadoEstacion, string> = {
  borrador: "bg-slate-100 text-slate-600",
  pronto: "bg-amber-100 text-amber-800",
  publicada: "bg-emerald-100 text-emerald-800",
};

const programada = (slug: string) => slug in PROGRAMADAS;

const RUTA_VACIA: RutaInput = { slug: "", axis: "mariano", name: "", motto: "", subtitle: "", description: "", stationWord: "Estación", displayOrder: 0, published: false };
const FORMACION_VACIA: FormacionInput = {
  slug: "",
  routeId: null,
  displayOrder: 0,
  title: "",
  keyword: "",
  label: "",
  note: "",
  feast: "",
  hook: "",
  includes: [],
  emoji: "",
  status: "borrador",
  points: null,
};

// Los textos vacíos se guardan como null
const limpia = <T extends object>(o: T): T =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "string" && v.trim() === "" && k !== "slug" ? null : typeof v === "string" ? v.trim() : v])) as T;

export default function CatalogoAdmin() {
  const toast = useToast();
  const [rutas, setRutas] = useState<RutaAdmin[] | null>(null);
  const [formaciones, setFormaciones] = useState<FormacionAdmin[]>([]);
  const [error, setError] = useState("");
  const [rutaForm, setRutaForm] = useState<{ id: string | null; data: RutaInput } | null>(null);
  const [formForm, setFormForm] = useState<{ editing: boolean; data: FormacionInput } | null>(null);
  const [borrar, setBorrar] = useState<{ tipo: "ruta"; item: RutaAdmin } | { tipo: "formacion"; item: FormacionAdmin } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    getCatalogoAdminAPI()
      .then((d) => {
        setRutas(d.routes);
        setFormaciones(d.lessons);
        setError("");
      })
      .catch(() => setError("No se pudo cargar el catálogo."));
  }, []);
  useEffect(load, [load]);

  const deRuta = useCallback(
    (id: string | null) => formaciones.filter((f) => f.routeId === id).sort((a, b) => a.displayOrder - b.displayOrder || a.title.localeCompare(b.title)),
    [formaciones],
  );
  const sinRegistrar = useMemo(() => Object.keys(PROGRAMADAS).filter((s) => !formaciones.some((f) => f.slug === s)), [formaciones]);

  const run = async (fn: () => Promise<unknown>, ok: string) => {
    setBusy(true);
    try {
      await fn();
      toast.success(ok);
      load();
      return true;
    } catch (e) {
      toast.error(errorMessage(e));
      return false;
    } finally {
      setBusy(false);
    }
  };

  const guardarRuta = async () => {
    if (!rutaForm) return;
    const data = limpia({ ...rutaForm.data, stationWord: rutaForm.data.stationWord.trim() || "Estación" });
    const ok = await run(() => (rutaForm.id ? updateRutaAPI(rutaForm.id, data) : createRutaAPI(data)), rutaForm.id ? "Ruta actualizada." : "Ruta creada.");
    if (ok) setRutaForm(null);
  };

  const guardarFormacion = async () => {
    if (!formForm) return;
    const { slug, ...rest } = limpia({ ...formForm.data, includes: formForm.data.includes.map((x) => x.trim()).filter(Boolean) });
    const ok = await run(
      () => (formForm.editing ? updateFormacionAPI(slug, rest) : createFormacionAPI({ slug: slug.trim(), ...rest })),
      formForm.editing ? "Formación actualizada." : "Formación agregada.",
    );
    if (ok) setFormForm(null);
  };

  /** Sube o baja una estación dentro de su ruta y renumera la ruta */
  const mover = async (f: FormacionAdmin, d: -1 | 1) => {
    const lista = deRuta(f.routeId);
    const i = lista.findIndex((x) => x.slug === f.slug);
    const j = i + d;
    if (j < 0 || j >= lista.length) return;
    const nueva = [...lista];
    [nueva[i], nueva[j]] = [nueva[j], nueva[i]];
    await run(
      () => Promise.all(nueva.map((x, k) => (x.displayOrder !== k + 1 ? updateFormacionAPI(x.slug, { displayOrder: k + 1 }) : null))),
      "Orden actualizado.",
    );
  };

  const cambiarEstado = (f: FormacionAdmin, status: EstadoEstacion) => {
    if (status === "publicada" && !programada(f.slug)) {
      toast.warning("Esta formación todavía no tiene su contenido programado en la web. Déjala en «Próximamente».");
      return;
    }
    void run(() => updateFormacionAPI(f.slug, { status }), "Estado actualizado.");
  };

  const nuevaEstacion = (routeId: string | null, slug = "") => {
    const orden = Math.max(0, ...deRuta(routeId).map((x) => x.displayOrder)) + 1;
    setFormForm({ editing: false, data: { ...FORMACION_VACIA, routeId, displayOrder: orden, slug } });
  };

  if (!rutas) return error ? <p className="rounded-xl bg-red-50 p-4 text-red-700">{error}</p> : <div className="py-16"><LoadingSpinner /></div>;

  const opcionesRuta = [{ id: "", name: "— Sin ruta —" }, ...rutas.map((r) => ({ id: r.id, name: `${ejeDe(r.axis).emoji} ${r.name}` }))];

  const filaFormacion = (f: FormacionAdmin, i: number, total: number) => (
    <li key={f.slug} className="flex flex-col gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200 sm:flex-row sm:items-center">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-jmv-blue/10 font-bold text-jmv-blue">{i + 1}</span>
        <div className="flex flex-col">
          <button type="button" aria-label="Subir" disabled={busy || i === 0} onClick={() => mover(f, -1)} className="rounded p-0.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30">
            <ArrowUp className="h-4 w-4" />
          </button>
          <button type="button" aria-label="Bajar" disabled={busy || i === total - 1} onClick={() => mover(f, 1)} className="rounded p-0.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30">
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-slate-900">
          {f.emoji ? `${f.emoji} ` : ""}
          {f.title}
        </p>
        <p className="text-xs text-slate-500">
          /formacion/{f.slug}
          {f.label ? ` · ${f.label}` : ""} · {f.points ?? PUNTOS_POR_FORMACION} pts · {f.completions} la completaron
        </p>
        <p className={`mt-1 inline-flex items-center gap-1 text-xs font-semibold ${programada(f.slug) ? "text-emerald-700" : "text-amber-700"}`}>
          {programada(f.slug) ? <CheckCircle2 className="h-3.5 w-3.5" /> : <TriangleAlert className="h-3.5 w-3.5" />}
          {programada(f.slug) ? "Contenido listo" : "Falta programar su contenido"}
        </p>
      </div>
      <select
        value={f.status}
        disabled={busy}
        onChange={(e) => cambiarEstado(f, e.target.value as EstadoEstacion)}
        aria-label={`Estado de ${f.title}`}
        className={`rounded-full border-0 px-3 py-1.5 text-sm font-semibold ${ESTADO_STYLE[f.status]}`}
      >
        {ESTADOS.map((s) => (
          <option key={s.id} value={s.id}>
            {s.id === "borrador" ? "Borrador" : s.id === "pronto" ? "Próximamente" : "Publicada"}
          </option>
        ))}
      </select>
      <div className="flex gap-1">
        {f.status === "publicada" && programada(f.slug) && (
          <Link href={hrefFormacion(f.slug)} target="_blank" aria-label="Abrir" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <ExternalLink className="h-4 w-4" />
          </Link>
        )}
        <button type="button" aria-label="Editar" onClick={() => setFormForm({ editing: true, data: { ...f } })} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Pencil className="h-4 w-4" />
        </button>
        <button type="button" aria-label="Borrar" onClick={() => setBorrar({ tipo: "formacion", item: f })} className="rounded-lg p-2 text-red-500 hover:bg-red-50">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  );

  const sinRuta = deRuta(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-2xl text-sm text-slate-600">
          Cada ruta pertenece a uno de los cinco ejes y tiene sus estaciones en orden. Lo que cambies aquí se ve en la web en unos segundos.
        </p>
        <Button icon={<Plus className="h-4 w-4" />} onClick={() => setRutaForm({ id: null, data: { ...RUTA_VACIA, displayOrder: rutas.length + 1 } })}>
          Nueva ruta
        </Button>
      </div>

      {sinRegistrar.length > 0 && (
        <div className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
          <p className="font-semibold">Formaciones programadas que aún no están en el catálogo:</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {sinRegistrar.map((s) => (
              <button key={s} type="button" onClick={() => nuevaEstacion(null, s)} className="rounded-full bg-white px-3 py-1 font-semibold ring-1 ring-amber-300 hover:bg-amber-100">
                + {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {rutas.map((r) => {
        const lista = deRuta(r.id);
        const eje = ejeDe(r.axis);
        return (
          <section key={r.id} className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-jmv-blue">
                  {eje.emoji} {eje.nombre}
                </p>
                <h3 className="text-xl font-bold text-slate-900">{r.name}</h3>
                <p className="text-sm text-slate-500">
                  {[r.motto, r.subtitle].filter(Boolean).join(" · ") || "Sin lema"} · cada estación se llama «{r.stationWord}» · /formacion/interactivas/{r.slug}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => run(() => updateRutaAPI(r.id, { published: !r.published }), r.published ? "Ruta oculta." : "Ruta publicada.")}
                  className={`rounded-full px-3 py-1.5 text-sm font-semibold ${r.published ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"}`}
                >
                  {r.published ? "Publicada" : "Oculta"}
                </button>
                {r.published && (
                  <Link href={hrefRuta(r.slug)} target="_blank" className="rounded-lg p-2 text-slate-500 hover:bg-white" aria-label="Ver la ruta">
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                )}
                <button
                  type="button"
                  aria-label="Editar ruta"
                  onClick={() => {
                    const { id, ...data } = r;
                    setRutaForm({ id, data });
                  }}
                  className="rounded-lg p-2 text-slate-500 hover:bg-white"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button type="button" aria-label="Borrar ruta" onClick={() => setBorrar({ tipo: "ruta", item: r })} className="rounded-lg p-2 text-red-500 hover:bg-red-50">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            <ol className="mt-4 space-y-2">{lista.map((f, i) => filaFormacion(f, i, lista.length))}</ol>
            {lista.length === 0 && <p className="mt-4 text-sm text-slate-500">Esta ruta aún no tiene estaciones.</p>}
            <Button variant="outline" size="sm" className="mt-3" icon={<Plus className="h-4 w-4" />} onClick={() => nuevaEstacion(r.id)}>
              Agregar {r.stationWord.toLowerCase()}
            </Button>
          </section>
        );
      })}

      {sinRuta.length > 0 && (
        <section className="rounded-3xl border-2 border-dashed border-slate-300 p-5">
          <h3 className="font-bold text-slate-700">Sin ruta (no se ven en la web)</h3>
          <ol className="mt-3 space-y-2">{sinRuta.map((f, i) => filaFormacion(f, i, sinRuta.length))}</ol>
        </section>
      )}

      {/* Ruta */}
      <Modal
        isOpen={rutaForm !== null}
        onClose={() => setRutaForm(null)}
        title={rutaForm?.id ? "Editar ruta" : "Nueva ruta"}
        size="lg"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setRutaForm(null)}>
              Cancelar
            </Button>
            <Button isLoading={busy} onClick={guardarRuta} disabled={!rutaForm?.data.name.trim() || !rutaForm?.data.slug.trim()}>
              Guardar
            </Button>
          </div>
        }
      >
        {rutaForm && (
          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Eje formativo"
              value={rutaForm.data.axis}
              onChange={(e) => setRutaForm({ ...rutaForm, data: { ...rutaForm.data, axis: e.target.value as RutaInput["axis"] } })}
              options={EJES.map((e) => ({ id: e.id, name: `${e.emoji} ${e.nombre}` }))}
            />
            <InputField
              label="Slug (dirección)"
              value={rutaForm.data.slug}
              onChange={(e) => setRutaForm({ ...rutaForm, data: { ...rutaForm.data, slug: e.target.value.toLowerCase() } })}
              hint="Minúsculas y guiones. Queda en /formacion/interactivas/…"
              required
            />
            <InputField label="Nombre" value={rutaForm.data.name} onChange={(e) => setRutaForm({ ...rutaForm, data: { ...rutaForm.data, name: e.target.value } })} hint="P. ej. «Ruta mariana»" required />
            <InputField label="Lema" value={rutaForm.data.motto ?? ""} onChange={(e) => setRutaForm({ ...rutaForm, data: { ...rutaForm.data, motto: e.target.value } })} hint="El título grande. P. ej. «Conoce a tu Madre»" />
            <InputField
              label="Subcategoría"
              value={rutaForm.data.subtitle ?? ""}
              onChange={(e) => setRutaForm({ ...rutaForm, data: { ...rutaForm.data, subtitle: e.target.value } })}
              hint="P. ej. «Los cuatro dogmas marianos», «Las virtudes de María»"
            />
            <InputField
              label="Cada estación se llama…"
              value={rutaForm.data.stationWord}
              onChange={(e) => setRutaForm({ ...rutaForm, data: { ...rutaForm.data, stationWord: e.target.value } })}
              hint="«Estación», «Dogma», «Virtud»…"
            />
            <TextareaField
              label="Descripción"
              className="sm:col-span-2"
              rows={4}
              value={rutaForm.data.description ?? ""}
              onChange={(e) => setRutaForm({ ...rutaForm, data: { ...rutaForm.data, description: e.target.value } })}
            />
            <InputField
              label="Orden"
              type="number"
              value={String(rutaForm.data.displayOrder)}
              onChange={(e) => setRutaForm({ ...rutaForm, data: { ...rutaForm.data, displayOrder: Number(e.target.value) || 0 } })}
            />
            <label className="flex items-center gap-2 self-end pb-2 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={rutaForm.data.published}
                onChange={(e) => setRutaForm({ ...rutaForm, data: { ...rutaForm.data, published: e.target.checked } })}
                className="h-4 w-4"
              />
              Publicada (se ve en la web)
            </label>
          </div>
        )}
      </Modal>

      {/* Formación */}
      <Modal
        isOpen={formForm !== null}
        onClose={() => setFormForm(null)}
        title={formForm?.editing ? "Editar formación" : "Nueva formación"}
        size="lg"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setFormForm(null)}>
              Cancelar
            </Button>
            <Button isLoading={busy} onClick={guardarFormacion} disabled={!formForm?.data.title.trim() || !formForm?.data.slug.trim()}>
              Guardar
            </Button>
          </div>
        }
      >
        {formForm && (
          <div className="grid gap-4 sm:grid-cols-2">
            <InputField
              label="Slug"
              value={formForm.data.slug}
              disabled={formForm.editing}
              onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, slug: e.target.value.toLowerCase() } })}
              hint={
                formForm.editing
                  ? "No se puede cambiar: une la formación con su contenido y con el avance de los jóvenes."
                  : programada(formForm.data.slug)
                    ? "✓ Esta formación tiene su contenido programado."
                    : "Si aún no está programada, déjala en «Próximamente»."
              }
              required
            />
            <SelectField
              label="Ruta"
              value={formForm.data.routeId ?? ""}
              onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, routeId: e.target.value || null } })}
              options={opcionesRuta}
            />
            <InputField label="Título" value={formForm.data.title} onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, title: e.target.value } })} required />
            <InputField
              label="Palabra clave"
              value={formForm.data.keyword ?? ""}
              onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, keyword: e.target.value } })}
              hint="En cursiva bajo el título. P. ej. «Theotokos»"
            />
            <InputField
              label="Etiqueta de la estación"
              value={formForm.data.label ?? ""}
              onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, label: e.target.value } })}
              hint="P. ej. el nombre del dogma: «Maternidad divina»"
            />
            <InputField
              label="Nota"
              value={formForm.data.note ?? ""}
              onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, note: e.target.value } })}
              hint="P. ej. «Concilio de Éfeso, 431»"
            />
            <InputField label="Fiesta" value={formForm.data.feast ?? ""} onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, feast: e.target.value } })} hint="P. ej. «1 de enero»" />
            <InputField
              label="Emoji (si está en «Próximamente»)"
              value={formForm.data.emoji ?? ""}
              onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, emoji: e.target.value } })}
              hint="P. ej. ☁️"
            />
            <TextareaField
              label="Pregunta gancho"
              className="sm:col-span-2"
              rows={2}
              value={formForm.data.hook ?? ""}
              onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, hook: e.target.value } })}
            />
            <TextareaField
              label="Qué incluye (una por línea, hasta 6)"
              className="sm:col-span-2"
              rows={3}
              value={formForm.data.includes.join("\n")}
              onChange={(e) =>
                setFormForm({
                  ...formForm,
                  data: { ...formForm.data, includes: e.target.value.split("\n").map((x) => x.trimStart()).slice(0, 6) },
                })
              }
            />
            <SelectField
              label="Estado"
              value={formForm.data.status}
              onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, status: e.target.value as EstadoEstacion } })}
              options={ESTADOS.filter((s) => s.id !== "publicada" || programada(formForm.data.slug))}
            />
            <InputField
              label="Puntos"
              type="number"
              value={formForm.data.points === null ? "" : String(formForm.data.points)}
              onChange={(e) => setFormForm({ ...formForm, data: { ...formForm.data, points: e.target.value === "" ? null : Number(e.target.value) } })}
              hint={`Vacío: la regla general (${PUNTOS_POR_FORMACION} pts)`}
            />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={borrar !== null}
        onClose={() => setBorrar(null)}
        isLoading={busy}
        variant="danger"
        title={borrar?.tipo === "ruta" ? "¿Borrar esta ruta?" : "¿Borrar esta formación?"}
        message={
          borrar?.tipo === "ruta"
            ? "Sus estaciones no se borran: quedan «sin ruta» y dejan de verse en la web."
            : "Si alguien ya la completó, no se puede borrar: pásala a «Borrador»."
        }
        confirmText="Borrar"
        onConfirm={async () => {
          if (!borrar) return;
          const ok = await run(
            () => (borrar.tipo === "ruta" ? deleteRutaAPI(borrar.item.id) : deleteFormacionAPI(borrar.item.slug)),
            borrar.tipo === "ruta" ? "Ruta borrada." : "Formación borrada.",
          );
          if (ok) setBorrar(null);
        }}
      />
    </div>
  );
}
