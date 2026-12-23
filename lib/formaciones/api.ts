"use client";

import { getAxiosClient } from "@/config/axios.config";
import { hasSession } from "@/lib/fiestas/api";
import type { EjeId, EstadoEstacion } from "@/components/formaciones/catalogo";

// Formaciones interactivas: el contenido vive en la web; el backend guarda quién las completó

const base = (slug: string) => `/formaciones/${encodeURIComponent(slug)}`;

export interface LessonMine {
  done: boolean;
  score: number;
  total: number;
}

export async function getLessonMine(slug: string): Promise<LessonMine | null> {
  if (!hasSession()) return null;
  try {
    return (await getAxiosClient().get<LessonMine>(`${base(slug)}/mine`)).data;
  } catch {
    return null;
  }
}

export async function completeLesson(slug: string, score: number, total: number) {
  return (await getAxiosClient().post<{ done: boolean; points: number }>(`${base(slug)}/complete`, { score, total })).data;
}

/* Admin */
export interface LessonStats {
  slug: string;
  title: string;
  total: number;
  comunidades: { comunidad: string | null; n: number }[];
  people: { fullName: string | null; email: string | null; comunidad: string | null; score: number; total: number; completedAt: string }[];
}

export const listLessonsAPI = async () =>
  (await getAxiosClient().get<{ slug: string; title: string }[]>("/admin/formaciones-interactivas")).data;
export const getLessonStatsAPI = async (slug: string) =>
  (await getAxiosClient().get<LessonStats>(`/admin/formaciones-interactivas/${encodeURIComponent(slug)}`)).data;

/* Admin: catálogo de rutas y estaciones */

export interface RutaAdmin {
  id: string;
  slug: string;
  axis: EjeId;
  name: string;
  motto: string | null;
  subtitle: string | null;
  description: string | null;
  stationWord: string;
  displayOrder: number;
  published: boolean;
}

export interface FormacionAdmin {
  slug: string;
  routeId: string | null;
  displayOrder: number;
  title: string;
  keyword: string | null;
  label: string | null;
  note: string | null;
  feast: string | null;
  hook: string | null;
  includes: string[];
  emoji: string | null;
  status: EstadoEstacion;
  points: number | null;
  /** Cuántos la completaron */
  completions: number;
}

export type RutaInput = Omit<RutaAdmin, "id">;
export type FormacionInput = Omit<FormacionAdmin, "completions">;

const CAT = "/admin/formaciones-catalogo";
export const getCatalogoAdminAPI = async () => (await getAxiosClient().get<{ routes: RutaAdmin[]; lessons: FormacionAdmin[] }>(CAT)).data;
export const createRutaAPI = async (d: RutaInput) => (await getAxiosClient().post<{ id: string }>(`${CAT}/rutas`, d)).data;
export const updateRutaAPI = async (id: string, d: Partial<RutaInput>) => (await getAxiosClient().patch(`${CAT}/rutas/${id}`, d)).data;
export const deleteRutaAPI = async (id: string) => (await getAxiosClient().delete(`${CAT}/rutas/${id}`)).data;
export const createFormacionAPI = async (d: FormacionInput) => (await getAxiosClient().post(`${CAT}/formaciones`, d)).data;
export const updateFormacionAPI = async (slug: string, d: Partial<Omit<FormacionInput, "slug">>) =>
  (await getAxiosClient().patch(`${CAT}/formaciones/${encodeURIComponent(slug)}`, d)).data;
export const deleteFormacionAPI = async (slug: string) => (await getAxiosClient().delete(`${CAT}/formaciones/${encodeURIComponent(slug)}`)).data;
