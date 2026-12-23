"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";

// Barra de la guía en pantalla (no se imprime): descargar el PDF o imprimirla
export default function BarraGuia({ slug }: { slug: string }) {
  return (
    <div data-print-hide className="sticky top-20 z-10 mx-auto mb-6 flex max-w-[210mm] flex-wrap items-center gap-2 rounded-2xl bg-white/95 p-3 shadow-lg ring-1 ring-black/5 backdrop-blur">
      <Link href={`/formacion/${slug}`} className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-[#13213b] hover:bg-slate-100">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Volver
      </Link>
      <span className="flex-1" />
      <a
        href={`/formaciones/guias/${slug}.pdf`}
        download
        className="inline-flex items-center gap-1.5 rounded-xl bg-[#13213b] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1d4e8a]"
      >
        <Download className="h-4 w-4" aria-hidden="true" /> Descargar PDF
      </a>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold text-[#13213b] ring-1 ring-[#c3ccdb] hover:bg-slate-100"
      >
        <Printer className="h-4 w-4" aria-hidden="true" /> Imprimir
      </button>
    </div>
  );
}
