import { CONSEJOS_BASE, DINAMICA_JUEGO, MATERIALES_BASE } from "@/components/formaciones/guia/comun";
import type { GuiaData } from "@/components/formaciones/guia/tipos";
import { MantoArte } from "./Manto";
import {
  CALVARIO,
  COMPROMISOS,
  CONVERSEN_FINAL,
  ESTRELLAS,
  ESTRELLAS_CITA,
  FUENTES,
  JOSE,
  MARIAS,
  ME_LLEVO,
  ORACION,
  P1,
  P2,
  P3,
  PROFUNDIZAR,
  RAZONAMIENTO,
  SLUG,
  TARJETAS,
  TITULO,
} from "./contenido";

// Guía para el asesor de «María, siempre Virgen»

const mezcla = <T,>(xs: T[]) => xs.map((x, i) => [x, (i * 3 + 1) % xs.length] as const).sort((a, b) => a[1] - b[1]).map(([x]) => x);

export const GUIA: GuiaData = {
  slug: SLUG,
  titulo: TITULO,
  subtitulo: "Virgen antes, durante y después del parto",
  fecha: "Dogma de la virginidad perpetua · Aeiparthenos",
  arte: <MantoArte glow />,
  objetivo:
    "Que los jóvenes entiendan qué significa que María es siempre Virgen, sepan responder con la Biblia a la pregunta por los «hermanos» de Jesús, distingan a las distintas Marías del Evangelio y descubran en san José un modelo de amor que respeta, cuida y sabe esperar.",
  materiales: [
    ...MATERIALES_BASE,
    "El ícono de las tres estrellas (Anexo 3), impreso o proyectado",
    "Una linterna y un vaso de vidrio (o una ventana con sol) para el Momento 3",
    "Las pistas de los detectives (Anexo 4) y las tarjetas de las Marías (Anexo 5), recortadas",
    "Papelitos y lapiceros para el compromiso final",
  ],
  consejos: [
    ...CONSEJOS_BASE,
    "Habla del nacimiento de Jesús con respeto y sencillez: es un misterio de fe, no un tema para curiosidades.",
    "En «Amar como José» puede salir algo personal. Escucha sin juzgar y, si alguien cuenta que no respetaron su «no», acompáñalo y busca ayuda adulta.",
  ],
  momentos: [
    {
      titulo: "Abrimos el corazón",
      minutos: 3,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["Respiramos despacio… inhala… exhala.", "«Ven, Espíritu Santo, abre nuestra mente y nuestro corazón.»", "María, Virgen fiel, enséñanos a ser todos de Dios."],
        },
      ],
    },
    {
      titulo: "Tres estrellas en el manto",
      minutos: 6,
      objetivo: "Presentar el tema con una imagen: las tres estrellas que llevan los íconos de María.",
      bloques: [
        {
          t: "dinamica",
          titulo: "¿Te habías fijado?",
          material: "El ícono del Anexo 3, impreso o proyectado.",
          pasos: [
            "Muestra el ícono y pregunta: «¿Cuántas estrellas ven? ¿Dónde están?».",
            "Explica cada una con la leyenda: antes, durante y después del parto.",
            "Escribe en la pizarra Ἀειπάρθενος (Aeiparthenos): «siempre virgen». Así la llama la Iglesia; el Concilio de Constantinopla (553) ya la nombraba así.",
          ],
        },
        { t: "imagen", arte: <MantoArte />, ancho: 300, alto: 380, puntos: ESTRELLAS.map((e) => ({ x: e.x, y: e.y, titulo: e.titulo, texto: `${e.texto} (${e.cita})` })), titulo: "Leyenda para el asesor" },
        { t: "citas", citas: [ESTRELLAS_CITA] },
      ],
    },
    {
      titulo: "Pregunta 1: ¿cómo se puede ser virgen siempre?",
      minutos: 12,
      bloques: [
        { t: "conversen", texto: P1.conversen },
        { t: "pregunta", texto: P1.pregunta, opciones: P1.opciones },
        {
          t: "dinamica",
          titulo: "Tres grupos, tres imágenes",
          pasos: [
            "Forma tres grupos y entrega a cada uno una cita: Ex 3,2 · Ez 44,1-2 · Jue 6,37-40.",
            "Que la busquen en la Biblia, la lean y piensen: «¿Qué tiene que ver esto con María?».",
            "Cada grupo cuenta lo que leyó; completa con la tabla.",
          ],
        },
        { t: "tabla", cabeza: ["Imagen del Antiguo Testamento", "Qué vieron los Padres"], filas: P1.figuras.map((f) => [`${f.emoji} ${f.titulo} (${f.cita})`, f.texto]) },
        {
          t: "dinamica",
          titulo: "La luz y el cristal",
          material: "Una linterna y un vaso de vidrio (o la luz del sol entrando por una ventana).",
          pasos: ["Apaga la luz del salón y haz pasar la luz de la linterna a través del vaso.", "Pregunta: «¿La luz rompió el vaso?».", P1.luz.texto],
        },
        { t: "nota", texto: P1.luz.limite },
        { t: "citas", citas: P1.citas },
        { t: "errores", items: P1.errores, titulo: "⚠️ Cuidado con estas ideas" },
      ],
    },
    {
      titulo: "Silencio: toda de Dios",
      minutos: 2,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["María le dio a Dios todo: su cuerpo, su tiempo, su corazón.", "Y no perdió nada: lo ganó todo.", "¿Qué parte de tu vida te cuesta entregarle?", "En silencio, díselo a Jesús."],
        },
      ],
    },
    {
      titulo: "Pregunta 2: ¿y los «hermanos» de Jesús?",
      minutos: 12,
      bloques: [
        { t: "conversen", texto: P2.conversen },
        { t: "pregunta", texto: P2.pregunta, opciones: P2.opciones },
        {
          t: "dinamica",
          titulo: "Detectives de la Biblia",
          material: "Las cuatro pistas del Anexo 4, recortadas, y Biblias.",
          pasos: [
            "Forma cuatro grupos de detectives 🔍 y entrega una pista a cada uno.",
            "Cada grupo busca la cita en la Biblia, la lee y descubre qué prueba sobre los «hermanos».",
            "Los grupos presentan su pista en orden (1, 2, 3, 4). Completa con la tabla.",
          ],
        },
        { t: "tabla", cabeza: ["Pista", "Qué descubrimos"], filas: P2.pistas.map((p) => [`${p.titulo} (${p.cita})`, p.texto]) },
        { t: "clave", titulo: P2.conclusion.titulo, texto: P2.conclusion.texto },
        { t: "nota", texto: P2.dato },
        { t: "citas", citas: P2.citas },
        { t: "errores", items: [P2.error] },
      ],
    },
    {
      titulo: "¿Quién es quién? Las Marías del Evangelio",
      minutos: 6,
      bloques: [
        {
          t: "dinamica",
          titulo: "Encuentra a tu María",
          material: "Las tarjetas del Anexo 5, recortadas y mezcladas (nombres y descripciones).",
          pasos: [
            "Reparte las tarjetas: unas tienen el nombre de una María y otras quién era.",
            "Cada joven busca a quien tiene su pareja.",
            "Cada pareja lee sus tarjetas y busca la cita en la Biblia.",
          ],
        },
        { t: "tabla", cabeza: ["María", "Quién es"], filas: MARIAS.map((m) => [`${m.emoji} ${m.nombre}`, `${m.quien} (${m.cita})`]) },
        { t: "clave", titulo: "Junto a la cruz, tres Marías ✝️", texto: CALVARIO },
      ],
    },
    {
      titulo: "Pregunta 3: «hasta que» y «primogénito»",
      minutos: 10,
      bloques: [
        { t: "conversen", texto: P3.conversen },
        { t: "texto", texto: P3.pregunta },
        { t: "chat", pasos: P3.chat },
        { t: "clave", titulo: P3.conclusion.titulo, texto: P3.conclusion.texto },
        { t: "nota", texto: P3.dato },
        { t: "texto", texto: `${P3.primoUni.titulo} Escribe las dos palabras en la pizarra y pregunta si significan lo mismo:` },
        {
          t: "tabla",
          cabeza: ["Palabra", "Qué dice"],
          filas: [
            [`🥇 ${P3.primoUni.primo.palabra} (${P3.primoUni.primo.cita})`, P3.primoUni.primo.texto],
            [`☝️ ${P3.primoUni.uni.palabra} (${P3.primoUni.uni.cita})`, P3.primoUni.uni.texto],
          ],
        },
        { t: "clave", titulo: "Primogénito… ¡de muchos hermanos! 💙", texto: P3.primoUni.giro },
      ],
    },
    {
      titulo: "San José, custodio de la Virgen",
      minutos: 6,
      bloques: [
        {
          t: "dinamica",
          titulo: "La historia de José en cuatro voces",
          pasos: ["Pide cuatro voluntarios. Cada uno lee en voz alta un momento de la vida de José (abajo) y la cita en la Biblia.", "Después de cada lectura, pregunta: «¿Qué hizo José aquí?»."],
        },
        { t: "lista", items: JOSE.momentos.map((m, i) => `${i + 1}. ${m.emoji} ${m.titulo} (${m.cita}): ${m.texto}`) },
        { t: "clave", titulo: "José no habla ni una palabra en el Evangelio…", texto: "…pero lo dice todo con lo que hace: cuida, protege, respeta y espera. Así se ama de verdad." },
        { t: "conversen", texto: "¿Qué actitud de José les parece más difícil de vivir hoy? ¿Por qué?" },
      ],
    },
    {
      titulo: "Amar como José",
      minutos: 8,
      objetivo: "Llevar el tema a la vida de los jóvenes: amistades, noviazgo, redes.",
      bloques: [
        {
          t: "dinamica",
          titulo: "El semáforo del amor",
          pasos: [
            "Cada joven usa sus manos: pulgar arriba 💙 «Así ama José»; mano abierta ✋ «Eso no es amor».",
            "Lee cada frase de la tabla. Todos responden a la vez con la mano.",
            "Da la respuesta y deja que comenten, sobre todo cuando no todos coinciden.",
          ],
        },
        { t: "tabla", cabeza: ["Frase", "Respuesta"], filas: JOSE.amar.map((a) => [a.frase, `${a.si ? "💙 Así ama José" : "✋ Eso no es amor"}. ${a.porque}`]) },
        { t: "clave", titulo: JOSE.castidad.titulo, texto: JOSE.castidad.texto },
        { t: "citas", citas: JOSE.citas },
        { t: "nota", texto: JOSE.cuidado },
      ],
    },
    {
      titulo: "Silencio con María y José",
      minutos: 2,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["Piensa en una persona que quieres mucho.", "¿La cuidas como José cuidó a María?", "Pídele a san José un corazón limpio y fuerte.", "«San José, custodio de la Virgen, ruega por nosotros.»"],
        },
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
    { t: "imagen", titulo: "Las tres estrellas del manto", instruccion: "Imprímelo en grande o proyéctalo para el Momento 2.", arte: <MantoArte glow /> },
    {
      t: "recortables",
      titulo: "Las pistas de los detectives",
      instruccion: "Una pista para cada grupo en el Momento 5.",
      items: P2.pistas.map((p) => ({ texto: `🔍 ${p.titulo} · Busca: ${p.cita}` })),
    },
    {
      t: "recortables",
      titulo: "¿Quién es quién?",
      instruccion: "Recorta y mezcla los nombres y las descripciones para el Momento 6.",
      items: mezcla(MARIAS.flatMap((m) => [{ texto: `${m.emoji} ${m.nombre}` }, { texto: m.quien }])),
    },
  ],
};
