// Genera los PDF de las guías para el asesor (public/formaciones/guias/<slug>.pdf) a partir de
// las páginas /formacion/<slug>/guia, con Chrome sin ventana. Hay que volver a correrlo cuando
// cambie el contenido de una formación.
//
// Uso:  node scripts/guias-pdf.mjs [URL base] [slug ...]
//       (por defecto http://localhost:3000 y todas las formaciones programadas)
//       CHROME=/ruta/a/chrome si Chrome no está en la ruta habitual.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [base = "http://localhost:3000", ...pedidos] = process.argv.slice(2);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");

// Las formaciones programadas, leídas del registro del catálogo
const catalogo = fs.readFileSync(path.join(raiz, "components/formaciones/catalogo.ts"), "utf8");
const registro = catalogo.slice(catalogo.indexOf("PROGRAMADAS"), catalogo.indexOf("};", catalogo.indexOf("PROGRAMADAS")));
const slugs = pedidos.length ? pedidos : [...registro.matchAll(/^\s*"?([a-z0-9-]+)"?:\s*\{/gm)].map((m) => m[1]);

const chromePath =
  process.env.CHROME ||
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
  ].find((p) => fs.existsSync(p));
if (!chromePath) throw new Error("No encontré Chrome. Indica su ruta con CHROME=...");

const salida = path.join(raiz, "public/formaciones/guias");
fs.mkdirSync(salida, { recursive: true });

const port = 9400 + Math.floor(Math.random() * 400);
const perfil = fs.mkdtempSync(path.join(os.tmpdir(), "guias-"));
const chrome = spawn(chromePath, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${perfil}`, "--no-first-run", "about:blank"]);
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

let pagina;
for (let i = 0; i < 60 && !pagina; i++) {
  try {
    pagina = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
  } catch {
    await espera(250);
  }
}
const ws = new WebSocket(pagina.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r));
let id = 0;
const pendientes = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pendientes.has(m.id)) {
    pendientes.get(m.id)(m);
    pendientes.delete(m.id);
  }
});
const send = (method, params = {}) =>
  new Promise((r) => {
    const i = ++id;
    pendientes.set(i, r);
    ws.send(JSON.stringify({ id: i, method, params }));
  });

await send("Page.enable");
for (const slug of slugs) {
  const url = `${base.replace(/\/+$/, "")}/formacion/${slug}/guia`;
  await send("Page.navigate", { url });
  await espera(4000);
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => true)", awaitPromise: true });
  await espera(800);
  const titulo = (await send("Runtime.evaluate", { expression: "document.querySelector('.guia-doc h1')?.textContent ?? ''", returnByValue: true })).result?.result?.value;
  if (!titulo) {
    console.error(`✗ ${slug}: la página ${url} no cargó la guía`);
    continue;
  }
  const pdf = await send("Page.printToPDF", {
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;font-size:7.5pt;color:#8a97ad;text-align:center;font-family:sans-serif">JMV Ecuador · ${titulo} · Guía para el asesor · <span class="pageNumber"></span>/<span class="totalPages"></span></div>`,
  });
  if (!pdf.result) {
    console.error(`✗ ${slug}:`, pdf.error?.message);
    continue;
  }
  fs.writeFileSync(path.join(salida, `${slug}.pdf`), Buffer.from(pdf.result.data, "base64"));
  console.log(`✓ ${slug}.pdf`);
}
ws.close();
chrome.kill();
process.exit(0);
