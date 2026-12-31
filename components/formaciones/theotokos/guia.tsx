import { CONSEJOS_BASE, DINAMICA_JUEGO, MATERIALES_BASE } from "@/components/formaciones/guia/comun";
import type { GuiaData } from "@/components/formaciones/guia/tipos";
import { IconoArte } from "./Icono";
import {
  CANDADOS,
  CONVERSEN_FINAL,
  EFESO,
  ERRORES,
  EXPERIMENTOS,
  LUGARES,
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
// interactiva, con las dinámicas adaptadas a una reunión de comunidad. En varios momentos hay
// dos caminos: A (sencillo) y B (los juegos de la web, pasados a la reunión en persona).

const dice = (q: string) => EFESO.find((e) => e.quien === q)?.texto ?? "";
const exp = (id: string) => EXPERIMENTOS.find((e) => e.id === id)!;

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
    "Opción B · rompecabezas: el ícono del Anexo 5 impreso y cortado, una copia por equipo",
    "Opción B · teatro y rincones: los carteles del Anexo 6; linternas de celular o velitas",
    "Opción B · laboratorio: tres vasos transparentes, agua, colorante (o jugo), un cubo de hielo, un muñequito de papel y tijeras",
    "Opción B · escape: tres sobres con las pistas del Anexo 8; en el último, las piezas del Anexo 2",
    "Opcional: la hoja de los 5 errores (Anexo 7), una por pareja, y un mapamundi para las velas por la paz",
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
          t: "elige",
          a: {
            titulo: "¿Qué ves?",
            material: "El ícono del Anexo 3, impreso en grande o proyectado.",
            pasos: [
              "Muestra el ícono sin explicar nada. Pregunta: «¿Qué detalles ven? ¿Qué les llama la atención?».",
              "Deja que señalen cosas. Cada vez que alguien encuentre uno de los detalles numerados, explícalo con la leyenda.",
              "Termina con las letras ΜΡ ΘΥ: «Madre de Dios». Así la proclamó la Iglesia en el Concilio de Éfeso, el año 431.",
            ],
          },
          b: {
            titulo: "Rompecabezas del ícono",
            extra: 4,
            material: "El Anexo 5 impreso y cortado en sus 6 piezas, una copia por equipo (en un sobre, mezcladas).",
            pasos: [
              "Forma equipos de 3 o 4 y entrega a cada uno su sobre cerrado. No digas qué hay dentro.",
              "«¡Ya!»: el primer equipo que arme el ícono completo gana. Cuando todos terminen, pregunta: «¿A quién vemos? ¿Qué detalles raros encontraron?».",
              "Cada equipo elige una pieza y dice qué cree que significa; tú completas con la leyenda (letras, manto, estrellas, cruz, mano, rollo).",
              "Termina con las letras ΜΡ ΘΥ: «Madre de Dios». Así la proclamó la Iglesia en el Concilio de Éfeso, el año 431.",
            ],
          },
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
        {
          t: "elige",
          a: { titulo: "Votación a mano alzada", pasos: [], bloques: [{ t: "pregunta", texto: P1.pregunta, opciones: P1.opciones }] },
          b: {
            titulo: "Teatro: el Concilio de Éfeso (año 431)",
            extra: 4,
            material: "Los carteles CHRISTOTOKOS y THEOTOKOS (Anexo 6) y las linternas de los celulares (o velitas).",
            pasos: [
              `Anuncia: «${dice("Mati").replace(/ 🌊$/, "")}». Todos los demás son obispos del concilio.`,
              "Dos voluntarios hacen de Nestorio y de Cirilo: cada uno con su cartel, lee su frase (abajo) con convicción.",
              "Votación: los obispos se ponen detrás del que los convenció. Pregunta a dos o tres por qué eligieron ese lado.",
              "Si alguien se fue con Nestorio, no lo corrijas todavía. Pregunta: «El niño que nació de María, ¿quién es?». Es uno solo: el Hijo eterno de Dios.",
              "Revela: el concilio proclamó a María «Theotokos», Madre de Dios. Esa noche el pueblo de Éfeso acompañó a los obispos con antorchas. Apaga la luz, enciendan las linternas y digan juntos: «¡Theotokos! ¡Madre de Dios!».",
            ],
            bloques: [
              { t: "leer", texto: `Nestorio: «${dice("Nestorio")}»` },
              { t: "leer", texto: `Cirilo: «${dice("Cirilo")}»` },
              { t: "nota", texto: "Las respuestas de la opción A (la pregunta con opciones) también te sirven para aclarar dudas después de la votación." },
            ],
          },
        },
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
          t: "elige",
          a: {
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
          b: {
            titulo: "Laboratorio: experimentos que fallan",
            extra: 3,
            material: "Dos vasos transparentes: DIOS (agua con colorante o jugo) y HOMBRE (agua limpia), un vaso vacío, un cubo de hielo, un muñequito de papel, tijeras y las cuatro palabras de Calcedonia (Anexo 4).",
            pasos: [
              "Anuncia: «Hoy somos científicos. Vamos a intentar explicar cómo Jesús es Dios y hombre… y todos los experimentos van a fallar». Pide un ayudante con bata imaginaria.",
              `Experimento 1, mezclar: vierte los dos vasos en el vacío. Sale otro color, ni uno ni otro. ¡Falla! Pega «Sin confusión»: ${exp("mezclar").texto}`,
              `Experimento 2, convertir: muestra el hielo, que se derrite y deja de ser lo que era. ¡Falla! Pega «Sin cambio»: ${exp("cambiar").texto}`,
              `Experimento 3, partir: corta el muñequito en dos. ¿Dos Jesús? ¡Falla! Pega «Sin división»: ${exp("partir").texto}`,
              `Experimento 4, separar: lleva dos vasos a los extremos del salón. ¡Falla! Pega «Sin separación»: ${exp("separar").texto}`,
              `Pregunta final: «¿Entonces es mitad y mitad?». ${exp("mitad").texto}`,
              "Concluye: ningún experimento explica del todo el misterio; por eso la Iglesia lo dice con cuatro «sin». Jesús es una sola Persona con dos naturalezas completas: la «unión hipostática».",
            ],
          },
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
        {
          t: "elige",
          a: { titulo: "Preguntas en cadena", pasos: [], bloques: [{ t: "chat", pasos: P3.chat }] },
          b: {
            titulo: "¿De quién es mamá? Los tres rincones",
            extra: 2,
            material: "Los carteles CUERPO, ALMA y PERSONA (Anexo 6), pegados en tres rincones del salón.",
            pasos: [
              "Pregunta: «Cuando tu mamá te dio a luz, ¿de qué es mamá: de tu cuerpo, de tu alma o de ti?». Cada uno camina al rincón que cree.",
              "A los del rincón CUERPO: «¿Le dirías eso el Día de la Madre: “eres mamá de mi cuerpo”?».",
              "A los del rincón ALMA: «Tu alma la creó Dios directamente (CIC 366)… y aun así ella es tu mamá».",
              "Todos pasan al rincón PERSONA: tu mamá es mamá de TI, de la persona entera. Una madre es madre de alguien, no de algo.",
              "Segunda ronda: «Y María, ¿de qué es madre?». Que se muevan otra vez. María no le dio a Jesús la divinidad, pero es madre de ÉL… y él es el Hijo eterno de Dios.",
            ],
          },
        },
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
    {
      titulo: "Encuentra los 5 errores (opcional)",
      minutos: 6,
      objetivo: "Repasar jugando lo que enseña el ícono. Si tienen poco tiempo, puedes saltarlo.",
      bloques: [
        {
          t: "dinamica",
          titulo: "El ícono falso",
          material: "La hoja del Anexo 7, una por pareja (o proyectada), y lápices.",
          pasos: [
            "En parejas: a la izquierda, el ícono verdadero; a la derecha, uno falso con 5 errores. Tienen 2 minutos para encerrarlos en un círculo.",
            "Pide a cada pareja que diga un error, y que alguien explique por qué es un error de fe y no solo de dibujo.",
            "Insiste en el primero: el falso dice ΘΕΑ, «diosa». María no es diosa: es Madre de Dios.",
          ],
        },
        { t: "tabla", cabeza: ["Error", "Por qué importa (para el asesor)"], filas: ERRORES.map((e) => [e.titulo, e.texto]) },
      ],
    },
  ],
  juego: {
    tarjetas: TARJETAS,
    dinamica: DINAMICA_JUEGO,
    opcionB: {
      titulo: "Cazadores de herejías en racha",
      material: "Las mismas tarjetas del Anexo 1. Marca un lado del salón 👍 FIEL y el otro 👎 HEREJÍA.",
      pasos: [
        "Todos de pie en el centro. Cada uno tiene 3 vidas (así nadie queda fuera enseguida).",
        "Lee una tarjeta. Tienen 5 segundos para correr al lado FIEL o al lado HEREJÍA.",
        "Di la respuesta con la clave. Quien se equivocó pierde una vida. Si era herejía, quien sepa decir el nombre del error (arrianismo, nestorianismo…) gana una vida extra.",
        "Lleva la racha del grupo: ¿cuántas tarjetas seguidas acertaron todos? Intenten batir su récord.",
        "Al final, pregunta: «¿Qué trampa fue la más difícil de detectar? ¿Por qué?».",
      ],
    },
  },
  conclusionB: {
    titulo: "Escape: los tres candados",
    extra: 5,
    material: "Tres sobres cerrados con las pistas del Anexo 8, y un cuarto sobre con las piezas del Anexo 2 mezcladas.",
    pasos: [
      "Anuncia: «Están encerrados. Para salir hay que abrir tres candados con lo que aprendimos». Entrega el sobre 1.",
      ...CANDADOS.map((c, i) => `Candado ${i + 1}: «${c.pista}». Código: ${c.codigo.join(i === 2 ? "-" : " ")} (${c.abre}). Si aciertan, entrega el sobre ${i + 2}.`),
      "En el último sobre están las piezas de la conclusión: que las ordenen y la lean en voz alta. ¡Salieron!",
    ],
  },
  momentosFinales: [
    {
      titulo: "Velas por la paz",
      minutos: 5,
      objetivo: "Desde 1968, cada 1 de enero es la Jornada Mundial de la Paz: rezamos por la paz de la mano de la Madre de Dios.",
      bloques: [
        {
          t: "elige",
          a: {
            titulo: "Intenciones por la paz",
            pasos: [
              "Cada uno dice en voz alta un lugar o una persona por quien quiere rezar por la paz.",
              "Después de cada intención, todos responden: «Santa María, Madre de Dios, Reina de la paz, ruega por…» (y repiten el lugar o la persona).",
            ],
          },
          b: {
            titulo: "El mapa de las velas",
            extra: 3,
            material: "Un mapamundi impreso o dibujado en la pizarra, y velitas (o llamitas de papel con cinta).",
            pasos: [
              `Muestra el mapa y nombra lugares que necesitan paz: ${LUGARES.filter((l) => l.id !== "familia" && l.id !== "grupo")
                .map((l) => l.nombre)
                .join(", ")}… y también «mi familia» y «mi grupo JMV».`,
              "Cada joven pone su vela sobre un lugar y dice: «Santa María, Madre de Dios, Reina de la paz, ruega por…». Todos responden: «Amén».",
              "Cierra: la paz empieza cerca, en tu casa, en tu grupo, en tus palabras.",
            ],
          },
        },
        { t: "conversen", texto: "¿Qué gesto de paz podemos hacer esta semana, en casa o en el grupo?" },
      ],
    },
  ],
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
    {
      t: "imagen",
      titulo: "Rompecabezas del ícono (opción B)",
      instruccion: "Imprime una copia por equipo y córtala por las líneas en 6 piezas. Guarda cada juego mezclado en un sobre.",
      arte: <IconoArte />,
      cuadricula: [2, 3],
    },
    {
      t: "recortables",
      titulo: "Carteles del teatro y de los rincones (opción B)",
      instruccion: "Teatro de Éfeso: CHRISTOTOKOS para Nestorio y THEOTOKOS para Cirilo. Los tres rincones: CUERPO, ALMA y PERSONA.",
      items: [
        { texto: "🧔🏻 CHRISTOTOKOS · «Madre de Cristo»", nota: "Nestorio" },
        { texto: "👴🏽 THEOTOKOS · «Madre de Dios»", nota: "Cirilo" },
        { texto: "💪 CUERPO", nota: "Rincón" },
        { texto: "🕊️ ALMA", nota: "Rincón" },
        { texto: "🙂 PERSONA", nota: "Rincón" },
      ],
    },
    {
      t: "imagen",
      titulo: "Encuentra los 5 errores",
      instruccion: "Una hoja por pareja. A la izquierda, el ícono verdadero; a la derecha, el falso. Encierra en un círculo los 5 errores.",
      arte: (
        <div className="grid grid-cols-2 gap-5 text-center">
          <div>
            <IconoArte />
            <p className="mt-2 font-display text-[12pt] font-bold">✅ El verdadero</p>
          </div>
          <div>
            <IconoArte err={new Set(ERRORES.map((e) => e.id))} />
            <p className="mt-2 font-display text-[12pt] font-bold">🔍 ¿Qué cambió?</p>
          </div>
        </div>
      ),
    },
    {
      t: "recortables",
      titulo: "Escape: las pistas de los tres candados (opción B)",
      instruccion: "Recorta cada pista y métela en su sobre (1, 2 y 3). Las piezas del Anexo 2 van en el sobre 4.",
      columnas: 2,
      items: [
        ...CANDADOS.map((c, i) => ({
          texto: `🔒 ${c.pista}${i === 0 ? " (código de 3 cifras)" : i === 1 ? " (código: dos números)" : ". Elige una de cada grupo → 1.ª: CHRIS · THEO · AN | 2.ª: TA · TO · TE | 3.ª: MOS · KIA · KOS"}`,
          nota: `Sobre ${i + 1}`,
        })),
        { texto: "🔓 ¡Lo lograron! Ahora ordenen estas piezas y léanlas en voz alta.", nota: "Sobre 4" },
      ],
    },
  ],
};
