// Imagen para compartir del camino (estado de WhatsApp / historia de Instagram, 1080×1920):
// el color de la zona, el día completado, el avance en un caminito de puntos y la mochila.

import type { Stage } from "./camino";

const W = 1080;
const H = 1920;

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

export async function makeCaminoCard(p: {
  fiestaTitle: string;
  stage: Stage;
  /** "Completé el día 12" */
  headline: string;
  /** Título del día */
  title: string;
  done: number;
  total: number;
  /** Emojis de la mochila: los ganados y los que faltan */
  treasures: { icon: string; got: boolean }[];
  url: string;
}): Promise<Blob> {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d")!;
  await document.fonts?.ready;

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, p.stage.to);
  bg.addColorStop(0.55, p.stage.from);
  bg.addColorStop(1, "#15161d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Título de la dinámica
  ctx.fillStyle = "rgba(0,0,0,0.28)";
  ctx.beginPath();
  ctx.roundRect(90, 110, W - 180, 110, 55);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 44px Georgia, serif";
  ctx.fillText(p.fiestaTitle, W / 2, 165, W - 240);

  // La zona
  ctx.font = "200px system-ui, 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
  ctx.fillText(p.stage.emoji, W / 2, 420);
  ctx.font = "700 40px system-ui, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.fillText(p.stage.name.toUpperCase(), W / 2, 580);

  // Lo que logró
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 76px Georgia, serif";
  ctx.fillText(p.headline, W / 2, 700, W - 120);
  ctx.font = "italic 48px Georgia, serif";
  ctx.fillStyle = "#fff3c4";
  wrap(ctx, `«${p.title}»`, W - 200)
    .slice(0, 3)
    .forEach((l, i) => ctx.fillText(l, W / 2, 800 + i * 62));

  // El caminito: un punto por día, en zigzag
  const cols = 10;
  const rows = Math.ceil(p.total / cols);
  const top = 1040;
  for (let i = 0; i < p.total; i++) {
    const r = Math.floor(i / cols);
    const k = i % cols;
    const col = r % 2 === 0 ? k : cols - 1 - k;
    const x = 150 + col * ((W - 300) / (cols - 1));
    const y = top + r * 80;
    const got = i < p.done;
    ctx.beginPath();
    ctx.arc(x, y, got ? 24 : 16, 0, Math.PI * 2);
    ctx.fillStyle = got ? "#f5c867" : "rgba(255,255,255,0.25)";
    ctx.fill();
    if (got) {
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#9a6504";
      ctx.stroke();
    }
  }
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 46px system-ui, sans-serif";
  ctx.fillText(`${p.done} de ${p.total} días del camino`, W / 2, top + rows * 80 + 40);

  // Mochila
  if (p.treasures.length) {
    const y = top + rows * 80 + 190;
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.roundRect(90, y - 90, W - 180, 180, 40);
    ctx.fill();
    const step = (W - 260) / p.treasures.length;
    ctx.font = "84px system-ui, 'Apple Color Emoji', 'Segoe UI Emoji', sans-serif";
    p.treasures.forEach((t, i) => {
      ctx.globalAlpha = t.got ? 1 : 0.25;
      ctx.fillText(t.icon, 130 + step * (i + 0.5), y + 4);
    });
    ctx.globalAlpha = 1;
  }

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = "600 36px system-ui, sans-serif";
  ctx.fillText("JMV Ecuador · Cuaresma", W / 2, H - 150);
  ctx.font = "700 40px system-ui, sans-serif";
  ctx.fillStyle = "#fff3c4";
  ctx.fillText(p.url, W / 2, H - 95);

  return new Promise((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error("canvas"))), "image/png"));
}
