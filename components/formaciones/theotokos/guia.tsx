import { CONSEJOS_BASE, DINAMICA_JUEGO, MATERIALES_BASE } from "@/components/formaciones/guia/comun";
import type { GuiaData } from "@/components/formaciones/guia/tipos";
import { IconoArte } from "./Icono";
import {
  CONVERSEN_FINAL,
  FUENTES,
  ICONO,
  ME_LLEVO,
  ORACION,
  P1,
  P2,
  P3,
  PERSONA_NATURALEZA,
  PROFUNDIZAR,
  RAZONAMIENTO,
  SLUG,
  TARJETAS,
  TITULO,
  VENERAR,
} from "./contenido";

// Guía para el asesor de «María, Madre de Dios»: el mismo contenido de la formación
// interactiva, con las dinámicas adaptadas a una reunión de comunidad.

export const GUIA: GuiaData = {
  slug: SLUG,
  titulo: TITULO,
  subtitulo: "Theotokos",
  fecha: "1 de enero · Solemnidad de Santa María, Madre de Dios",
  arte: <IconoArte glow />,
  objetivo:
    "Que los jóvenes entiendan por qué María es verdaderamente Madre de Dios: Jesús es una sola Persona, el Hijo eterno, verdadero Dios y verdadero hombre, y María es madre de esa Persona. Y que sepan explicarlo sin caer en los errores de siempre.",
  materiales: [
    ...MATERIALES_BASE,
    "El ícono grande (Anexo 3), impreso o proyectado",
    "Los carteles del Anexo 4 (DIOS, HOMBRE, JESÚS y las cuatro palabras de Calcedonia) y un trozo de lana o cinta",
  ],
  consejos: [...CONSEJOS_BASE, "La clave de todo es el Momento 3 (¿quién? y ¿qué?): no lo apures, porque todo lo demás se apoya en él."],
  momentos: [
    {
      titulo: "Abrimos el corazón",
      minutos: 3,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["Respiramos despacio… inhala… exhala.", "«Ven, Espíritu Santo, abre nuestra mente y nuestro corazón.»", "María, enséñanos a mirar a tu Hijo."],
        },
      ],
    },
    {
      titulo: "Un ícono que predica",
      minutos: 8,
      objetivo: "Despertar la curiosidad con una imagen: cada detalle del ícono enseña algo.",
      bloques: [
        {
          t: "dinamica",
          titulo: "¿Qué ves?",
          material: "El ícono del Anexo 3, impreso en grande o proyectado.",
          pasos: [
            "Muestra el ícono sin explicar nada. Pregunta: «¿Qué detalles ven? ¿Qué les llama la atención?».",
            "Deja que señalen cosas. Cada vez que alguien encuentre uno de los detalles numerados, explícalo con la leyenda.",
            "Termina con las letras ΜΡ ΘΥ: «Madre de Dios». Así la proclamó la Iglesia en el Concilio de Éfeso, el año 431.",
          ],
        },
        { t: "imagen", arte: <IconoArte />, ancho: 300, alto: 380, puntos: ICONO, titulo: "Leyenda para el asesor" },
      ],
    },
    {
      titulo: "¿Quién es? y ¿qué es?",
      minutos: 6,
      objetivo: "Entender la diferencia entre persona (¿quién?) y naturaleza (¿qué?). Es la clave de toda la formación.",
      bloques: [
        {
          t: "dinamica",
          titulo: "Dos preguntas a un voluntario",
          pasos: [
            "Pide un voluntario y pregúntale: «¿Quién eres?». Responderá su nombre.",
            "Luego pregúntale: «¿Qué eres?». Responderá algo como «un ser humano».",
            "Explica: «¿quién?» pregunta por la persona; «¿qué?», por la naturaleza. Son dos preguntas distintas.",
            "Ahora pregunta al grupo: «Y Jesús, ¿quién es? ¿Y qué es?». Deja que respondan y completa con la tabla.",
          ],
        },
        {
          t: "tabla",
          cabeza: ["En Jesús", "Respuesta"],
          filas: [
            [`${PERSONA_NATURALEZA.persona.pregunta} (persona)`, `${PERSONA_NATURALEZA.persona.respuesta}. ${PERSONA_NATURALEZA.persona.texto}`],
            [`${PERSONA_NATURALEZA.naturaleza.pregunta} (naturaleza)`, `${PERSONA_NATURALEZA.naturaleza.respuesta}. ${PERSONA_NATURALEZA.naturaleza.texto}`],
          ],
        },
        { t: "conversen", texto: "¿Alguien puede explicarlo con sus palabras a los demás, en una sola frase?" },
      ],
    },
    {
      titulo: "Pregunta 1: ¿Madre de Dios, si Dios es eterno?",
      minutos: 12,
      bloques: [
        { t: "conversen", texto: P1.conversen },
        { t: "pregunta", texto: P1.pregunta, opciones: P1.opciones },
        {
          t: "dinamica",
          titulo: "La línea del tiempo del Hijo",
          material: "La pizarra y una vela o una linterna.",
          pasos: [
            "Dibuja una línea larga en la pizarra. En un extremo escribe «∞ Desde siempre»; en el medio, «Nazaret»; al final, «Belén».",
            "Un voluntario lleva la vela (o la linterna) desde «Desde siempre» hasta «Belén», despacio, mientras tú lees los tres tramos.",
            "Al llegar a Belén pregunta: «¿Empezó a existir Dios aquí?». No: empezó a vivir como hombre.",
          ],
        },
        { t: "tabla", cabeza: ["Tramo", "Qué contar"], filas: P1.linea.map((l) => [l.titulo, l.texto]) },
        { t: "citas", citas: P1.citas },
        { t: "ejemplo", texto: P1.ejemplo },
        { t: "errores", items: P1.errores },
      ],
    },
    {
      titulo: "Silencio: el Niño en brazos de María",
      minutos: 2,
      bloques: [{ t: "silencio", minutos: 2, lineas: ["Ese niño pequeño…", "…existe desde siempre.", "Es Dios, y quiso tener una mamá.", "En silencio, dile: «Jesús, gracias por hacerte uno de nosotros»."] }],
    },
    {
      titulo: "Pregunta 2: ¿Jesús es solo hombre o también Dios?",
      minutos: 14,
      bloques: [
        { t: "conversen", texto: P2.conversen },
        { t: "pregunta", texto: P2.pregunta, opciones: P2.opciones },
        {
          t: "dinamica",
          titulo: "Intenta romper la unión (el juego de Calcedonia)",
          material: "Carteles DIOS, HOMBRE y JESÚS · UNA SOLA PERSONA (Anexo 4), un trozo de lana y las cuatro palabras de Calcedonia.",
          pasos: [
            "Dos voluntarios se cuelgan los carteles DIOS y HOMBRE. Únelos con la lana, a la que le pegas el cartel JESÚS · UNA SOLA PERSONA.",
            "Reto 1: que intenten «mezclarse» hasta ser uno solo (por ejemplo, que intercambien la mitad de su cartel). No se puede: pega «Sin confusión».",
            "Reto 2: que uno intente convertirse en el otro (cambiar su cartel por el del otro). No se puede: pega «Sin cambio».",
            "Reto 3: haz como si cortaras la lana con unas tijeras de papel para tener «dos Jesús». No se puede: pega «Sin división».",
            "Reto 4: que intenten alejarse y soltarse. No se puede: pega «Sin separación».",
            "Concluye: Jesús es 100% Dios y 100% hombre, una sola Persona con dos naturalezas completas. La Iglesia lo llama «unión hipostática».",
          ],
        },
        { t: "tabla", cabeza: ["Palabra del Concilio (451)", "Qué significa"], filas: P2.calcedonia.map((c) => [c.nombre, c.texto]) },
        { t: "citas", citas: P2.citas },
        { t: "ejemplo", texto: P2.ejemplo },
        { t: "errores", items: P2.errores },
      ],
    },
    {
      titulo: "Pregunta 3: ¿madre solo de la parte humana?",
      minutos: 8,
      bloques: [
        { t: "conversen", texto: P3.conversen },
        { t: "texto", texto: P3.pregunta },
        { t: "chat", pasos: P3.chat },
        {
          t: "clave",
          titulo: "Una madre es madre de alguien, no de algo.",
          texto: "María no le dio a Jesús su divinidad, pero es madre de la Persona de Jesús. Y esa Persona es el Hijo eterno de Dios. Por eso es, de verdad, Madre de Dios.",
        },
        { t: "nota", texto: P3.limite },
        { t: "citas", citas: P3.citas },
        { t: "errores", items: [P3.error] },
      ],
    },
    {
      titulo: "Silencio con María",
      minutos: 2,
      bloques: [
        {
          t: "silencio",
          minutos: 2,
          lineas: ["María cargó, alimentó y arrulló a Dios.", "Y hoy también es tu madre.", "En silencio, dile algo con tus palabras.", "«Santa María, Madre de Dios, ruega por nosotros.»"],
        },
      ],
    },
    {
      titulo: "¿Entonces es una diosa?",
      minutos: 5,
      bloques: [
        { t: "texto", texto: "Pregunta al grupo: «Si es Madre de Dios, ¿es una diosa?». Escucha y luego aclara la diferencia:" },
        {
          t: "tabla",
          cabeza: ["Actitud", "Qué es"],
          filas: [
            [VENERAR.adorar.titulo, VENERAR.adorar.texto],
            [VENERAR.venerar.titulo, VENERAR.venerar.texto],
          ],
        },
        { t: "conversen", texto: "¿Alguna vez les dijeron que los católicos «adoran» a María? ¿Cómo lo explicarían ahora?" },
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
    { t: "imagen", titulo: "El ícono de la Madre de Dios", instruccion: "Imprímelo en grande o proyéctalo para el Momento 2.", arte: <IconoArte glow /> },
    {
      t: "recortables",
      titulo: "Carteles para el juego de Calcedonia",
      instruccion: "Recorta los carteles para el Momento 6. Los tres primeros se cuelgan; las cuatro palabras se pegan en la pizarra.",
      items: [{ texto: "✨ DIOS" }, { texto: "🙂 HOMBRE" }, { texto: "JESÚS · UNA SOLA PERSONA" }, ...P2.calcedonia.map((c) => ({ texto: c.nombre.toUpperCase() }))],
    },
  ],
};
