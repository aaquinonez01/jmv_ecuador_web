"use client";

import { getAxiosClient } from "@/config/axios.config";
import { hasSession } from "@/lib/fiestas/api";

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
