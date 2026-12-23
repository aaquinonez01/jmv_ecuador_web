import { CONSEJOS_BASE, DINAMICA_JUEGO, MATERIALES_BASE } from "@/components/formaciones/guia/comun";
import type { GuiaData } from "@/components/formaciones/guia/tipos";
import { MedallaArte } from "./Medalla";
import {
  CONVERSEN_FINAL,
  FUENTES,
  HISTORIA,
  MEDALLA,
  ME_LLEVO,
  ORACION,
  P1,
  P2,
  P3,
  PALABRA,
  PROFUNDIZAR,
  QUE_ES,
  RAZONAMIENTO,
  SLUG,
  TARJETAS,
  TITULO,
} from "./contenido";

// Guía para el asesor de «María, Inmaculada Concepción»

const mezcla = <T,>(xs: T[]) => xs.map((x, i) => [x, (i * 5 + 2) % xs.length] as const).sort((a, b) => a[1] - b[1]).map(([x]) => x);

export const GUIA: GuiaData = {
  slug: SLUG,
  titulo: TITULO,
  subtitulo: "Kejaritoméne · llena de gracia",
  fecha: "8 de diciembre · Solemnidad de la Inmaculada Concepción",
  arte: <MedallaArte glow />,
  objetivo:
    "Que los jóvenes entiendan qué es (y qué no es) la Inmaculada Concepción, por qué María sí necesitó Salvador, cómo responder al «todos pecaron», y cómo María entra en el plan de Dios como la nueva Eva. Y que descubran la Medalla Milagrosa, raíz de nuestra Asociación.",
  materiales: [
    ...MATERIALES_BASE,
    "Medallas milagrosas (si hay, una por joven) o la medalla grande del Anexo 3",
    "Una hoja de papel para el piso: será el «pozo» del Momento 5",
    "Las parejas Eva/María (Anexo 5) y las fechas de la historia (Anexo 6), recortadas",
  ],
  consejos: [
    ...CONSEJOS_BASE,
    "La confusión más común es pensar que la Inmaculada Concepción habla de Jesús: por eso el Momento 3 va antes que todo lo demás.",
  ],
  momentos: [
    {
      titulo: "Abrimos el corazón",
      minutos: 3,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["Respiramos despacio… inhala… exhala.", "«Ven, Espíritu Santo, abre nuestra mente y nuestro corazón.»", "«Oh María sin pecado concebida, ruega por nosotros que recurrimos a ti.»"],
        },
      ],
    },
    {
      titulo: "Una medalla que predica",
      minutos: 8,
      objetivo: "Despertar la curiosidad con la Medalla Milagrosa: cada detalle habla de la Inmaculada.",
      bloques: [
        {
          t: "dinamica",
          titulo: "Detectives de la medalla",
          material: "Medallas milagrosas o la medalla grande del Anexo 3 (frente y reverso).",
          pasos: [
            "Si tienen medallas, que cada uno saque la suya; si no, muestra el Anexo 3.",
            "Pregunta: «¿Qué ven en el frente?». Cada vez que alguien encuentre un detalle numerado, explícalo con la leyenda.",
            "Luego pídeles que la giren: «¿Y en el reverso?».",
            "Cuenta que la Virgen se la mostró en 1830 a santa Catalina Labouré, Hija de la Caridad, 24 años antes de que la Iglesia proclamara el dogma.",
          ],
        },
        { t: "imagen", arte: <MedallaArte cara="anverso" />, ancho: 300, alto: 380, puntos: MEDALLA.filter((p) => p.cara === "anverso"), titulo: "El frente" },
        { t: "imagen", arte: <MedallaArte cara="reverso" />, ancho: 300, alto: 380, puntos: MEDALLA.filter((p) => p.cara === "reverso"), titulo: "El reverso" },
      ],
    },
    {
      titulo: "¿Qué es y qué NO es?",
      minutos: 6,
      objetivo: "Deshacer la confusión más común: la Inmaculada Concepción habla de María, no de Jesús.",
      bloques: [
        {
          t: "dinamica",
          titulo: "Las dos esquinas",
          pasos: [
            "Señala dos esquinas del salón: una es «🤍 De María (Inmaculada Concepción)» y la otra «👶 De Jesús (concepción virginal)».",
            "Lee cada frase de la tabla. Los jóvenes corren a la esquina que creen correcta.",
            "Da la respuesta y explica brevemente.",
          ],
        },
        { t: "tabla", cabeza: ["Frase", "Respuesta"], filas: QUE_ES.map((q) => [q.frase, `${q.es === "ic" ? "🤍 De María" : "👶 De Jesús"}. ${q.porque}`]) },
        {
          t: "clave",
          titulo: "La Inmaculada Concepción habla de María.",
          texto: "Desde el primer instante de su vida, en el seno de su madre, María fue preservada del pecado original. La concepción virginal, en cambio, habla de Jesús.",
        },
      ],
    },
    {
      titulo: "Una palabra del ángel: kejaritoméne",
      minutos: 7,
      bloques: [
        {
          t: "dinamica",
          titulo: "La palabra escondida",
          pasos: [
            `Escribe en la pizarra, en tres partes separadas: ${PALABRA.partes.map((p) => p.trozo).join(" · ")} (se lee «${PALABRA.lectura}»).`,
            "Cuenta que es la palabra que san Lucas escribió en griego donde nosotros decimos «llena de gracia» (Lc 1,28).",
            "Explica cada parte con la tabla y, al final, une las tres.",
          ],
        },
        { t: "tabla", cabeza: ["Parte", "Qué significa"], filas: PALABRA.partes.map((p) => [`${p.trozo} · ${p.titulo}`, p.texto]) },
        { t: "clave", titulo: "«La que ha sido llenada de gracia… y lo sigue estando»", texto: PALABRA.nombre },
        { t: "ejemplo", titulo: "✨ Un detalle precioso", texto: PALABRA.efesios },
        { t: "nota", texto: PALABRA.honestidad },
        { t: "citas", citas: PALABRA.citas },
      ],
    },
    {
      titulo: "Pregunta 1: ¿por qué dice «mi Salvador»?",
      minutos: 12,
      bloques: [
        { t: "conversen", texto: P1.conversen },
        { t: "pregunta", texto: P1.pregunta, opciones: P1.opciones },
        {
          t: "dinamica",
          titulo: "El pozo: dos maneras de salvar",
          material: "Una hoja de papel en el piso: es el pozo. Tú eres el rescatista.",
          pasos: [
            "Pide dos voluntarios. Que caminen uno por uno hacia el «pozo», con los ojos cerrados (cuídalos).",
            `${P1.pozo.a.nombre}: déjalo pisar el pozo y luego «sácalo» tomándolo de la mano. ${P1.pozo.a.texto}`,
            `${P1.pozo.b.nombre}: sujétalo justo antes de que pise el pozo. ${P1.pozo.b.texto}`,
            "Pregunta: «¿A los dos los salvó el mismo rescatista? ¿A cuál de una forma más perfecta?».",
          ],
        },
        {
          t: "clave",
          titulo: "El mismo Salvador, dos maneras de salvar.",
          texto: "A nosotros, Jesús nos levanta después de caer. A María la sostuvo antes de caer. Por eso ella puede cantar con toda verdad: «Se alegra mi espíritu en Dios, mi Salvador».",
        },
        { t: "nota", texto: P1.pozo.origen },
        { t: "citas", citas: P1.citas },
        { t: "ejemplo", texto: P1.ejemplo },
        { t: "errores", items: P1.errores, titulo: "⚠️ Cuidado con estos errores" },
      ],
    },
    {
      titulo: "Silencio: «Alégrate, llena de gracia»",
      minutos: 2,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["Así saludó el ángel a María.", "Dios la llenó de su amor desde el primer instante.", "A ti también te mira con ese amor.", "En silencio, dale gracias por algo que te ha regalado sin merecerlo."],
        },
      ],
    },
    {
      titulo: "Pregunta 2: «todos pecaron» (Rm 3,23)",
      minutos: 10,
      bloques: [
        { t: "conversen", texto: P2.conversen },
        { t: "texto", texto: P2.pregunta },
        { t: "chat", pasos: P2.chat },
        { t: "clave", titulo: P2.conclusion.titulo, texto: P2.conclusion.texto },
        { t: "nota", texto: P2.limite },
        { t: "citas", citas: P2.citas },
      ],
    },
    {
      titulo: "Pregunta 3: el plan de Dios",
      minutos: 12,
      bloques: [
        { t: "conversen", texto: P3.conversen },
        { t: "pregunta", texto: P3.pregunta, opciones: P3.opciones },
        { t: "leer", texto: `«${P3.genesis.texto}» (${P3.genesis.fuente})` },
        { t: "texto", texto: P3.genesis.explicacion },
        {
          t: "dinamica",
          titulo: "Eva y María, frente a frente",
          material: "Las tarjetas del Anexo 5, recortadas y mezcladas.",
          pasos: [
            "Reparte las tarjetas mezcladas: unas dicen lo que hizo Eva y otras lo que hizo María.",
            "Que cada joven busque a quien tiene su «pareja» (lo que Eva estropeó y María reparó).",
            "Cada pareja lee en voz alta sus dos tarjetas. Completa con la tabla si falta algo.",
          ],
        },
        { t: "tabla", cabeza: ["🍎 Eva", "🤍 María"], filas: P3.parejas.map((p) => [p.eva, p.maria]) },
        { t: "citas", citas: P3.citas },
        { t: "lista", titulo: "El plan completo de Dios, en cuatro pasos:", items: P3.plan.map((s, i) => `${i + 1}. ${s.emoji} ${s.titulo}: ${s.texto}`) },
        {
          t: "clave",
          titulo: "En María vemos hacia dónde vamos.",
          texto: "Lo que Dios hizo en ella desde el primer instante, quiere hacerlo en cada uno de nosotros: santos e inmaculados por amor. María no es una excepción que nos deja atrás: es la primera de la fila.",
        },
      ],
    },
    {
      titulo: "Silencio con la Inmaculada",
      minutos: 2,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["María fue preparada para recibir a Jesús.", "Tú también puedes prepararle tu corazón.", "Piensa en algo que quieres dejar en sus manos.", "«Oh María sin pecado concebida, ruega por nosotros que recurrimos a ti.»"],
        },
      ],
    },
    {
      titulo: "No es un invento de 1854",
      minutos: 6,
      bloques: [
        {
          t: "dinamica",
          titulo: "La línea humana del tiempo",
          material: "Las fechas del Anexo 6, recortadas.",
          pasos: [
            "Reparte las fechas a siete voluntarios, mezcladas.",
            "Que se ordenen en fila, de la más antigua a la más reciente, sin ayuda.",
            "Cada uno lee su fecha y tú cuentas qué pasó (tabla).",
            "Termina con Lourdes: la Virgen dijo a santa Bernardita, que no sabía de teología, «Yo soy la Inmaculada Concepción».",
          ],
        },
        { t: "tabla", cabeza: ["Fecha", "Qué pasó"], filas: HISTORIA.map((h) => [`${h.año} · ${h.titulo}`, h.texto]) },
        { t: "conversen", texto: "¿Sabían que nuestra Asociación nació de la misma aparición que dio origen a la Medalla? ¿Qué les dice eso?" },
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
    { t: "imagen", titulo: "La Medalla Milagrosa · frente", instruccion: "Para el Momento 2, si no tienen medallas. Imprímela en grande o proyéctala.", arte: <MedallaArte cara="anverso" glow /> },
    { t: "imagen", titulo: "La Medalla Milagrosa · reverso", instruccion: "La otra cara de la medalla.", arte: <MedallaArte cara="reverso" /> },
    {
      t: "recortables",
      titulo: "Eva y María, frente a frente",
      instruccion: "Recorta y mezcla las tarjetas para el Momento 8.",
      items: mezcla(P3.parejas.flatMap((p) => [{ texto: `🍎 ${p.eva}` }, { texto: `🤍 ${p.maria}` }])),
    },
    {
      t: "recortables",
      titulo: "La línea del tiempo",
      instruccion: "Recorta y mezcla las fechas para el Momento 10.",
      items: mezcla(HISTORIA.map((h) => ({ texto: `${h.año}: ${h.titulo}` }))),
    },
  ],
};
