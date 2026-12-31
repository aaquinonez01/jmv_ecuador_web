import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CAMINOS, TIPO_EMOJI } from "@/components/formaciones/shared/tipos";
import BarraGuia from "./BarraGuia";
import type { Bloque, Camino, GuiaData, Momento } from "./tipos";

// La guía imprimible (A4) de una formación interactiva, para el asesor. Se ve como hojas
// en pantalla y se imprime o se descarga en PDF (scripts/guias-pdf.mjs).

const LETRA = (i: number) => String.fromCharCode(65 + i);

const CSS = `
@page { size: A4; margin: 14mm 14mm 16mm; }
.guia-doc { -webkit-print-color-adjust: exact; print-color-adjust: exact; color: #13213b; }
.guia-doc .hoja { background: #fff; }
@media screen {
  .guia-doc { background: #e8ecf3; padding: 24px 12px 64px; }
  .guia-doc .hoja { width: 210mm; max-width: 100%; margin: 0 auto 24px; padding: 14mm; box-shadow: 0 10px 30px -12px rgba(15,37,71,.35); border-radius: 6px; }
}
@media print {
  body > header, body footer, header[data-site], [data-print-hide], nextjs-portal, a[href="#contenido"] { display: none !important; }
  html, body, main { background: #fff !important; }
  main { min-height: 0 !important; }
  .guia-doc { background: #fff; }
  .guia-doc .hoja { padding: 0; box-shadow: none; }
  .guia-doc .salto { break-before: page; }
}
.guia-doc .evita { break-inside: avoid; }
`;

function Caja({ tono, titulo, children }: { tono: "oro" | "azul" | "verde" | "rojo" | "gris"; titulo?: string; children: ReactNode }) {
  const t = {
    oro: "bg-[#fff6dc] border-[#e8b84a]",
    azul: "bg-[#eaf1fb] border-[#5b8dd6]",
    verde: "bg-[#e9f7ef] border-[#2fa36b]",
    rojo: "bg-[#fdecec] border-[#e07a7a]",
    gris: "bg-[#f3f5f9] border-[#c3ccdb]",
  }[tono];
  return (
    <div className={`evita mt-3 rounded-xl border-l-4 p-3 ${t}`}>
      {titulo && <p className="mb-1 text-[10pt] font-bold uppercase tracking-wide">{titulo}</p>}
      <div className="text-[10.5pt] leading-relaxed">{children}</div>
    </div>
  );
}

function RespuestaOpciones({ opciones }: { opciones: { texto: string; ok: boolean; eco: string }[] }) {
  return (
    <Caja tono="verde" titulo="🔒 Para el asesor">
      {opciones.map((o, i) => (
        <p key={o.texto} className="mt-1 first:mt-0">
          <b>
            {o.ok ? "✅" : "✗"} {LETRA(i)}.
          </b>{" "}
          {o.eco}
        </p>
      ))}
    </Caja>
  );
}

function BloqueGuia({ b }: { b: Bloque }) {
  switch (b.t) {
    case "texto":
      return <p className="mt-2 text-[10.5pt] leading-relaxed">{b.texto}</p>;
    case "leer":
      return (
        <Caja tono="gris" titulo="📖 Lee en voz alta">
          <p className="font-display italic">{b.texto}</p>
        </Caja>
      );
    case "nota":
      return <p className="mt-2 text-[9.5pt] italic text-[#55637d]">👉 {b.texto}</p>;
    case "conversen":
      return (
        <Caja tono="azul" titulo="💬 Conversen">
          {b.texto}
        </Caja>
      );
    case "pregunta":
      return (
        <div className="evita mt-3">
          <p className="rounded-xl bg-[#13213b] p-3 font-display text-[12pt] font-semibold text-white">❓ {b.texto}</p>
          <p className="mt-2 text-[9.5pt] font-semibold text-[#55637d]">Lee las opciones y que voten a mano alzada:</p>
          <ol className="mt-1 space-y-1 text-[10.5pt]">
            {b.opciones.map((o, i) => (
              <li key={o.texto} className="flex gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[#13213b] text-[8.5pt] font-bold">{LETRA(i)}</span>
                {o.texto}
              </li>
            ))}
          </ol>
          <RespuestaOpciones opciones={b.opciones} />
        </div>
      );
    case "chat":
      return (
        <div className="mt-3 space-y-2">
          <p className="text-[9.5pt] font-semibold text-[#55637d]">Haz estas preguntas una tras otra y deja que respondan:</p>
          {b.pasos.map((p, i) => {
            const ok = p.opciones.find((o) => o.ok);
            return (
              <div key={p.pregunta} className="evita rounded-xl border border-[#c3ccdb] p-3">
                <p className="text-[10.5pt] font-semibold">
                  {i + 1}. {p.pregunta}
                </p>
                {ok && (
                  <p className="mt-1 text-[10pt] text-[#1b6b44]">
                    ✅ <b>{ok.texto}.</b> {ok.eco}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      );
    case "dinamica":
      return (
        <div className="evita mt-3 rounded-xl border-2 border-dashed border-[#e8b84a] p-3">
          <p className="text-[10pt] font-bold uppercase tracking-wide text-[#8a5d14]">🎲 Dinámica: {b.titulo}</p>
          {b.material && <p className="mt-1 text-[9.5pt] text-[#55637d]">Material: {b.material}</p>}
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-[10.5pt] leading-relaxed">
            {b.pasos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        </div>
      );
    case "clave":
      return (
        <Caja tono="oro" titulo="⭐ La idea clave">
          <p className="font-display text-[11.5pt] font-semibold">{b.titulo}</p>
          <p className="mt-1">{b.texto}</p>
        </Caja>
      );
    case "citas":
      return (
        <div className="mt-3 space-y-2">
          {b.citas.map((c) => (
            <blockquote key={c.fuente + c.texto} className="evita border-l-4 border-[#e8b84a] pl-3 text-[10.5pt] leading-relaxed">
              {c.antes && <span className="text-[#55637d]">{c.antes} </span>}
              <span className="font-display italic">«{c.texto}»</span>
              <span className="mt-0.5 block text-[9pt] font-semibold text-[#8a5d14]">— {c.fuente}</span>
            </blockquote>
          ))}
        </div>
      );
    case "ejemplo":
      return (
        <Caja tono="verde" titulo={b.titulo ?? "💡 Un ejemplo para contar"}>
          {b.texto}
        </Caja>
      );
    case "errores":
      return (
        <Caja tono="rojo" titulo={b.titulo ?? "⚠️ Errores que hay que evitar"}>
          <ul className="space-y-1">
            {b.items.map((e) => (
              <li key={e.nombre}>
                <b>{e.nombre}:</b> {e.texto}
              </li>
            ))}
          </ul>
        </Caja>
      );
    case "silencio":
      return (
        <div className="evita mt-3 rounded-xl bg-[#13213b] p-4 text-center text-white">
          <p className="text-[9.5pt] font-bold uppercase tracking-widest text-[#ffd36e]">🕯️ Silencio · {b.minutos} min</p>
          <p className="mt-1 text-[9pt] text-white/70">Apaga o baja la luz si puedes. Lee cada frase despacio y deja un momento de silencio entre una y otra.</p>
          <div className="mt-2 space-y-1.5 font-display text-[11pt] italic">
            {b.lineas.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        </div>
      );
    case "imagen":
      return (
        <div className="evita mt-3 grid grid-cols-[42%_1fr] items-start gap-4">
          <div className="relative" style={{ aspectRatio: `${b.ancho} / ${b.alto}` }}>
            {b.arte}
            {b.puntos.map((p, i) => (
              <span
                key={p.titulo}
                className="absolute grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-[#1d4e8a] text-[9pt] font-bold text-white shadow"
                style={{ left: `${(p.x / b.ancho) * 100}%`, top: `${(p.y / b.alto) * 100}%` }}
              >
                {i + 1}
              </span>
            ))}
          </div>
          <div>
            {b.titulo && <p className="text-[10pt] font-bold uppercase tracking-wide text-[#8a5d14]">{b.titulo}</p>}
            <ol className="mt-1 space-y-1.5 text-[10pt] leading-snug">
              {b.puntos.map((p, i) => (
                <li key={p.titulo}>
                  <b>
                    {i + 1}. {p.titulo}.
                  </b>{" "}
                  {p.texto}
                </li>
              ))}
            </ol>
          </div>
        </div>
      );
    case "tabla":
      return (
        <table className="evita mt-3 w-full border-collapse text-[10pt]">
          <thead>
            <tr className="bg-[#13213b] text-white">
              <th className="p-2 text-left">{b.cabeza[0]}</th>
              <th className="p-2 text-left">{b.cabeza[1]}</th>
            </tr>
          </thead>
          <tbody>
            {b.filas.map(([a, c]) => (
              <tr key={a} className="border-b border-[#c3ccdb]">
                <td className="p-2 align-top">{a}</td>
                <td className="p-2 align-top">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    case "elige":
      return (
        <div className="mt-3">
          <p className="evita rounded-t-xl bg-[#fff6dc] px-3 py-1.5 text-[9.5pt] font-bold text-[#8a5d14]">
            🔀 Elige cómo hacerlo: el contenido es el mismo. A es más sencilla; B es un juego y pide un poco de material.
          </p>
          <CaminoGuia letra="A" c={b.a} />
          <CaminoGuia letra="B" c={b.b} />
        </div>
      );
    case "lista":
      return (
        <div className="evita mt-3">
          {b.titulo && <p className="text-[10pt] font-bold">{b.titulo}</p>}
          <ul className="mt-1 list-disc space-y-1 pl-5 text-[10.5pt]">
            {b.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      );
  }
}

function CaminoGuia({ letra, c }: { letra: "A" | "B"; c: Camino }) {
  const b = letra === "B";
  return (
    <div className={`mt-2 rounded-xl p-3 ${b ? "border-2 border-dashed border-[#e8b84a]" : "border-2 border-[#c3ccdb]"}`}>
      <div className="evita">
        <p className={`text-[10pt] font-bold uppercase tracking-wide ${b ? "text-[#8a5d14]" : "text-[#13213b]"}`}>
          <span className={`mr-1.5 inline-grid h-5 w-5 place-items-center rounded-full text-[9pt] text-white ${b ? "bg-[#d9a63a]" : "bg-[#13213b]"}`}>{letra}</span>
          {b ? "🎲 " : ""}
          {c.titulo}
          {c.extra ? <span className="ml-1.5 font-semibold normal-case tracking-normal text-[#55637d]">(+{c.extra} min)</span> : null}
        </p>
        {c.material && <p className="mt-1 text-[9.5pt] text-[#55637d]">Material: {c.material}</p>}
        {c.pasos.length > 0 && (
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-[10.5pt] leading-relaxed">
            {c.pasos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ol>
        )}
      </div>
      {c.bloques?.map((x, i) => (
        <BloqueGuia key={i} b={x} />
      ))}
    </div>
  );
}

function MomentoGuia({ m, n }: { m: Momento; n: number }) {
  return (
    <section className="mt-7 first:mt-0">
      {/* El título va siempre junto a su primer bloque: nunca queda solo al pie de una hoja */}
      <div className="evita">
        <div className="flex items-end justify-between gap-3 border-b-2 border-[#13213b] pb-1">
          <h2 className="font-display text-[15pt] font-bold leading-tight">
            <span className="text-[#8a5d14]">Momento {n} · </span>
            {m.titulo}
          </h2>
          <span className="shrink-0 rounded-full bg-[#13213b] px-2.5 py-0.5 text-[9pt] font-bold text-white">⏱ {m.minutos} min</span>
        </div>
        {m.objetivo && <p className="mt-1.5 text-[9.5pt] text-[#55637d]">🎯 {m.objetivo}</p>}
        {m.bloques[0] && <BloqueGuia b={m.bloques[0]} />}
      </div>
      {m.bloques.slice(1).map((b, i) => (
        <BloqueGuia key={i} b={b} />
      ))}
    </section>
  );
}

const PIEZAS_EN_ORDEN = {
  t: "dinamica",
  titulo: "Las piezas en orden",
  material: "Las piezas recortadas del Anexo 2, mezcladas.",
  pasos: [
    "Entrega las piezas mezcladas a un voluntario (o a un equipo).",
    "Pídeles que las pongan en orden sobre la mesa o en la pared, de manera que formen un razonamiento.",
    "Cuando las ordenen, que alguien lea todo en voz alta.",
  ],
} satisfies Bloque;

/** Orden mezclado pero fijo para las piezas recortables */
const mezcla = <T,>(xs: T[]) => xs.map((x, i) => [x, (i * 7 + 3) % xs.length] as const).sort((a, b) => a[1] - b[1]).map(([x]) => x);

export default function Guia({ g }: { g: GuiaData }) {
  const momentos: Momento[] = [
    ...g.momentos,
    {
      titulo: "¿Fiel o herejía?",
      minutos: 12,
      objetivo: "Distinguir la fe de la Iglesia de las ideas que se le parecen.",
      bloques: [
        g.juego.opcionB
          ? { t: "elige", a: { titulo: "Equipos de defensores de la fe", material: "Las tarjetas recortadas (Anexo 1) y dos hojas: una con 👍 FIEL y otra con 👎 HEREJÍA.", pasos: g.juego.dinamica }, b: g.juego.opcionB }
          : { t: "dinamica", titulo: "Equipos de defensores de la fe", material: "Las tarjetas recortadas (Anexo 1) y dos hojas: una con 👍 FIEL y otra con 👎 HEREJÍA.", pasos: g.juego.dinamica },
        { t: "tabla", cabeza: ["Tarjeta", "Respuesta (para el asesor)"], filas: g.juego.tarjetas.map((c, i) => [`${i + 1}. ${c.frase}`, `${c.fiel ? "👍 FIEL" : "👎 HEREJÍA"}: ${c.porque}`]) },
      ],
    },
    {
      titulo: "Arma la conclusión",
      minutos: 5,
      objetivo: "Que el grupo pueda decir con sus palabras el razonamiento de la Iglesia.",
      bloques: [
        g.conclusionB ? { t: "elige", a: { titulo: PIEZAS_EN_ORDEN.titulo, material: PIEZAS_EN_ORDEN.material, pasos: PIEZAS_EN_ORDEN.pasos }, b: g.conclusionB } : PIEZAS_EN_ORDEN,
        { t: "lista", titulo: "Orden correcto:", items: g.razonamiento.map((p, i) => `${i + 1}. ${p}`) },
      ],
    },
    ...(g.momentosFinales ?? []),
  ];
  const hayOpciones = momentos.some((m) => m.bloques.some((b) => b.t === "elige"));
  const total = momentos.reduce((s, m) => s + m.minutos, 0) + 8;

  return (
    <div className="guia-doc">
      <style>{CSS}</style>
      <BarraGuia slug={g.slug} />

      {/* Portada */}
      <div className="hoja">
        <div className="flex min-h-[250mm] flex-col items-center justify-between text-center print:min-h-[265mm]">
          <div className="flex w-full items-center justify-between text-[9pt] font-semibold uppercase tracking-widest text-[#55637d]">
            <span>Juventudes Marianas Vicencianas · Ecuador</span>
            <Image src="/logo-jmv.png" alt="JMV Ecuador" width={56} height={56} className="h-12 w-12 object-contain" />
          </div>
          <div>
            <p className="text-[10pt] font-bold uppercase tracking-[0.3em] text-[#8a5d14]">Guía para el asesor</p>
            <h1 className="mt-3 font-display text-[34pt] font-bold leading-tight">{g.titulo}</h1>
            <p className="mt-1 font-display text-[16pt] italic text-[#8a5d14]">{g.subtitulo}</p>
            <div className="mx-auto mt-8 w-[95mm]">{g.arte}</div>
            <p className="mt-8 text-[11pt] text-[#55637d]">{g.fecha}</p>
          </div>
          <div className="grid w-full grid-cols-3 gap-3 text-[10pt]">
            <p className="rounded-xl bg-[#f3f5f9] p-3">
              <b className="block text-[14pt]">⏱ {total} min</b>con tu comunidad
            </p>
            <p className="rounded-xl bg-[#f3f5f9] p-3">
              <b className="block text-[14pt]">🎲 {momentos.filter((m) => m.bloques.some((b) => b.t === "dinamica" || b.t === "elige")).length}</b>dinámicas
            </p>
            <p className="rounded-xl bg-[#f3f5f9] p-3">
              <b className="block text-[14pt]">✂️ {2 + g.anexos.length}</b>anexos para recortar
            </p>
          </div>
        </div>
      </div>

      {/* Antes de empezar */}
      <div className="hoja salto">
        <h2 className="font-display text-[18pt] font-bold">Antes de empezar</h2>
        <Caja tono="oro" titulo="🎯 Objetivo">
          {g.objetivo}
        </Caja>
        <div className="mt-4 grid grid-cols-2 gap-5">
          <div>
            <p className="text-[10pt] font-bold uppercase tracking-wide">📦 Prepara</p>
            <ul className="mt-1 space-y-0.5 text-[9.5pt] leading-snug">
              {g.materiales.map((m) => (
                <li key={m}>☐ {m}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[10pt] font-bold uppercase tracking-wide">🗺️ Mapa de la reunión</p>
            <table className="mt-1 w-full text-[9.5pt]">
              <tbody>
                {momentos.map((m, i) => (
                  <tr key={m.titulo} className="border-b border-[#e1e6ef]">
                    <td className="py-0.5 pr-2 font-semibold text-[#8a5d14]">{i + 1}</td>
                    <td className="py-0.5">{m.titulo}</td>
                    <td className="py-0.5 text-right">{m.minutos}′</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-0.5 pr-2 font-semibold text-[#8a5d14]">{momentos.length + 1}</td>
                  <td className="py-0.5">Oración y cierre</td>
                  <td className="py-0.5 text-right">8′</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className="mt-4 text-[10pt] font-bold uppercase tracking-wide">🧭 Consejos para el asesor</p>
        <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[9.5pt] leading-snug">
          {g.consejos.map((c) => (
            <li key={c}>{c}</li>
          ))}
          {hayOpciones && (
            <li>
              <b>🔀 Elige tu camino:</b> en varios momentos hay dos formas de hacerlo con el mismo contenido. <b>A</b> es la más sencilla (casi sin material);{" "}
              <b>B</b> es un juego, más movido, y pide algo de material (lo marcamos con «opción B»). Puedes mezclar: A en unos momentos y B en otros, según tu grupo y tu tiempo.
            </li>
          )}
          <li>Los recuadros verdes «🔒 Para el asesor» tienen las respuestas: no los leas antes de que el grupo responda.</li>
          <li>
            Después de la reunión, invita a cada joven a vivir la versión interactiva en su celular (jmvecuador.org) para repasar y sumar puntos.
          </li>
        </ul>
      </div>

      {/* Momentos */}
      <div className="hoja salto">
        {momentos.map((m, i) => (
          <MomentoGuia key={m.titulo} m={m} n={i + 1} />
        ))}

        {/* Cierre */}
        <section className="evita mt-7">
          <div className="flex items-end justify-between gap-3 border-b-2 border-[#13213b] pb-1">
            <h2 className="font-display text-[15pt] font-bold leading-tight">
              <span className="text-[#8a5d14]">Momento {momentos.length + 1} · </span>Oración y cierre
            </h2>
            <span className="shrink-0 rounded-full bg-[#13213b] px-2.5 py-0.5 text-[9pt] font-bold text-white">⏱ 8 min</span>
          </div>
          <div className="evita mt-3 rounded-xl bg-[#fff6dc] p-4 text-center">
            <p className="font-display text-[13pt] font-bold">{g.oracion.titulo}</p>
            <p className="text-[9pt] text-[#55637d]">{g.oracion.nota}</p>
            {g.oracion.texto.map((t) => (
              <p key={t} className="mt-2 font-display text-[11pt] italic leading-relaxed">
                {t}
              </p>
            ))}
          </div>
          <Caja tono="verde" titulo="✅ Lo que nos llevamos">
            <ul className="space-y-1">
              {g.meLlevo.map((x) => (
                <li key={x}>✔ {x}</li>
              ))}
            </ul>
          </Caja>
          <Caja tono="azul" titulo="💬 Para conversar antes de despedirse">
            <ol className="list-decimal space-y-1 pl-5">
              {g.conversenFinal.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </Caja>
        </section>

        {/* Profundizar */}
        <section className="evita mt-7">
          <h2 className="border-b-2 border-[#13213b] pb-1 font-display text-[15pt] font-bold">Para seguir profundizando</h2>
          <div className="mt-2 grid grid-cols-3 gap-3">
            {CAMINOS.map((c) => (
              <div key={c.id}>
                <p className="text-[9.5pt] font-bold">
                  {c.emoji} {c.titulo}
                </p>
                <ul className="mt-1 space-y-1 text-[9pt] leading-snug">
                  {g.recursos
                    .filter((r) => r.camino === c.id)
                    .map((r) => (
                      <li key={r.titulo}>
                        {TIPO_EMOJI[r.tipo]} <b>{r.titulo}</b>
                        {r.autor ? ` — ${r.autor}` : ""}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="evita mt-6">
          <p className="text-[9.5pt] font-bold uppercase tracking-wide text-[#55637d]">📚 Fuentes</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[8.5pt] text-[#55637d]">
            {g.fuentes.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      </div>

      {/* Anexos */}
      <Recortables
        n={1}
        titulo="¿Fiel o herejía?"
        instruccion="Recorta las tarjetas por la línea punteada. El número pequeño te sirve para buscar la respuesta en la clave del Momento del juego."
        items={g.juego.tarjetas.map((c, i) => ({ texto: c.frase, nota: `${i + 1}` }))}
        columnas={2}
      />
      <Recortables
        n={2}
        titulo="Arma la conclusión"
        instruccion="Recorta las piezas y entrégalas mezcladas."
        items={mezcla(g.razonamiento).map((p) => ({ texto: p }))}
        columnas={2}
      />
      {g.anexos.map((a, i) =>
        a.t === "recortables" ? (
          <Recortables key={a.titulo} n={i + 3} titulo={a.titulo} instruccion={a.instruccion} items={a.items} columnas={a.columnas ?? 2} />
        ) : (
          <div key={a.titulo} className="hoja salto">
            <p className="text-[9pt] font-bold uppercase tracking-widest text-[#8a5d14]">Anexo {i + 3}</p>
            <h2 className="font-display text-[16pt] font-bold">{a.titulo}</h2>
            <p className="text-[10pt] text-[#55637d]">{a.instruccion}</p>
            <div className="relative mx-auto mt-6 w-[150mm]">
              {a.arte}
              {a.cuadricula && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 grid"
                  style={{ gridTemplateColumns: `repeat(${a.cuadricula[0]}, 1fr)`, gridTemplateRows: `repeat(${a.cuadricula[1]}, 1fr)` }}
                >
                  {Array.from({ length: a.cuadricula[0] * a.cuadricula[1] }, (_, k) => (
                    <span key={k} className="border border-dashed border-[#13213b]/70" />
                  ))}
                </div>
              )}
            </div>
          </div>
        ),
      )}

      <p data-print-hide className="mx-auto max-w-[210mm] text-center text-sm text-[#55637d]">
        <Link href={`/formacion/${g.slug}`} className="underline">
          Volver a la formación interactiva
        </Link>
      </p>
    </div>
  );
}

function Recortables({ n, titulo, instruccion, items, columnas }: { n: number; titulo: string; instruccion: string; items: { texto: string; nota?: string }[]; columnas: 2 | 3 }) {
  return (
    <div className="hoja salto">
      <p className="text-[9pt] font-bold uppercase tracking-widest text-[#8a5d14]">Anexo {n} · para recortar ✂️</p>
      <h2 className="font-display text-[16pt] font-bold">{titulo}</h2>
      <p className="text-[10pt] text-[#55637d]">{instruccion}</p>
      <div className={`mt-4 grid gap-0 ${columnas === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {items.map((x) => (
          <div key={x.texto} className="evita relative grid min-h-[29mm] place-items-center border border-dashed border-[#8a97ad] p-3 text-center">
            {x.nota && <span className="absolute left-2 top-1.5 text-[8pt] font-bold text-[#8a97ad]">{x.nota}</span>}
            <p className="font-display text-[11.5pt] font-semibold leading-snug">{x.texto}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
