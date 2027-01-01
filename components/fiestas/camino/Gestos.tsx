"use client";
// Los gestos del camino de Cuaresma: en vez de leer, se toca, se arrastra, se enciende.
// Cada uno enseña algo de lo que se va a vivir (Ceniza, conversión, Semana Santa, Triduo,
// Pascua). Los textos citan la Escritura, el Catecismo y la liturgia.

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GestoId } from "@/lib/fiestas/gestos";

/* ─────────────── Piezas comunes ─────────────── */

function Marco({ kicker, titulo, pista, children, oscuro = false }: { kicker: string; titulo: string; pista?: string; children: ReactNode; oscuro?: boolean }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] border border-white/15 p-5 shadow-[0_6px_0_rgba(0,0,0,0.25)] sm:p-6",
        oscuro ? "bg-gradient-to-b from-[#07060f] to-[#1a1030]" : "bg-gradient-to-b from-white/[0.10] to-white/[0.04]",
      )}
    >
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5c867]">{kicker}</p>
      <p className="mt-1 font-display text-2xl font-semibold leading-tight">{titulo}</p>
      {pista && <p className="mt-1 text-sm text-white/70">{pista}</p>}
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Final({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-2xl border border-[#f5b83d]/50 bg-[#f5b83d]/15 p-4 text-[15px] leading-relaxed text-[#fff3c4]">
      {children}
    </motion.div>
  );
}

function Boton({ onClick, children, disabled, tono = "oro" }: { onClick: () => void; children: ReactNode; disabled?: boolean; tono?: "oro" | "vidrio" }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 font-semibold disabled:opacity-40",
        tono === "oro" ? "bg-gradient-to-b from-[#ffd36e] to-[#f0a81f] text-[#3b2600] shadow-[0_4px_0_#9a6504]" : "border border-white/25 bg-white/10 text-white shadow-[0_3px_0_rgba(0,0,0,0.25)]",
      )}
    >
      {children}
    </motion.button>
  );
}

function Chips({ opciones, valor, onChange }: { opciones: string[]; valor: string | null; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {opciones.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          aria-pressed={valor === o}
          className={cn(
            "min-h-11 rounded-full border px-4 py-2 text-left text-sm font-semibold transition",
            valor === o ? "border-[#f5b83d] bg-[#f5b83d] text-[#3b2600]" : "border-white/25 bg-white/[0.08] text-white hover:bg-white/15",
          )}
        >
          {valor === o && <Check className="mr-1 inline h-4 w-4" aria-hidden />}
          {o}
        </button>
      ))}
    </div>
  );
}

const leer = <T,>(k: string, d: T): T => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : d;
  } catch {
    return d;
  }
};
const guardar = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
};

/* ─────────────── 1. Ceniza ─────────────── */

function Ceniza() {
  const reduce = useReducedMotion();
  const [paso, setPaso] = useState(0); // 0 ramo, 1 ardiendo, 2 ceniza, 3 vertical, 4 cruz
  useEffect(() => {
    if (paso !== 1) return;
    const t = setTimeout(() => setPaso(2), reduce ? 200 : 1800);
    return () => clearTimeout(t);
  }, [paso, reduce]);
  return (
    <Marco kicker="Vívelo" titulo="De los ramos a la ceniza" pista="La ceniza de hoy se hace quemando los ramos del Domingo de Ramos del año pasado.">
      <div className="relative grid h-52 place-items-center rounded-3xl bg-black/25">
        {paso < 3 ? (
          <div className="text-center">
            <motion.span
              className="block text-7xl"
              animate={paso === 1 && !reduce ? { scale: [1, 0.8, 0.5], opacity: [1, 0.8, 0], rotate: [0, -6, 6] } : paso === 2 ? { opacity: 0, scale: 0.4 } : {}}
              transition={{ duration: 1.6 }}
              aria-hidden
            >
              🌿
            </motion.span>
            {paso === 1 && (
              <motion.span className="absolute inset-0 grid place-items-center text-6xl" animate={reduce ? {} : { y: [0, -10, 0], scale: [1, 1.2, 1] }} transition={{ duration: 0.6, repeat: Infinity }} aria-hidden>
                🔥
              </motion.span>
            )}
            {paso === 2 && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="absolute inset-x-0 bottom-10 mx-auto h-8 w-32 rounded-[50%] bg-gradient-to-b from-[#8d8d8d] to-[#4a4a4a]" aria-hidden />
            )}
          </div>
        ) : (
          <svg viewBox="0 0 200 200" className="h-48 w-48" aria-label="Una frente con la cruz de ceniza">
            <circle cx="100" cy="110" r="72" fill="#d9a07a" />
            <path d="M34 92 C36 40 164 40 166 92 C150 64 120 52 100 52 C80 52 50 64 34 92 Z" fill="#2b1a12" />
            <circle cx="76" cy="122" r="6" fill="#3b2314" />
            <circle cx="124" cy="122" r="6" fill="#3b2314" />
            <path d="M82 152 q18 12 36 0" stroke="#8a2c2c" strokeWidth="4" fill="none" strokeLinecap="round" />
            <motion.path d="M100 60 V98" stroke="#4a4a4a" strokeWidth="9" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
            {paso === 4 && <motion.path d="M84 76 H116" stroke="#4a4a4a" strokeWidth="9" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />}
          </svg>
        )}
      </div>
      <div className="mt-4 flex justify-center">
        {paso === 0 && <Boton onClick={() => setPaso(1)}>🔥 Quemar el ramo</Boton>}
        {paso === 2 && <Boton onClick={() => setPaso(3)}>☝️ Trazar la cruz en la frente</Boton>}
        {paso === 3 && <Boton onClick={() => setPaso(4)}>Completar la cruz ✝️</Boton>}
      </div>
      {paso === 4 && (
        <Final>
          <b>«Conviértete y cree en el Evangelio»</b> (Mc 1,15), o también: <b>«Recuerda que eres polvo y al polvo volverás»</b> (Gn 3,19). No es para asustarte: eres pequeño, pero muy amado. El ramo con el que aclamaste a Jesús hoy es ceniza, y dentro de 40 días tendrás un ramo nuevo en la mano.
        </Final>
      )}
    </Marco>
  );
}

/* ─────────────── 2. Mis tres compromisos ─────────────── */

const TRES = [
  { id: "oracion", emoji: "🙏", titulo: "Oración", sub: "Con Dios", opciones: ["10 minutos de oración al despertar", "Leer el Evangelio del día", "Rezar el Rosario una vez por semana", "Visitar al Santísimo los domingos"] },
  { id: "ayuno", emoji: "🍞", titulo: "Ayuno", sub: "Conmigo", opciones: ["Una hora menos de redes cada día", "Sin dulces ni gaseosas", "Ayuno de quejas y críticas", "Sin audífonos al caminar: más silencio"] },
  { id: "limosna", emoji: "❤️", titulo: "Limosna", sub: "Con los demás", opciones: ["Guardar mis ahorros para alguien que lo necesite", "Llamar o visitar a un abuelito solo", "Ayudar en casa sin que me lo pidan", "Donar ropa en buen estado"] },
] as const;
const KEY_TRES = "camino-cuaresma-tres";

function Tres() {
  const [sel, setSel] = useState<Record<string, string | null>>({ oracion: null, ayuno: null, limosna: null });
  useEffect(() => setSel((s) => ({ ...s, ...leer(KEY_TRES, {}) })), []);
  const poner = (k: string, v: string) => {
    const n = { ...sel, [k]: v };
    setSel(n);
    guardar(KEY_TRES, n);
  };
  const listo = TRES.every((t) => sel[t.id]);
  return (
    <Marco kicker="Tu plan de Cuaresma" titulo="Elige tus tres compromisos" pista="Jesús nos da tres herramientas (Mt 6,1-18). Elige una de cada una: pequeña, concreta y que sí puedas cumplir.">
      <div className="space-y-4">
        {TRES.map((t) => (
          <div key={t.id} className="rounded-2xl bg-black/20 p-4">
            <p className="mb-2 font-semibold">
              <span className="mr-1 text-xl" aria-hidden>
                {t.emoji}
              </span>
              {t.titulo} <span className="text-sm font-normal text-white/60">· {t.sub}</span>
            </p>
            <Chips opciones={[...t.opciones]} valor={sel[t.id]} onChange={(v) => poner(t.id, v)} />
          </div>
        ))}
      </div>
      {listo && (
        <Final>
          🎒 Guardado en tu mochila. Los volverás a ver el Domingo de Ramos. La oración te une a Dios, el ayuno te hace libre y la limosna te abre a los demás: «la oración, el ayuno y la limosna» expresan la conversión con uno mismo, con Dios y con los demás (Catecismo 1434).
        </Final>
      )}
    </Marco>
  );
}

/* ─────────────── 3. Conversión: darse la vuelta ─────────────── */

function Vuelta() {
  const [v, setV] = useState(0);
  const vuelto = v > 8;
  const casa = v >= 100;
  const x = vuelto ? 8 + (v / 100) * 60 : 8 - v * 0.4;
  const padre = v > 55 ? 88 - ((v - 55) / 45) * 14 : 88;
  return (
    <Marco kicker="Convertirse" titulo="Darse la vuelta" pista="En griego, conversión se dice «metanoia»: cambiar de mente y de rumbo. Desliza para que el hijo se dé la vuelta y vuelva a casa.">
      <div className="relative h-40 overflow-hidden rounded-3xl bg-gradient-to-r from-[#3a2c1c] via-[#6b5a3a] to-[#f1d597]">
        <span className="absolute bottom-3 left-2 text-3xl" aria-hidden>
          🐖
        </span>
        <span className="absolute bottom-3 right-2 text-4xl" aria-hidden>
          🏠
        </span>
        <motion.span className="absolute bottom-3 text-4xl" animate={{ left: `${padre}%` }} aria-hidden>
          {casa ? "" : "👴🏽"}
        </motion.span>
        <motion.span className="absolute bottom-3 text-4xl" animate={{ left: `${casa ? 74 : x}%`, scaleX: vuelto ? -1 : 1 }} aria-hidden>
          {casa ? "🫂" : "🚶🏽"}
        </motion.span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={v}
        onChange={(e) => setV(Number(e.target.value))}
        aria-label="Volver a casa"
        className="mt-4 w-full accent-[#f5b83d]"
      />
      <p className="mt-1 text-center text-sm text-white/70">{casa ? "¡En casa!" : vuelto ? "Va de regreso… ¡y el padre sale corriendo a su encuentro!" : "Se aleja de casa…"}</p>
      {casa && (
        <Final>
          «Cuando todavía estaba lejos, su padre lo vio, se conmovió, corrió a su encuentro, lo abrazó y lo besó» (Lc 15,20). Convertirse no es hacerse perfecto de golpe: es darse la vuelta hacia un Padre que ya te está esperando. Jesús lo pide desde el principio: «Conviértanse y crean en el Evangelio» (Mc 1,15). Es un camino de toda la vida (Catecismo 1427-1429).
        </Final>
      )}
    </Marco>
  );
}

/* ─────────────── 4. Haz silencio y escucha ─────────────── */

const SEG_SILENCIO = 20;

function Escuchar() {
  const [t, setT] = useState(0);
  const [apretando, setApretando] = useState(false);
  const listo = t >= SEG_SILENCIO;
  useEffect(() => {
    if (!apretando || listo) return;
    const id = setInterval(() => setT((v) => v + 0.1), 100);
    return () => clearInterval(id);
  }, [apretando, listo]);
  const soltar = () => {
    setApretando(false);
    if (!listo) setT(0);
  };
  const frases = ["Respira…", "Deja el ruido afuera…", "Dios también habla en el silencio…", "«Este es mi Hijo amado: escúchenlo» (Mc 9,7)"];
  const f = frases[Math.min(frases.length - 1, Math.floor((t / SEG_SILENCIO) * frases.length))];
  return (
    <Marco oscuro kicker="Escuchar" titulo="20 segundos de silencio" pista="Mantén presionado el botón sin soltarlo. Si lo sueltas, empieza otra vez: el silencio también se aprende.">
      <div className="grid place-items-center py-4">
        <button
          type="button"
          onPointerDown={() => setApretando(true)}
          onPointerUp={soltar}
          onPointerLeave={soltar}
          onContextMenu={(e) => e.preventDefault()}
          disabled={listo}
          className="relative grid h-40 w-40 touch-none select-none place-items-center rounded-full bg-white/10 ring-2 ring-white/20"
          aria-label="Mantén presionado para hacer silencio"
        >
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="50" cy="50" r="46" fill="none" stroke="#f5b83d" strokeWidth="5" strokeDasharray={289} strokeDashoffset={(289 * (1 - Math.min(1, t / SEG_SILENCIO))).toFixed(1)} strokeLinecap="round" />
          </svg>
          <span className="text-5xl" aria-hidden>
            {listo ? "✨" : "🤫"}
          </span>
        </button>
        <AnimatePresence mode="wait">
          <motion.p key={listo ? "fin" : f} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4 min-h-12 text-center font-display text-lg italic">
            {listo ? "Lo escuchaste." : apretando ? f : "Mantén presionado"}
          </motion.p>
        </AnimatePresence>
      </div>
      {listo && (
        <Final>
          En el monte, el Padre no dijo «miren» sino «escúchenlo». En Semana Santa escucharás la Pasión dos veces, el Domingo de Ramos y el Viernes Santo: entrénate desde ya a escuchar sin distraerte. «La fe viene de escuchar la Palabra» (Rm 10,17).
        </Final>
      )}
    </Marco>
  );
}

/* ─────────────── 5. Examen de conciencia ─────────────── */

const EXAMEN = [
  { titulo: "🙏 Con Dios", items: ["¿Le dedico tiempo a Dios o solo me acuerdo cuando necesito algo?", "¿Falté a Misa el domingo sin un motivo serio?", "¿Usé el nombre de Dios sin respeto?"] },
  { titulo: "👥 Con los demás", items: ["¿Traté mal a mi familia o respondí con groserías?", "¿Hablé mal de alguien, dentro o fuera de las redes?", "¿Mentí o tomé algo que no era mío?", "¿Pasé de largo ante alguien que necesitaba ayuda?"] },
  { titulo: "🪞 Conmigo", items: ["¿Cuidé mi cuerpo y mi mirada, también en el celular?", "¿Me dejé llevar por la pereza en mis deberes?", "¿Guardo rencor sin querer perdonar?"] },
];
const PASOS_CONFESION = [
  ["🔍", "Examen de conciencia", "Lo que acabas de hacer: mirar tu vida con la luz de Dios."],
  ["💔", "Dolor de los pecados", "Arrepentirte de verdad, porque ofendiste a quien te ama."],
  ["🧭", "Propósito de enmienda", "Decidir cambiar, con la ayuda de Dios."],
  ["🗣️", "Decir los pecados al sacerdote", "Él escucha en nombre de Jesús y nunca puede contarlo (secreto de confesión)."],
  ["🙏", "Cumplir la penitencia", "La oración u obra que te indique el sacerdote."],
];

function Examen() {
  const [marcados, setMarcados] = useState<Set<string>>(new Set());
  const [pasos, setPasos] = useState(false);
  const toggle = (k: string) =>
    setMarcados((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });
  return (
    <Marco kicker="Prepárate para confesarte" titulo="Tu examen de conciencia" pista="🔒 Privado: nadie lo ve y no se guarda nada. Marca lo que quieras llevar a la confesión.">
      <div className="space-y-3">
        {EXAMEN.map((g) => (
          <div key={g.titulo} className="rounded-2xl bg-black/20 p-4">
            <p className="mb-2 font-semibold">{g.titulo}</p>
            <ul className="space-y-2">
              {g.items.map((it) => (
                <li key={it}>
                  <button type="button" onClick={() => toggle(it)} aria-pressed={marcados.has(it)} className="flex w-full items-start gap-3 rounded-xl p-2 text-left text-[15px] hover:bg-white/5">
                    <span className={cn("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border-2", marcados.has(it) ? "border-[#f5b83d] bg-[#f5b83d] text-[#3b2600]" : "border-white/40")}>
                      {marcados.has(it) && <Check className="h-4 w-4" aria-hidden />}
                    </span>
                    {it}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {!pasos && <Boton onClick={() => setPasos(true)}>¿Y ahora cómo me confieso? 👉</Boton>}
        {marcados.size > 0 && (
          <Boton tono="vidrio" onClick={() => setMarcados(new Set())}>
            <RotateCcw className="h-4 w-4" /> Borrar todo
          </Boton>
        )}
      </div>
      {pasos && (
        <motion.ol initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 space-y-2">
          {PASOS_CONFESION.map(([e, t, d], i) => (
            <motion.li key={t} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }} className="flex gap-3 rounded-2xl bg-white/[0.07] p-3">
              <span className="text-2xl" aria-hidden>
                {e}
              </span>
              <span>
                <b>
                  {i + 1}. {t}
                </b>
                <span className="block text-sm text-white/75">{d}</span>
              </span>
            </motion.li>
          ))}
          <Final>
            El sacerdote te da la absolución: tus pecados quedan perdonados de verdad (Catecismo 1449-1460). Intenta confesarte antes de la Semana Santa: así llegas con el corazón limpio a la Pascua. La Iglesia pide confesarse al menos una vez al año (Catecismo 2042).
          </Final>
        </motion.ol>
      )}
    </Marco>
  );
}

/* ─────────────── 6. Las 8 cartas de la Semana Santa ─────────────── */

const SEMANA = [
  { dia: "Domingo de Ramos", emoji: "🌿", que: "Jesús entra en Jerusalén. Bendecimos los ramos y escuchamos la Pasión.", vive: "Ve a Misa con tu ramo." },
  { dia: "Lunes Santo", emoji: "🏺", que: "En Betania, María unge los pies de Jesús con un perfume carísimo (Jn 12,1-11).", vive: "Dale a Jesús lo mejor de tu tiempo." },
  { dia: "Martes Santo", emoji: "🐓", que: "Jesús anuncia la traición de Judas y las negaciones de Pedro (Jn 13,21-38).", vive: "Confiésate esta semana." },
  { dia: "Miércoles Santo", emoji: "💰", que: "Judas vende a Jesús por treinta monedas (Mt 26,14-25).", vive: "¿Qué cosas pesan más que Jesús en tu vida?" },
  { dia: "Jueves Santo", emoji: "🍞", que: "Última Cena: Jesús nos deja la Eucaristía y el sacerdocio, y lava los pies. Por la tarde empieza el Triduo Pascual.", vive: "Misa de la Cena del Señor y velar con Jesús." },
  { dia: "Viernes Santo", emoji: "✝️", que: "Jesús muere en la cruz. No hay Misa: la celebración de la Pasión y la adoración de la cruz.", vive: "Ayuno, abstinencia y silencio." },
  { dia: "Sábado Santo", emoji: "🤍", que: "Silencio junto al sepulcro, con María. De noche, la Vigilia Pascual: «la madre de todas las vigilias».", vive: "Espera en silencio y ve a la Vigilia." },
  { dia: "Domingo de Pascua", emoji: "☀️", que: "¡Jesús resucitó! Empiezan los 50 días de Pascua, hasta Pentecostés.", vive: "¡Fiesta! Cuéntale a alguien que Él vive." },
];

function Semana() {
  const [vistas, setVistas] = useState<Set<number>>(new Set());
  const todas = vistas.size === SEMANA.length;
  return (
    <Marco kicker="La semana más importante del año" titulo="Voltea las 8 cartas" pista="Toca cada carta: qué celebra la Iglesia ese día y cómo vivirlo.">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SEMANA.map((c, i) => {
          const on = vistas.has(i);
          return (
            <button
              key={c.dia}
              type="button"
              onClick={() => setVistas((s) => new Set(s).add(i))}
              aria-expanded={on}
              className={cn(
                "min-h-36 rounded-2xl border p-3 text-left transition",
                on ? "border-[#f5b83d]/60 bg-[#fff6dc] text-[#3b2600]" : "border-white/20 bg-white/[0.08] text-white hover:bg-white/15",
                i >= 4 && !on && "bg-[#5b1d2a]/60",
              )}
            >
              <span className="text-3xl" aria-hidden>
                {c.emoji}
              </span>
              <span className="mt-1 block text-sm font-bold leading-tight">{c.dia}</span>
              {on ? (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 block text-[13px] leading-snug">
                  {c.que}
                  <span className="mt-1 block font-semibold text-[#8a5d14]">👉 {c.vive}</span>
                </motion.span>
              ) : (
                <span className="mt-1 block text-xs text-white/60">Toca para ver</span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-center text-sm text-white/70">
        {vistas.size}/{SEMANA.length} cartas
      </p>
      {todas && (
        <Final>
          Las cartas rojas son el <b>Triduo Pascual</b>: desde la tarde del Jueves hasta el Domingo de Pascua. Es «la cumbre de todo el año litúrgico» (Normas del año litúrgico, 18; Catecismo 1168). Todo lo que hacemos en estos 40 días es para llegar ahí con el corazón preparado.
        </Final>
      )}
    </Marco>
  );
}

/* ─────────────── 7. El Triduo: tres velas, una sola Pascua ─────────────── */

const VELAS = [
  { dia: "Jueves (tarde)", texto: "Cristo se entrega: la Cena del Señor.", nota: "La Misa no termina con la bendición final: Jesús queda en el monumento." },
  { dia: "Viernes", texto: "Cristo muere en la cruz por nosotros.", nota: "La celebración empieza en silencio y termina sin despedida." },
  { dia: "Sábado (noche) y Domingo", texto: "Cristo resucita: la Vigilia Pascual.", nota: "En la oscuridad se enciende el fuego nuevo." },
];

function Triduo() {
  const [luz, setLuz] = useState(0);
  const todas = luz >= VELAS.length;
  return (
    <Marco oscuro kicker="Triduo Pascual" titulo="Tres días, una sola celebración" pista="Enciende las tres velas, una por una.">
      <div className="grid grid-cols-3 gap-2">
        {VELAS.map((v, i) => {
          const on = i < luz;
          return (
            <button key={v.dia} type="button" disabled={i !== luz} onClick={() => setLuz(i + 1)} className="flex flex-col items-center rounded-2xl p-2 text-center disabled:cursor-default">
              <span className="relative text-5xl" aria-hidden>
                {on && <motion.span className="absolute -inset-4 rounded-full bg-[#ffd36e]/40 blur-lg" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.6, repeat: Infinity }} />}
                <span className={cn("relative", !on && "opacity-40 grayscale")}>🕯️</span>
              </span>
              <span className="mt-2 text-xs font-bold uppercase tracking-wide text-[#f5c867]">{v.dia}</span>
              {on ? (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 text-[13px] leading-snug">
                  {v.texto}
                  <span className="mt-1 block text-[12px] text-white/60">{v.nota}</span>
                </motion.span>
              ) : (
                i === luz && <span className="mt-1 text-xs text-white/70">Toca para encender</span>
              )}
            </button>
          );
        })}
      </div>
      {todas && (
        <Final>
          No son tres fiestas distintas: es <b>una sola celebración</b> que dura tres días, el paso de Jesús de la muerte a la vida. Por eso la Misa del Jueves no termina con la bendición final, el Viernes empieza en silencio y la Vigilia del Sábado lo corona. La Iglesia la llama «el Triduo del Señor crucificado, sepultado y resucitado» (Catecismo 1168-1169).
        </Final>
      )}
    </Marco>
  );
}

/* ─────────────── 8. Domingo de Ramos paso a paso ─────────────── */

function Ramos() {
  const reduce = useReducedMotion();
  const [paso, setPaso] = useState(0);
  const [gotas, setGotas] = useState(0);
  const [hosannas, setHosannas] = useState(0);
  const [grito, setGrito] = useState(false);
  const escenas = ["Bendición de los ramos", "La procesión", "El grito que cambia", "La Pasión"];
  return (
    <Marco kicker="Domingo de Ramos" titulo={`${paso + 1}. ${escenas[paso]}`} pista={`Escena ${paso + 1} de 4`}>
      <div className="relative grid min-h-52 place-items-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#5d88c9] to-[#e9d5a1] p-4 text-center text-[#1c0b24]">
        {paso === 0 && (
          <button type="button" onClick={() => setGotas((g) => g + 1)} className="flex flex-col items-center" aria-label="Bendecir los ramos con agua">
            <span className="relative text-7xl" aria-hidden>
              🌿
              {Array.from({ length: Math.min(gotas, 6) }, (_, k) => (
                <motion.span key={k} className="absolute text-xl" style={{ left: `${10 + k * 14}%` }} initial={{ top: -30, opacity: 1 }} animate={{ top: 60, opacity: 0 }} transition={{ duration: 0.9 }}>
                  💧
                </motion.span>
              ))}
            </span>
            <span className="mt-2 text-sm font-semibold">{gotas < 3 ? "Toca para rociar agua bendita" : "¡Ramos bendecidos!"}</span>
          </button>
        )}
        {paso === 1 && (
          <button type="button" onClick={() => setHosannas((h) => h + 1)} className="flex flex-col items-center" aria-label="Agitar el ramo">
            <motion.span key={hosannas} className="text-7xl" animate={reduce ? {} : { rotate: [0, -20, 20, 0] }} transition={{ duration: 0.4 }} aria-hidden>
              🌿
            </motion.span>
            <span className="mt-1 text-3xl" aria-hidden>
              🫏
            </span>
            <span className="mt-2 font-display text-2xl font-bold">{hosannas > 0 ? "¡Hosanna!" : "Toca para agitar tu ramo"}</span>
            <span className="text-sm">{hosannas}/5</span>
          </button>
        )}
        {paso === 2 && (
          <button type="button" onClick={() => setGrito(true)} className="flex flex-col items-center" aria-label="Pasan cinco días">
            <span className="text-5xl" aria-hidden>
              👥👥👥
            </span>
            <AnimatePresence mode="wait">
              <motion.span key={grito ? "c" : "h"} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className={cn("mt-3 font-display text-3xl font-bold", grito && "text-[#8e1b1b]")}>
                {grito ? "«¡Crucifícalo!»" : "«¡Hosanna!»"}
              </motion.span>
            </AnimatePresence>
            {!grito && <span className="mt-2 text-sm font-semibold">Toca: pasan solo cinco días…</span>}
          </button>
        )}
        {paso === 3 && (
          <div>
            <span className="text-6xl" aria-hidden>
              📖✝️
            </span>
            <p className="mt-2 text-sm font-semibold">Ese mismo domingo se lee la Pasión. Este año, la de San Marcos (Mc 14–15).</p>
          </div>
        )}
      </div>
      <div className="mt-3 min-h-16 text-[15px] leading-relaxed text-white/85">
        {paso === 0 && "La celebración empieza fuera del templo. El sacerdote bendice los ramos: no son adorno, son para aclamar a Jesús como Rey."}
        {paso === 1 && "Caminamos en procesión hacia el templo, como la gente de Jerusalén. «Hosanna» quiere decir «¡Sálvanos!». Jesús entra humilde, montado en un burrito, como anunció el profeta (Za 9,9; Mc 11,1-10)."}
        {paso === 2 && (grito ? "La misma multitud que gritó «Hosanna» gritó «¡Crucifícalo!» (Mc 15,13). ¿Cuántas veces yo también alabo a Jesús en la iglesia y lo niego afuera?" : "Mira lo que pasó pocos días después…")}
        {paso === 3 && "Por eso Ramos tiene dos caras: la alegría del Rey que llega y la cruz que lo espera. Es la puerta de la Semana Santa (Catecismo 559-560). Lleva tu ramo a casa y ponlo junto a una cruz: el próximo año será la ceniza."}
      </div>
      <div className="mt-3 flex justify-between gap-2">
        <Boton tono="vidrio" onClick={() => setPaso((p) => Math.max(0, p - 1))} disabled={paso === 0}>
          👈
        </Boton>
        {paso < 3 && (
          <Boton onClick={() => setPaso((p) => p + 1)} disabled={(paso === 0 && gotas < 3) || (paso === 1 && hosannas < 5) || (paso === 2 && !grito)}>
            Siguiente escena 👉
          </Boton>
        )}
      </div>
    </Marco>
  );
}

/* ─────────────── 9. El perfume de Betania ─────────────── */

function Perfume() {
  const reduce = useReducedMotion();
  const [golpes, setGolpes] = useState(0);
  const [doy, setDoy] = useState<string | null>(null);
  const roto = golpes >= 3;
  return (
    <Marco kicker="Lunes, Martes y Miércoles Santo" titulo="El perfume que llenó la casa" pista="Seis días antes de la Pascua, en Betania, María tomó un perfume carísimo… Toca el frasco tres veces para romperlo.">
      <div className="relative grid h-48 place-items-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#3b2346] to-[#8c5a7a]">
        {roto &&
          !reduce &&
          Array.from({ length: 10 }, (_, k) => (
            <motion.span
              key={k}
              className="absolute h-24 w-24 rounded-full bg-[#ffd6f0]/20 blur-xl"
              initial={{ scale: 0, opacity: 0.8 }}
              animate={{ scale: 3, opacity: 0, x: (k - 5) * 30, y: -40 }}
              transition={{ duration: 2.4, repeat: Infinity, delay: k * 0.24 }}
              aria-hidden
            />
          ))}
        <motion.button
          type="button"
          onClick={() => setGolpes((g) => g + 1)}
          disabled={roto}
          animate={golpes > 0 && !roto && !reduce ? { rotate: [0, -8, 8, 0] } : {}}
          key={golpes}
          className="relative text-7xl"
          aria-label="Romper el frasco de perfume"
        >
          {roto ? "💐" : "🏺"}
        </motion.button>
        <p className="absolute bottom-3 text-sm font-semibold text-white">{roto ? "«La casa se llenó del olor del perfume» (Jn 12,3)" : `${golpes}/3`}</p>
      </div>
      {roto && (
        <>
          <p className="mt-4 text-[15px] leading-relaxed text-white/85">
            Judas dijo que era un desperdicio. Jesús la defendió: ella le dio lo más valioso que tenía. Son los días antes de la Pascua: el lunes, este perfume; el martes, Jesús anuncia que Judas lo traicionará y Pedro lo negará (Jn 13); el miércoles, Judas lo vende por treinta monedas (Mt 26,14-16).
          </p>
          <p className="mt-3 font-semibold">¿Qué le das tú a Jesús esta semana?</p>
          <div className="mt-2">
            <Chips opciones={["Mi tiempo, sin celular", "Mi confesión", "Mi silencio", "Mi servicio a alguien"]} valor={doy} onChange={setDoy} />
          </div>
          {doy && <Final>Esos tres días no son «días normales»: son para prepararse. Ordena tu casa y tu corazón, confiésate si todavía no lo hiciste y baja el ruido. Tu perfume de hoy: {doy.toLowerCase()}.</Final>}
        </>
      )}
    </Marco>
  );
}

/* ─────────────── 10. Jueves Santo ─────────────── */

const SEG_VELAR = 60;

function Jueves() {
  const [lavados, setLavados] = useState(0);
  const [quien, setQuien] = useState<string | null>(null);
  const [t, setT] = useState<number | null>(null);
  const fin = t !== null && t >= SEG_VELAR;
  useEffect(() => {
    if (t === null || fin) return;
    const id = setInterval(() => setT((v) => (v ?? 0) + 1), 1000);
    return () => clearInterval(id);
  }, [t, fin]);
  const dormidos = t === null ? 0 : Math.min(3, Math.floor(t / 15));
  return (
    <Marco kicker="Jueves Santo" titulo="La cena que no termina" pista="Jesús toma una jarra y una toalla, y lava los pies a sus amigos. Toca la jarra.">
      <div className="grid h-36 place-items-center rounded-3xl bg-gradient-to-b from-[#3a2a1c] to-[#7a5a36]">
        <div className="flex items-end gap-4">
          <motion.button type="button" whileTap={{ rotate: -30 }} onClick={() => setLavados((l) => Math.min(3, l + 1))} className="text-6xl" aria-label="Lavar los pies">
            🫗
          </motion.button>
          <span className="text-4xl" aria-hidden>
            {["🦶🦶🦶", "✨🦶🦶", "✨✨🦶", "✨✨✨"][lavados]}
          </span>
        </div>
      </div>
      {lavados >= 3 && (
        <>
          <p className="mt-3 text-[15px] leading-relaxed text-white/85">
            «Si yo, el Maestro, les he lavado los pies, también ustedes deben lavarse los pies unos a otros» (Jn 13,14). Esa noche Jesús nos dejó la <b>Eucaristía</b> y el <b>sacerdocio</b>, y el mandamiento del amor (Catecismo 610-611, 1337). ¿A quién le lavarás los pies esta semana?
          </p>
          <div className="mt-2">
            <Chips opciones={["A mi mamá o mi papá", "A un hermano", "A un compañero que nadie ayuda", "A alguien pobre de mi barrio"]} valor={quien} onChange={setQuien} />
          </div>
        </>
      )}
      {quien && (
        <div className="mt-5 rounded-3xl bg-gradient-to-b from-[#07060f] to-[#1a1030] p-4 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5c867]">Getsemaní · después de la cena</p>
          <p className="mt-2 text-4xl" aria-hidden>
            {"🧎🏽"} {["🧍🧍🧍", "😴🧍🧍", "😴😴🧍", "😴😴😴"][dormidos]}
          </p>
          {t === null ? (
            <div className="mt-3">
              <p className="text-sm text-white/75">Los discípulos se durmieron. ¿Te quedas un minuto despierto con Jesús?</p>
              <div className="mt-3">
                <Boton onClick={() => setT(0)}>Me quedo contigo 🕯️</Boton>
              </div>
            </div>
          ) : fin ? (
            <Final>
              «¿No pudieron velar ni una hora conmigo?» (Mc 14,37). Después de la Misa del Jueves Santo, Jesús queda en el monumento: ve a acompañarlo un rato. Esa noche empieza el Triduo Pascual.
            </Final>
          ) : (
            <p className="mt-3 font-display text-2xl">{SEG_VELAR - t} s</p>
          )}
        </div>
      )}
    </Marco>
  );
}

/* ─────────────── 11. Viernes Santo ─────────────── */

const PALABRAS = [
  ["«Padre, perdónalos, porque no saben lo que hacen»", "Lc 23,34"],
  ["«Hoy estarás conmigo en el paraíso»", "Lc 23,43"],
  ["«Mujer, ahí tienes a tu hijo… Ahí tienes a tu madre»", "Jn 19,26-27"],
  ["«Dios mío, Dios mío, ¿por qué me has abandonado?»", "Mc 15,34"],
  ["«Tengo sed»", "Jn 19,28"],
  ["«Todo está cumplido»", "Jn 19,30"],
  ["«Padre, en tus manos encomiendo mi espíritu»", "Lc 23,46"],
];

function Cruz() {
  const [velo, setVelo] = useState(0);
  const [adoro, setAdoro] = useState(false);
  const [vistas, setVistas] = useState(0);
  const descubierta = velo >= 3;
  return (
    <Marco oscuro kicker="Viernes Santo" titulo="Miren el árbol de la cruz" pista="En la celebración de la Pasión, la cruz se descubre en tres tiempos. Toca tres veces para quitar el velo morado.">
      <div className="relative mx-auto grid h-56 w-48 place-items-center">
        <svg viewBox="0 0 120 160" className="h-full" aria-label="La cruz">
          <rect x="52" y="8" width="16" height="148" rx="3" fill="#7a4a24" />
          <rect x="18" y="38" width="84" height="15" rx="3" fill="#7a4a24" />
          <motion.rect x="8" y="0" width="104" height="160" rx="10" fill="#5b2a7a" initial={{ y: 0, opacity: 1 }} animate={{ y: velo * 54, opacity: descubierta ? 0 : 1 }} transition={{ duration: 0.6 }} />
        </svg>
        {!descubierta && (
          <button type="button" onClick={() => setVelo((v) => v + 1)} className="absolute inset-0" aria-label="Descubrir la cruz">
            <span className="sr-only">Descubrir</span>
          </button>
        )}
      </div>
      {descubierta && !adoro && (
        <div className="text-center">
          <p className="font-display text-lg italic">«Miren el árbol de la cruz, donde estuvo clavada la salvación del mundo.»</p>
          <p className="mt-1 font-semibold text-[#f5c867]">— Vengan y adoremos.</p>
          <div className="mt-3">
            <Boton onClick={() => setAdoro(true)}>🧎 Adorar la cruz</Boton>
          </div>
        </div>
      )}
      {adoro && (
        <>
          <p className="text-center text-[15px] text-white/85">Cada uno pasa, se arrodilla o besa la cruz. Hoy no se celebra la Misa en ninguna iglesia del mundo. Es día de <b>ayuno y abstinencia</b>, y de silencio.</p>
          <p className="mt-4 text-center font-semibold">Las 7 palabras de Jesús en la cruz (toca para escucharlas)</p>
          <ol className="mt-2 space-y-2">
            {PALABRAS.map(([p, c], i) => (
              <li key={c}>
                <button type="button" disabled={i > vistas} onClick={() => setVistas((v) => Math.max(v, i + 1))} className={cn("w-full rounded-2xl p-3 text-left transition", i < vistas ? "bg-white/[0.08]" : i === vistas ? "bg-[#f5b83d]/20 ring-1 ring-[#f5b83d]/50" : "bg-white/[0.03] opacity-40")}>
                  <span className="font-bold text-[#f5c867]">{i + 1}.</span> {i < vistas ? <span className="font-display italic">{p}</span> : "…"}{" "}
                  {i < vistas && <span className="text-xs text-white/60">({c})</span>}
                </button>
              </li>
            ))}
          </ol>
          {vistas >= PALABRAS.length && (
            <Final>
              «Nadie tiene amor más grande que el que da la vida por sus amigos» (Jn 15,13). Jesús murió por ti, por amor (Catecismo 616). ¿Cómo estar el Viernes Santo? Con el celular apagado un rato, sin música ni fiesta, en la celebración de la Pasión o en el Vía Crucis de tu parroquia, y acompañando a María.
            </Final>
          )}
        </>
      )}
    </Marco>
  );
}

/* ─────────────── 12. La Vigilia Pascual ─────────────── */

const PARTES_VIGILIA = [
  ["🔥", "Lucernario", "Fuego nuevo, el cirio pascual y el Pregón: «¡Exulten!»"],
  ["📖", "Liturgia de la Palabra", "Toda la historia de la salvación. Vuelven el Gloria y el Aleluya."],
  ["💧", "Liturgia bautismal", "Bautizos y renovación de nuestras promesas del bautismo."],
  ["🍞", "Liturgia eucarística", "La primera Eucaristía de la Pascua."],
];
const N_VELAS = 10;

function Vigilia() {
  const [cirio, setCirio] = useState(false);
  const [velas, setVelas] = useState<Set<number>>(new Set());
  const todas = velas.size === N_VELAS;
  const luz = cirio ? 0.15 + (velas.size / N_VELAS) * 0.85 : 0;
  return (
    <Marco oscuro kicker="Sábado Santo" titulo="La madre de todas las vigilias" pista="Todo el día es silencio junto al sepulcro, con María. De noche, el templo a oscuras… Enciende el cirio pascual.">
      <div className="relative h-64 overflow-hidden rounded-3xl bg-black">
        <motion.div className="absolute inset-0 bg-gradient-to-t from-[#ffcf6e] via-[#a05a1c] to-transparent" animate={{ opacity: luz }} transition={{ duration: 0.6 }} aria-hidden />
        <button type="button" onClick={() => setCirio(true)} disabled={cirio} className="absolute left-1/2 top-4 -translate-x-1/2 text-center" aria-label="Encender el cirio pascual">
          <span className="block text-5xl">{cirio ? "🕯️" : "🪔"}</span>
          <span className="text-xs font-bold text-[#ffe7a3]">{cirio ? "«Luz de Cristo»" : "Toca el cirio"}</span>
        </button>
        {cirio &&
          Array.from({ length: N_VELAS }, (_, k) => {
            const on = velas.has(k);
            return (
              <button
                key={k}
                type="button"
                onClick={() => setVelas((s) => new Set(s).add(k))}
                className="absolute text-2xl"
                style={{ left: `${6 + (k % 5) * 19}%`, top: `${52 + Math.floor(k / 5) * 22}%` }}
                aria-label="Pasar la luz"
              >
                <span className={cn(!on && "opacity-30 grayscale")}>🕯️</span>
              </button>
            );
          })}
      </div>
      <p className="mt-2 text-center text-sm text-white/70">{!cirio ? "" : todas ? "«Luz de Cristo» — «Demos gracias a Dios»" : `Pasa la luz a los demás: ${velas.size}/${N_VELAS}`}</p>
      {todas && (
        <>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {PARTES_VIGILIA.map(([e, t, d], i) => (
              <motion.li key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} className="rounded-2xl bg-white/[0.08] p-3">
                <b>
                  {e} {i + 1}. {t}
                </b>
                <span className="block text-sm text-white/75">{d}</span>
              </motion.li>
            ))}
          </ol>
          <Final>
            San Agustín la llamó «la madre de todas las vigilias». Una sola llama enciende a todos, y la luz no disminuye: así es Cristo resucitado. Esa noche renovarás las promesas de tu bautismo. Lleva la vela que ganaste en tu mochila.
          </Final>
        </>
      )}
    </Marco>
  );
}

/* ─────────────── 13. Pascua: el sepulcro vacío ─────────────── */

function Sepulcro() {
  const [abierto, setAbierto] = useState(false);
  const zona = useRef<HTMLDivElement>(null);
  return (
    <Marco kicker="Domingo de Pascua" titulo="Muy temprano, el primer día de la semana…" pista="Las mujeres iban preguntándose: «¿Quién nos moverá la piedra?» (Mc 16,3). Arrastra la piedra.">
      <div ref={zona} className="relative h-52 overflow-hidden rounded-3xl bg-gradient-to-b from-[#f7c873] via-[#f3a95f] to-[#6f7f55]">
        <div className="absolute bottom-0 left-1/2 h-36 w-40 -translate-x-1/2 rounded-t-full bg-[#6b5b4b]">
          <div className={cn("absolute bottom-0 left-1/2 h-24 w-20 -translate-x-1/2 rounded-t-full transition-colors duration-700", abierto ? "bg-[#fff6dc]" : "bg-[#1f1a16]")}>
            {abierto && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute bottom-2 left-1/2 -translate-x-1/2 text-2xl" aria-hidden>
                🤍
              </motion.span>
            )}
          </div>
        </div>
        <motion.div
          drag="x"
          dragConstraints={zona}
          dragElastic={0.1}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 60) setAbierto(true);
          }}
          animate={abierto ? { x: 110 } : undefined}
          className="absolute bottom-1 left-1/2 grid h-24 w-24 -translate-x-1/2 cursor-grab touch-none place-items-center rounded-full bg-gradient-to-br from-[#9a8b7a] to-[#5e5246] shadow-xl active:cursor-grabbing"
          aria-label="La piedra del sepulcro: arrástrala"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setAbierto(true)}
        >
          <span className="text-xs font-bold text-white/70">{abierto ? "" : "⇆"}</span>
        </motion.div>
      </div>
      {abierto && (
        <>
          <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-4 text-center font-display text-3xl font-bold text-[#ffe7a3]">
            «No está aquí. ¡Ha resucitado!»
          </motion.p>
          <p className="text-center text-sm text-white/70">Mc 16,6</p>
          <div className="mt-4 grid grid-cols-4 gap-2 text-center text-xs sm:grid-cols-8">
            {["Pascua", "Octava", "3.er dom.", "4.º dom.", "5.º dom.", "6.º dom.", "Ascensión", "Pentecostés"].map((s, i) => (
              <motion.span key={s} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.08 }} className={cn("rounded-xl p-2 font-semibold", i === 7 ? "bg-[#d3302f] text-white" : "bg-white/10")}>
                {i === 7 ? "🔥" : i === 0 ? "☀️" : "🕊️"}
                <span className="block">{s}</span>
              </motion.span>
            ))}
          </div>
          <Final>
            La Resurrección es el centro de nuestra fe: «si Cristo no resucitó, nuestra fe no tiene sentido» (1 Co 15,14; Catecismo 638). Esperamos resucitar con Él. Y la fiesta no dura un día: son <b>50 días de Pascua</b>, hasta Pentecostés (16 de mayo de 2027), vividos «como un gran domingo». Estamos llamados a vivir como resucitados: con alegría, perdonando y anunciando que Él vive.
          </Final>
        </>
      )}
    </Marco>
  );
}

/* ─────────────── 14. Mi plan de Semana Santa ─────────────── */

const PLAN = [
  { dia: "🌿 Domingo de Ramos", opciones: ["Ir a Misa con mi ramo", "Escuchar la Pasión sin el celular"] },
  { dia: "🏺 Lunes a Miércoles", opciones: ["Confesarme", "Menos pantalla, más silencio", "Ayudar a preparar la casa"] },
  { dia: "🍞 Jueves Santo", opciones: ["Misa de la Cena del Señor", "Velar con Jesús en el monumento", "Lavar los pies: servir a alguien"] },
  { dia: "✝️ Viernes Santo", opciones: ["Celebración de la Pasión", "Vía Crucis o procesión", "Ayuno y abstinencia", "Una hora de silencio"] },
  { dia: "🤍 Sábado Santo", opciones: ["Acompañar a María en silencio", "Ir a la Vigilia Pascual"] },
  { dia: "☀️ Domingo de Pascua", opciones: ["Misa de Pascua", "Contarle a alguien que Jesús vive", "Celebrar en familia"] },
];
const KEY_PLAN = "camino-cuaresma-plan";

function Plan() {
  const [sel, setSel] = useState<Record<string, string[]>>({});
  const [tres, setTres] = useState<Record<string, string | null>>({});
  useEffect(() => {
    setSel(leer(KEY_PLAN, {}));
    setTres(leer(KEY_TRES, {}));
  }, []);
  const toggle = (dia: string, o: string) => {
    const cur = sel[dia] ?? [];
    const n = { ...sel, [dia]: cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o] };
    setSel(n);
    guardar(KEY_PLAN, n);
  };
  const completos = PLAN.filter((p) => (sel[p.dia] ?? []).length > 0).length;
  const misTres = Object.values(tres).filter(Boolean) as string[];
  return (
    <Marco kicker="¡Llegaste a Jerusalén!" titulo="Tu plan para vivir la Semana Santa" pista="Elige al menos una cosa para cada día. Se guarda en tu celular.">
      {misTres.length > 0 && (
        <div className="mb-4 rounded-2xl border border-white/20 bg-white/[0.06] p-4 text-sm">
          <p className="font-semibold text-[#f5c867]">🎒 Tus compromisos del Miércoles de Ceniza</p>
          <ul className="mt-1 list-disc pl-5 text-white/85">
            {misTres.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="mt-1 text-white/60">¿Cómo te fue? Llévalos hasta la Pascua.</p>
        </div>
      )}
      <div className="space-y-3">
        {PLAN.map((p) => (
          <div key={p.dia} className="rounded-2xl bg-black/20 p-4">
            <p className="mb-2 font-semibold">{p.dia}</p>
            <div className="flex flex-wrap gap-2">
              {p.opciones.map((o) => {
                const on = (sel[p.dia] ?? []).includes(o);
                return (
                  <button
                    key={o}
                    type="button"
                    onClick={() => toggle(p.dia, o)}
                    aria-pressed={on}
                    className={cn("min-h-11 rounded-full border px-4 py-2 text-sm font-semibold", on ? "border-[#f5b83d] bg-[#f5b83d] text-[#3b2600]" : "border-white/25 bg-white/[0.08]")}
                  >
                    {on && <Check className="mr-1 inline h-4 w-4" aria-hidden />}
                    {o}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-2 text-center text-sm text-white/70">{completos}/{PLAN.length} días con plan</p>
      {completos === PLAN.length && <Final>¡Listo! Toma captura de tu plan y compártelo con tu grupo JMV. Los 40 días fueron la preparación: ahora viene lo más importante. Vívelo de verdad.</Final>}
    </Marco>
  );
}

/* ─────────────── Registro ─────────────── */

const MAPA: Record<GestoId, () => React.JSX.Element> = {
  ceniza: Ceniza,
  tres: Tres,
  vuelta: Vuelta,
  escuchar: Escuchar,
  examen: Examen,
  semana: Semana,
  triduo: Triduo,
  ramos: Ramos,
  perfume: Perfume,
  jueves: Jueves,
  cruz: Cruz,
  vigilia: Vigilia,
  sepulcro: Sepulcro,
  plan: Plan,
};

export default function Gesto({ id }: { id: GestoId }) {
  const C = MAPA[id];
  return <C />;
}
