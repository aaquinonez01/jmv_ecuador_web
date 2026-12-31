import type { ReactNode } from "react";
import type { Cita, ErrorDoctrinal, Opcion, Oracion, PasoChat, Recurso, Tarjeta } from "@/components/formaciones/shared/tipos";

// Guía imprimible para el asesor: la misma formación, pero sin clics. Las preguntas las
// hace el asesor, los juegos se vuelven dinámicas de grupo y hay anexos para recortar.

/** Un punto numerado sobre una imagen (coordenadas del viewBox de su arte) */
export interface PuntoImagen {
  x: number;
  y: number;
  titulo: string;
  texto: string;
}

export type Bloque =
  /** Explicación para el asesor (contarla con sus palabras) */
  | { t: "texto"; texto: string }
  /** Texto para leer en voz alta */
  | { t: "leer"; texto: string }
  /** Pregunta con opciones: el grupo vota; la respuesta queda en un recuadro para el asesor */
  | { t: "pregunta"; texto: string; opciones: Opcion[] }
  /** Pregunta abierta para conversar */
  | { t: "conversen"; texto: string }
  /** Dinámica paso a paso */
  | { t: "dinamica"; titulo: string; material?: string; pasos: string[] }
  /** Conclusión destacada */
  | { t: "clave"; titulo: string; texto: string }
  | { t: "citas"; citas: Cita[] }
  | { t: "ejemplo"; texto: string; titulo?: string }
  | { t: "errores"; items: ErrorDoctrinal[]; titulo?: string }
  /** Silencio guiado: frases para leer despacio */
  | { t: "silencio"; minutos: number; lineas: string[] }
  /** Preguntas en cadena (lo que en la web es el chat) */
  | { t: "chat"; pasos: PasoChat[] }
  /** Imagen con puntos numerados y su leyenda */
  | { t: "imagen"; arte: ReactNode; ancho: number; alto: number; puntos: PuntoImagen[]; titulo?: string }
  | { t: "tabla"; cabeza: [string, string]; filas: [string, string][] }
  | { t: "lista"; titulo?: string; items: string[] }
  /** Nota breve solo para el asesor */
  | { t: "nota"; texto: string }
  /** Dos caminos para el mismo contenido: A (sencillo) o B (con juego). El asesor elige */
  | { t: "elige"; a: Camino; b: Camino };

/** Una forma de hacer un momento (la opción A o la B) */
export interface Camino {
  titulo: string;
  /** Minutos extra que pide este camino, si los pide */
  extra?: number;
  material?: string;
  pasos: string[];
  bloques?: Bloque[];
}

export interface Momento {
  titulo: string;
  minutos: number;
  /** Para qué sirve este momento */
  objetivo?: string;
  bloques: Bloque[];
}

/** Hojas para recortar al final de la guía */
export type Anexo =
  | { t: "recortables"; titulo: string; instruccion: string; items: { texto: string; nota?: string }[]; columnas?: 2 | 3 }
  /** cuadricula: [columnas, filas] para dibujar las líneas de corte (rompecabezas) */
  | { t: "imagen"; titulo: string; instruccion: string; arte: ReactNode; cuadricula?: [number, number] };

export interface GuiaData {
  slug: string;
  titulo: string;
  subtitulo: string;
  fecha: string;
  arte: ReactNode;
  objetivo: string;
  materiales: string[];
  consejos: string[];
  momentos: Momento[];
  /** opcionB: otra forma de jugar con las mismas tarjetas */
  juego: { tarjetas: Tarjeta[]; dinamica: string[]; opcionB?: Camino };
  /** Otra forma de armar la conclusión (opción B) */
  conclusionB?: Camino;
  /** Momentos que van después del juego y la conclusión, antes de la oración final */
  momentosFinales?: Momento[];
  razonamiento: string[];
  oracion: Oracion;
  meLlevo: string[];
  conversenFinal: string[];
  recursos: Recurso[];
  fuentes: string[];
  anexos: Anexo[];
}
