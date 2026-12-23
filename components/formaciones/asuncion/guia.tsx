import { CONSEJOS_BASE, DINAMICA_JUEGO, MATERIALES_BASE } from "@/components/formaciones/guia/comun";
import type { GuiaData } from "@/components/formaciones/guia/tipos";
import { AsuntaArte } from "./Asunta";
import {
  ASC,
  COMPROMISOS,
  CONVERSEN_FINAL,
  DEFINICION,
  FUENTES,
  LINEA,
  MALETA,
  ME_LLEVO,
  ORACION,
  P1,
  P2,
  P2B,
  P3,
  PROFUNDIZAR,
  RAPIDAS,
  RAZONAMIENTO,
  SENALES,
  SENALES_CITA,
  SLUG,
  TARJETAS,
  TITULO,
} from "./contenido";

// Guía para el asesor de «María, asunta al cielo»

const mezcla = <T,>(xs: T[]) => xs.map((x, i) => [x, (i * 3 + 1) % xs.length] as const).sort((a, b) => a[1] - b[1]).map(([x]) => x);

export const GUIA: GuiaData = {
  slug: SLUG,
  titulo: TITULO,
  subtitulo: "Llevada en cuerpo y alma a la gloria del cielo",
  fecha: "15 de agosto · Solemnidad de la Asunción de la Virgen María",
  arte: <AsuntaArte glow />,
  objetivo:
    "Que los jóvenes entiendan qué significa que María fue llevada al cielo en cuerpo y alma, sepan mostrar sus fundamentos en la Biblia y en la Tradición de la Iglesia, comprendan cómo María y los santos ya están con Dios aunque esperamos la venida de Jesús, y descubran que su propio cuerpo y su vida tienen un destino de gloria.",
  materiales: [
    ...MATERIALES_BASE,
    "El ícono de la mujer vestida de sol (Anexo 3), impreso o proyectado, y una linterna",
    "Una silla resistente para la dinámica «¿Sube o la llevan?»",
    "Las parejas del Arca (Anexo 4) y las fechas de la línea del tiempo (Anexo 5), recortadas",
    "Una maleta o mochila vacía y las tarjetas del Anexo 6",
    "Papelitos y lapiceros para el compromiso final",
  ],
  consejos: [
    ...CONSEJOS_BASE,
    "En el Momento 9 alguien puede recordar a un ser querido que murió. Da espacio, habla con ternura y con esperanza: si murió en Dios, está vivo para Él.",
    "No hace falta saber todas las respuestas: si sale una pregunta difícil, anótenla y búsquenla juntos en el Catecismo (n. 966-975).",
  ],
  momentos: [
    {
      titulo: "Abrimos el corazón",
      minutos: 3,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["Respiramos despacio… inhala… exhala.", "«Ven, Espíritu Santo, abre nuestra mente y nuestro corazón.»", "María, Madre que ya estás en el cielo, enséñanos a mirar hacia arriba."],
        },
      ],
    },
    {
      titulo: "Una gran señal en el cielo",
      minutos: 7,
      objetivo: "Presentar el tema con la imagen de la mujer vestida de sol (Ap 12,1).",
      bloques: [
        {
          t: "dinamica",
          titulo: "Linterna en la oscuridad",
          material: "El ícono del Anexo 3 y una linterna.",
          pasos: [
            "Apaga la luz. Un joven lee en voz alta Ap 11,19–12,1 mientras otro ilumina el ícono con la linterna.",
            "Pregunta: «¿Qué detalles ven? ¿Quién creen que es esta mujer?».",
            "Cada vez que nombren un detalle (la corona, el sol, la luna, las nubes), ilumínalo y explícalo con la leyenda.",
            "Escribe en la pizarra «Assumpta est Maria»: «María fue llevada al cielo». Asunción viene de «asumir»: ser tomada, llevada por Dios.",
          ],
        },
        { t: "imagen", arte: <AsuntaArte />, ancho: 300, alto: 380, puntos: SENALES.map((e) => ({ x: e.x, y: e.y, titulo: e.titulo, texto: `${e.texto} (${e.cita})` })), titulo: "Leyenda para el asesor" },
        { t: "citas", citas: [SENALES_CITA, DEFINICION] },
      ],
    },
    {
      titulo: "Pregunta 1: ¿en serio, en cuerpo y alma?",
      minutos: 10,
      bloques: [
        { t: "conversen", texto: P1.conversen },
        { t: "pregunta", texto: P1.pregunta, opciones: P1.opciones },
        {
          t: "dinamica",
          titulo: "Tres que llegaron a Dios",
          pasos: [
            "Forma tres grupos y entrega a cada uno una cita: Gn 5,24 (con Heb 11,5) · 2 Re 2,11 · Hch 1,9 (con Lc 24,39).",
            "Que la busquen, la lean y cuenten al resto qué le pasó al protagonista.",
            "Pregunta: «Si Dios lo hizo con ellos, ¿podía hacerlo con su Madre?».",
          ],
        },
        { t: "tabla", cabeza: ["Quién", "Qué cuenta la Biblia"], filas: P1.llevados.map((l) => [`${l.emoji} ${l.titulo} (${l.cita})`, l.texto]) },
        { t: "clave", titulo: `🌱 ${P1.cuerpo.titulo}`, texto: P1.cuerpo.texto },
        { t: "nota", texto: P1.cuerpo.limite },
        { t: "citas", citas: P1.citas },
        { t: "errores", items: P1.errores, titulo: "⚠️ Cuidado con estas ideas" },
      ],
    },
    {
      titulo: "¿Ascensión o Asunción?",
      minutos: 6,
      objetivo: "Que no confundan las dos fiestas: Jesús sube por su poder; María es llevada por Dios.",
      bloques: [
        {
          t: "dinamica",
          titulo: "¿Sube o la llevan?",
          material: "Una silla resistente.",
          pasos: [
            "Pide dos voluntarios. El primero camina solo hasta el frente y se sube a la silla: «Así es la Ascensión: Jesús sube por su propio poder, porque es Dios».",
            "El segundo se sienta en la silla y otros cuatro la levantan con cuidado unos centímetros (o lo llevan del brazo hasta el frente): «Así es la Asunción: a María la lleva Dios».",
            "Lee las frases de la tabla. Todos responden a la vez: brazo arriba ⬆️ para Ascensión; brazos en cuna ☁️ para Asunción.",
            "Dibuja en la pizarra dos escaleras de tres peldaños hacia un sol: una para Jesús ✝️ y otra para María 💙 (con una nube debajo). Con cada acierto del grupo, sube un peldaño a quien corresponda. Si fallan, la frase vuelve al final. Ganan cuando los dos llegan al cielo.",
          ],
        },
        { t: "tabla", cabeza: ["Frase", "¿De cuál habla?"], filas: ASC.frases.map((f) => [f.texto, f.de === "ascension" ? "⬆️ Ascensión de Jesús" : "☁️ Asunción de María"]) },
        { t: "clave", titulo: ASC.clave.titulo, texto: ASC.clave.texto },
      ],
    },
    {
      titulo: "Silencio: tu cuerpo también",
      minutos: 2,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["Mira tus manos un momento.", "Este cuerpo no es un estorbo: Dios lo quiere para siempre.", "Lo que hizo en María, lo quiere hacer en ti.", "En silencio, dale gracias por tu vida."],
        },
      ],
    },
    {
      titulo: "Pregunta 2: ¿dónde lo dice la Biblia?",
      minutos: 12,
      bloques: [
        { t: "conversen", texto: P2.conversen },
        { t: "pregunta", texto: P2.pregunta, opciones: P2.opciones },
        {
          t: "dinamica",
          titulo: "Las parejas del Arca",
          material: "Las tarjetas del Anexo 4, recortadas y mezcladas, y dos Biblias.",
          pasos: [
            "Reparte las ocho tarjetas: cuatro hablan del arca (2 Sam 6) y cuatro de María (Lc 1).",
            "Cada joven busca a quien tiene la frase que se parece a la suya.",
            "Cada pareja lee en voz alta sus dos citas en la Biblia. Pregunta: «¿Por qué san Lucas cuenta la visita de María con las mismas palabras que el viaje del arca?».",
          ],
        },
        { t: "tabla", cabeza: ["📦 El arca (2 Samuel 6)", "💙 María (Lucas 1)"], filas: P2.parejas.map((p) => [`${p.arca} (${p.arcaCita})`, `${p.maria} (${p.mariaCita})`]) },
        { t: "clave", titulo: P2.arca.titulo, texto: P2.arca.texto },
        { t: "leer", texto: `${P2.apocalipsis.titulo} (${P2.apocalipsis.cita}). ${P2.apocalipsis.texto}` },
        { t: "nota", texto: P2.dato },
        { t: "lista", titulo: "Otras pistas que la Iglesia lee juntas:", items: P2.pistas.map((p) => `${p.cita}: ${p.texto}`) },
        { t: "citas", citas: P2.citas },
        { t: "errores", items: [P2.error], titulo: "⚠️ Cuidado con esta idea" },
      ],
    },
    {
      titulo: "Lo que la Iglesia siempre creyó",
      minutos: 8,
      objetivo: "Mostrar que la Asunción es fe antigua: Padres, liturgia y magisterio.",
      bloques: [
        {
          t: "dinamica",
          titulo: "La línea del tiempo humana",
          material: "Las tarjetas del Anexo 5, recortadas (solo la fecha y el título).",
          pasos: [
            "Reparte una tarjeta a cada joven (o por parejas) y pide que se ordenen en fila, de la más antigua a la más reciente.",
            "Cuando estén ordenados, cada uno lee su tarjeta y tú completas con la tabla.",
            "Al final pregunta: «¿Cuántos años pasaron entre la primera fiesta y el dogma?». (Unos 1400.)",
          ],
        },
        { t: "tabla", cabeza: ["Cuándo", "Qué pasó"], filas: LINEA.map((l) => [`${l.emoji} ${l.fecha}`, `${l.titulo}. ${l.texto}`]) },
        { t: "conversen", texto: P2B.conversen },
        { t: "texto", texto: P2B.pregunta },
        { t: "chat", pasos: P2B.chat },
        { t: "clave", titulo: P2B.conclusion.titulo, texto: P2B.conclusion.texto },
      ],
    },
    {
      titulo: "Preguntas que siempre salen",
      minutos: 7,
      bloques: [
        {
          t: "dinamica",
          titulo: "La caja de preguntas",
          material: "Una caja o bolsa con las preguntas de abajo escritas en papelitos.",
          pasos: [
            "Un joven saca un papelito y lo lee en voz alta.",
            "Antes de responder, pregunta al grupo: «¿Y ustedes qué responderían?». Escucha dos o tres respuestas.",
            "Completa con la respuesta de la tabla.",
          ],
        },
        { t: "tabla", cabeza: ["Pregunta", "Respuesta"], filas: RAPIDAS.map((r) => [`${r.emoji} ${r.pregunta}`, r.respuesta]) },
      ],
    },
    {
      titulo: "Pregunta 3: ¿cómo nos escucha si esperamos al Salvador?",
      minutos: 12,
      bloques: [
        { t: "conversen", texto: P3.conversen },
        { t: "texto", texto: P3.pregunta },
        { t: "chat", pasos: P3.chat },
        {
          t: "dinamica",
          titulo: "Dos tiempos",
          pasos: [
            "Dibuja en la pizarra una línea con dos marcas: «HOY, al morir» y «AL FINAL, cuando Jesús vuelva».",
            "Pregunta: «¿Qué le pasa al alma de quien muere en gracia de Dios? ¿Y qué pasará con los cuerpos al final?». Escribe las respuestas bajo cada marca.",
            "Dibuja a María por encima de las dos marcas y pregunta: «¿Por qué María está en las dos?».",
          ],
        },
        { t: "tabla", cabeza: ["Tiempo", "Qué pasa"], filas: P3.tiempos.map((t) => [`${t.emoji} ${t.titulo}`, `${t.texto} (${t.cita})`]) },
        { t: "clave", titulo: P3.clave.titulo, texto: P3.clave.texto },
        { t: "texto", texto: `${P3.escucha.titulo} ${P3.escucha.texto}` },
        { t: "ejemplo", texto: P3.escucha.ejemplo, titulo: "💡 Como en la tierra" },
        { t: "citas", citas: P3.citas },
        { t: "errores", items: P3.errores, titulo: "⚠️ Cuidado con estas ideas" },
      ],
    },
    {
      titulo: "Silencio con María",
      minutos: 2,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["Piensa en alguien que quieres y que ya murió.", "Si murió en Dios, está vivo para Él.", "María los acompaña y nos escucha.", "En silencio, encomiéndaselo a ella."],
        },
      ],
    },
    {
      titulo: "¿Qué llega al cielo?",
      minutos: 7,
      objetivo: "Llevar el tema a la vida: lo que hacemos con amor tiene valor para siempre.",
      bloques: [
        {
          t: "dinamica",
          titulo: "La maleta para el cielo",
          material: "Una maleta o mochila vacía y las tarjetas del Anexo 6.",
          pasos: [
            "Pon la maleta al centro. Reparte las tarjetas.",
            "Cada joven lee la suya y decide: ¿la mete en la maleta (llega al cielo) o la deja afuera (se queda aquí)? El grupo puede opinar.",
            "Al final abre la maleta y revisen juntos con la tabla. La sorpresa: ¡el propio cuerpo también llega!",
          ],
        },
        { t: "tabla", cabeza: ["Tarjeta", "¿Llega al cielo?"], filas: MALETA.items.map((m) => [m.texto, `${m.llega ? "☁️ Llega" : "🏠 Se queda"}. ${m.porque}`]) },
        { t: "clave", titulo: MALETA.clave.titulo, texto: MALETA.clave.texto },
      ],
    },
    {
      titulo: "Mi compromiso",
      minutos: 4,
      bloques: [
        {
          t: "dinamica",
          titulo: "El papelito en la Biblia",
          material: "Papelitos y lapiceros.",
          pasos: [
            "Cada joven escribe en un papelito un compromiso concreto para esta semana (puedes leer las ideas de abajo).",
            "Lo dobla y lo guarda en su Biblia o en su billetera, sin mostrarlo a nadie.",
            "En la próxima reunión, pregunta quién quiere contar cómo le fue.",
          ],
        },
        { t: "lista", titulo: "Ideas de compromiso:", items: COMPROMISOS.map((c) => `${c.emoji} ${c.texto}`) },
      ],
    },
  ],
  juego: { tarjetas: TARJETAS, dinamica: DINAMICA_JUEGO },
  razonamiento: RAZONAMIENTO,
  oracion: ORACION,
  meLlevo: ME_LLEVO,
  conversenFinal: CONVERSEN_FINAL,
  recursos: PROFUNDIZAR,
  fuentes: FUENTES,
  anexos: [
    { t: "imagen", titulo: "La mujer vestida de sol", instruccion: "Imprímelo en grande o proyéctalo para el Momento 2.", arte: <AsuntaArte glow /> },
    {
      t: "recortables",
      titulo: "Las parejas del Arca",
      instruccion: "Recorta y mezcla las ocho tarjetas para el Momento 6.",
      items: mezcla(P2.parejas.flatMap((p) => [{ texto: `📦 ${p.arca}`, nota: p.arcaCita }, { texto: `💙 ${p.maria}`, nota: p.mariaCita }])),
    },
    {
      t: "recortables",
      titulo: "La línea del tiempo",
      instruccion: "Recorta las fechas y repártelas mezcladas en el Momento 7.",
      items: mezcla(LINEA.map((l) => ({ texto: `${l.emoji} ${l.fecha}`, nota: l.titulo }))),
    },
    {
      t: "recortables",
      titulo: "La maleta para el cielo",
      instruccion: "Recorta las tarjetas para el Momento 11.",
      items: MALETA.items.map((m) => ({ texto: m.texto })),
    },
  ],
};
