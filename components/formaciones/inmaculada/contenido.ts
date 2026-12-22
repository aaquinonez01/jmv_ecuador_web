// Contenido de la formación «María, Inmaculada Concepción» (8 de diciembre).
// Fuentes: Catecismo (CIC 411, 490-493), Pío IX (Ineffabilis Deus, 1854), Concilio de Trento,
// Lumen Gentium (cap. VIII), Redemptoris Mater, san Ireneo, san Justino, san Efrén, san Agustín.
// Los textos entre comillas son fragmentos literales verificados; lo que va antes del fragmento
// (campo `antes`) y las explicaciones son paráfrasis catequéticas fieles a esos textos.

import { VAT, type Cita, type ErrorDoctrinal, type Opcion, type Oracion, type PasoChat, type Recurso, type Tarjeta } from "@/components/formaciones/shared/tipos";

export const SLUG = "inmaculada-concepcion";
export const TITULO = "María, Inmaculada Concepción";

/** Lo que se puede tocar en la Medalla Milagrosa */
export interface PuntoMedalla {
  id: string;
  cara: "anverso" | "reverso";
  x: number;
  y: number;
  titulo: string;
  texto: string;
}

export const MEDALLA: PuntoMedalla[] = [
  {
    id: "inscripcion",
    cara: "anverso",
    x: 150,
    y: 62,
    titulo: "«Oh María sin pecado concebida…»",
    texto:
      "En 1830 la Virgen pidió a santa Catalina Labouré, Hija de la Caridad, acuñar una medalla con esta oración. ¡24 años antes de que la Iglesia definiera el dogma! Rezarla es confesar que María fue concebida sin pecado.",
  },
  {
    id: "serpiente",
    cara: "anverso",
    x: 114,
    y: 312,
    titulo: "La serpiente bajo sus pies",
    texto:
      "Recuerda la primera promesa de salvación: Dios anuncia enemistad entre la serpiente y la mujer (Gn 3,15). María nunca estuvo bajo el poder del pecado: la vemos pisando a la serpiente, con la fuerza que le viene de su Hijo.",
  },
  {
    id: "rayos",
    cara: "anverso",
    x: 66,
    y: 290,
    titulo: "Los rayos de sus manos",
    texto:
      "La Virgen explicó a santa Catalina que los rayos son las gracias que derrama sobre quienes se las piden. La llena de gracia (Lc 1,28) no se las guarda: todo lo que recibió de Dios lo comparte.",
  },
  {
    id: "globo",
    cara: "anverso",
    x: 176,
    y: 324,
    titulo: "El mundo a sus pies",
    texto:
      "María está de pie sobre el globo: es madre de todos y reza por el mundo entero. No es una diosa: es la criatura más perfecta de Dios, que intercede por nosotros.",
  },
  {
    id: "m-cruz",
    cara: "reverso",
    x: 150,
    y: 200,
    titulo: "La M y la cruz",
    texto: "La M de María, unida a la cruz de su Hijo: toda la santidad de María viene de Jesús y la lleva a acompañarlo hasta el Calvario.",
  },
  {
    id: "corazones",
    cara: "reverso",
    x: 150,
    y: 300,
    titulo: "Los dos corazones",
    texto:
      "El Corazón de Jesús, con la corona de espinas, y el de María, atravesado por una espada (Lc 2,35). La Inmaculada no se libró del dolor: lo vivió por amor, junto a su Hijo.",
  },
  {
    id: "estrellas",
    cara: "reverso",
    x: 44,
    y: 109,
    titulo: "Las doce estrellas",
    texto:
      "Recuerdan a la mujer del Apocalipsis, coronada con doce estrellas (Ap 12,1): la Iglesia ve en ella a María, y también al pueblo de Dios. Las doce tribus, los doce apóstoles.",
  },
];

// ── ¿Qué es y qué NO es? ──
export const QUE_ES = [
  { frase: "María fue concebida sin pecado original.", es: "ic", porque: "Eso es la Inmaculada Concepción: habla de cómo comenzó la vida de María." },
  {
    frase: "Jesús fue concebido sin intervención de varón, por obra del Espíritu Santo.",
    es: "cv",
    porque: "Eso es la concepción virginal de Jesús. Es otra verdad de fe, pero se refiere a Jesús, no a María.",
  },
  {
    frase: "María tuvo un papá y una mamá, como todos nosotros.",
    es: "ic",
    porque: "¡Sí! María fue concebida de forma natural. La tradición llama a sus padres Joaquín y Ana. Lo único distinto: fue preservada del pecado original.",
  },
  {
    frase: "Se celebra el 25 de marzo, nueve meses antes de Navidad.",
    es: "cv",
    porque: "El 25 de marzo es la Anunciación: el día en que el Hijo de Dios fue concebido en el seno de María.",
  },
  {
    frase: "Se celebra el 8 de diciembre, nueve meses antes del nacimiento de María (8 de septiembre).",
    es: "ic",
    porque: "La fiesta de la Inmaculada recuerda el primer instante de la vida de María.",
  },
] as const;

// ── Kejaritoméne ──
export const PALABRA = {
  griego: "κεχαριτωμένη",
  lectura: "kejaritoméne",
  partes: [
    {
      id: "ke",
      trozo: "κε",
      titulo: "Algo ya hecho… que permanece",
      texto: "Esta forma del verbo griego (llamada «perfecto») indica una acción ya cumplida cuyo efecto sigue presente. No es «la que será llenada», sino la que ya fue colmada de gracia y lo sigue estando.",
    },
    {
      id: "jari",
      trozo: "χαριτ",
      titulo: "Járis: la gracia",
      texto: "La raíz es járis, «gracia»: el amor gratuito de Dios que hace santo. El verbo significa algo así como «agraciar», «llenar de gracia».",
    },
    {
      id: "mene",
      trozo: "ωμένη",
      titulo: "Recibida de Otro",
      texto: "Es pasiva y femenina: «la que ha sido agraciada». María no se llenó de gracia a sí misma: Dios lo hizo en ella. Todo es regalo.",
    },
  ],
  nombre:
    "Lo más sorprendente: el ángel no le dice «Alégrate, María», sino «Alégrate, llena de gracia» (Lc 1,28). Lo usa como si fuera su nombre propio: así la ve Dios.",
  efesios:
    "En todo el Nuevo Testamento, este verbo solo aparece dos veces: aquí y en Efesios 1,6, donde san Pablo dice que Dios nos agració en su Hijo amado. Lo que Dios hizo en María desde el principio es lo que quiere hacer en todos nosotros.",
  honestidad:
    "Ojo: esta palabra no «demuestra» sola el dogma. La Iglesia, guiada por el Espíritu Santo, fue tomando conciencia a lo largo de los siglos de que la llena de gracia lo fue desde su concepción (CIC 491).",
  citas: [
    {
      antes: "Para dar su «sí» libremente al anuncio de su vocación, era preciso que María estuviese",
      texto: "totalmente conducida por la gracia de Dios",
      fuente: "Catecismo, n. 490",
    },
    {
      antes: "El Concilio contempla a María, la llena de gracia,",
      texto: "Enriquecida desde el primer instante de su concepción",
      fuente: "Concilio Vaticano II, Lumen Gentium 56",
    },
  ] satisfies Cita[],
};

// ── Pregunta 1: ¿por qué dice «mi Salvador»? ──
export const P1 = {
  pregunta: "Si María no tuvo pecado, ¿por qué en el Magníficat llama a Dios «mi Salvador»? (Lc 1,47)",
  conversen: "¿Se puede salvar a alguien de algo que todavía no le ha pasado? Piensen en ejemplos de la vida diaria.",
  opciones: [
    {
      texto: "Lo dice por humildad, pero en realidad no necesitaba ser salvada",
      ok: false,
      eco: "No. María de verdad necesitó al Salvador, como todo descendiente de Adán. Su santidad «le viene toda entera de Cristo» (CIC 492).",
    },
    {
      texto: "Fue salvada más tarde, cuando se bautizó",
      ok: false,
      eco: "No. La Iglesia enseña que fue preservada «en el primer instante de su concepción», no después.",
    },
    {
      texto: "Dios la salvó de antemano: la preservó del pecado antes de que la tocara",
      ok: true,
      eco: "¡Exacto! María fue salvada, y de la forma más perfecta: por prevención. Por eso puede llamar a Dios «mi Salvador» con toda verdad.",
    },
  ] satisfies Opcion[],
  pozo: {
    titulo: "Dos maneras de salvar",
    intro: "Un camino tiene un pozo profundo. Toca a cada caminante para ver cómo lo salva el mismo rescatista.",
    a: { nombre: "Caminante 1", accion: "Cae al pozo y lo rescatan", texto: "Cayó al pozo y el rescatista lo sacó con una cuerda. Fue salvado después de caer. Así nos salva Cristo a nosotros en el Bautismo." },
    b: { nombre: "Caminante 2", accion: "Lo detienen antes de caer", texto: "El rescatista lo sujetó justo antes de que cayera. ¡También fue salvado! Y de forma más perfecta: nunca se ensució. Así salvó Dios a María." },
    origen:
      "Este ejemplo se usa en la tradición franciscana desde el beato Juan Duns Escoto (siglo XIV), que ayudó a entender que preservar del pecado es la forma más perfecta de redimir.",
  },
  citas: [
    { texto: "en razón de los méritos redentores del que sería su Hijo, María ha sido preservada de la herencia del pecado original.", fuente: "San Juan Pablo II, Redemptoris Mater 10" },
    {
      antes: "Pío IX definió como dogma de fe que",
      texto: "la santísima Virgen María fue preservada inmune de toda mancha de la culpa original en el primer instante de su concepción",
      fuente: "Pío IX, Ineffabilis Deus (8 de diciembre de 1854)",
    },
    { antes: "Por eso la Iglesia dice que María fue", texto: "Redimida de modo eminente", fuente: "Lumen Gentium 53" },
    { antes: "Su santidad del todo singular", texto: "le viene toda entera de Cristo", fuente: "Catecismo, n. 492" },
  ] satisfies Cita[],
  ejemplo:
    "Un médico puede curarte cuando ya te enfermaste… o vacunarte para que la enfermedad nunca te toque. En los dos casos te salvó el mismo médico. María fue «vacunada» contra el pecado original por los méritos de Jesús, antes de nacer Él.",
  errores: [
    { nombre: "«María no necesitó Salvador»", texto: "Falso: ella misma canta «mi Salvador» (Lc 1,47). Fue redimida, y de modo eminente (LG 53)." },
    { nombre: "«María se lo ganó»", texto: "Falso: es un don gratuito de Dios en atención a los méritos de Cristo, no un premio por méritos propios." },
  ] satisfies ErrorDoctrinal[],
};

// ── Pregunta 2: «todos pecaron» ──
export const P2 = {
  pregunta: "La Biblia dice que «todos pecaron» (Rm 3,23). ¿Cómo es posible que María no?",
  conversen: "Antes de seguir: cuando alguien dice «todos», ¿siempre significa cada persona sin excepción? Busquen un ejemplo.",
  chat: [
    {
      pregunta: "Empecemos por Jesús. ¿Jesús es verdadero hombre?",
      opciones: [
        { texto: "Sí, verdadero hombre", ok: true, eco: "¡Así es! Verdadero Dios y verdadero hombre." },
        { texto: "No, solo parecía", ok: false, eco: "Sí lo es: nació, tuvo hambre, lloró y murió. Es verdadero hombre." },
      ],
    },
    {
      pregunta: "¿Y Jesús pecó alguna vez?",
      opciones: [
        { texto: "Nunca", ok: true, eco: "Correcto: fue probado en todo como nosotros, menos en el pecado (Hb 4,15). Entonces el «todos» de san Pablo no es una lista sin excepciones." },
        { texto: "Sí, como todos", ok: false, eco: "No: la carta a los Hebreos dice que fue probado en todo como nosotros, menos en el pecado (Hb 4,15). Ya tenemos un hombre que no pecó." },
      ],
    },
    {
      pregunta: "Otra: ¿un bebé de un mes ya cometió pecados personales?",
      opciones: [
        { texto: "No, todavía no", ok: true, eco: "Claro. San Pablo describe la condición de toda la humanidad: todos necesitamos a Cristo. No está contando los pecados de cada persona." },
        { texto: "Sí, muchos", ok: false, eco: "😅 Un bebé todavía no puede pecar por su cuenta. San Pablo habla de la condición de la humanidad: todos necesitamos a Cristo." },
      ],
    },
    {
      pregunta: "Entonces, ¿María necesitó a Cristo?",
      opciones: [
        { texto: "No, ella no", ok: false, eco: "Sí lo necesitó. La diferencia es cómo la salvó: por anticipado, preservándola del pecado." },
        { texto: "Sí, y la salvó por anticipado", ok: true, eco: "¡Eso es! Lo que dice san Pablo se cumple también en María: necesitó al Redentor. Solo que la salvó antes de caer." },
      ],
    },
  ] satisfies PasoChat[],
  conclusion: {
    titulo: "Todos necesitamos al Salvador. A María, Él la salvó antes de caer.",
    texto: "Y además, con la gracia de Dios, María nunca cometió ningún pecado en toda su vida. Fue libre de verdad: no era un robot. Dijo «sí» a Dios cada día, también al pie de la cruz.",
  },
  citas: [
    {
      antes: "María fue preservada del pecado original y durante toda su vida terrena,",
      texto: "por una gracia especial de Dios, no cometió ninguna clase de pecado",
      fuente: "Catecismo, n. 411",
    },
    { antes: "Nadie puede evitar durante toda su vida todos los pecados, aun los veniales,", texto: "si no es ello por privilegio especial de Dios, como de la bienaventurada Virgen lo enseña la Iglesia", fuente: "Concilio de Trento, sesión VI, canon 23" },
    {
      texto: "Exceptuando a la santa Virgen María, […] por el honor debido a nuestro Señor, cuando se trata de pecados, no quiero mover absolutamente ninguna cuestión",
      fuente: "San Agustín, De natura et gratia 36,42",
    },
  ] satisfies Cita[],
  limite:
    "Ojo: no decimos que María «no era como nosotros». Era plenamente humana, sintió cansancio, miedo y dolor. Lo que no tuvo fue pecado: y el pecado no es parte de lo humano, es lo que lo hiere.",
};

// ── Pregunta 3: el plan de Dios ──
export const P3 = {
  pregunta: "¿Por qué Dios quiso que María fuera inmaculada? ¿Cuál era su plan?",
  conversen: "Si fueras a recibir en tu casa a alguien muy importante, ¿cómo la prepararías? Ahora piensen: ¿qué casa preparó Dios para su Hijo?",
  opciones: [
    { texto: "Para que María fuera una diosa", ok: false, eco: "No. María es criatura: la más santa, pero criatura. Todo lo recibió de Dios." },
    { texto: "Porque María era mejor que todos y se lo merecía", ok: false, eco: "No fue un premio: antes de que María pudiera hacer nada, Dios ya la había llenado de gracia." },
    {
      texto: "Para preparar una madre digna para su Hijo… y mostrarnos lo que quiere hacer con todos",
      ok: true,
      eco: "¡Así es! Dios preparó una morada santa para su Hijo, y en María nos muestra hacia dónde nos lleva a todos.",
    },
  ] satisfies Opcion[],
  genesis: {
    texto: "Pondré enemistad entre ti y la mujer, entre tu descendencia y su descendencia.",
    fuente: "Gn 3,15",
    explicacion:
      "Justo después del primer pecado, Dios no abandona al ser humano: promete una victoria. Por eso este versículo se llama el «Protoevangelio», el primer anuncio de la Buena Noticia. Muchos Padres de la Iglesia ven en «la mujer» a María, la nueva Eva (CIC 410-411).",
  },
  parejas: [
    { eva: "Escucha a un ángel caído (la serpiente)", maria: "Escucha al ángel Gabriel" },
    { eva: "Desconfía de Dios y desobedece", maria: "Cree y dice: «Hágase en mí según tu palabra»" },
    { eva: "Junto a un árbol: el del paraíso", maria: "Junto a un árbol: la cruz de su Hijo (Jn 19,25)" },
    { eva: "Llamada «madre de todos los vivientes» (Gn 3,20)", maria: "Jesús nos la da como madre: «Ahí tienes a tu madre» (Jn 19,27)" },
  ],
  citas: [
    { texto: "El nudo de la desobediencia de Eva fue deshecho por la obediencia de María", fuente: "San Ireneo de Lyon, Contra las herejías III,22,4 (siglo II)" },
    {
      texto: "Eva, cuando aún era virgen e incorrupta, […] dio a luz la desobediencia y la muerte; […] la virgen María concibió fidelidad y gracia",
      fuente: "San Justino, Diálogo con Trifón 100 (siglo II)",
    },
    { antes: "Rezándole a Jesús, dice:", texto: "sólo tú y tu madre sois los completamente bellos", fuente: "San Efrén el Sirio, Himnos de Nísibe 27 (siglo IV)" },
  ] satisfies Cita[],
  plan: [
    { titulo: "La promesa", texto: "Tras el pecado, Dios anuncia que la serpiente será vencida (Gn 3,15).", emoji: "🌱" },
    { titulo: "La morada", texto: "Dios prepara para su Hijo una madre llena de gracia desde el primer instante.", emoji: "🏠" },
    { titulo: "La victoria", texto: "Jesús, nacido de María, vence al pecado y a la muerte en la cruz.", emoji: "✝️" },
    { titulo: "Nuestro destino", texto: "Dios nos eligió para ser santos e inmaculados ante Él por el amor (Ef 1,4). En María ya se cumplió lo que espera a toda la Iglesia.", emoji: "✨" },
  ],
};

// ── Historia ──
export const HISTORIA = [
  { año: "Siglo II", titulo: "Los primeros Padres", texto: "San Justino y san Ireneo ya llaman a María la nueva Eva: la mujer obediente que deshace el nudo de Eva." },
  { año: "Siglo IV-V", titulo: "Toda santa", texto: "San Efrén la canta «completamente bella»; san Agustín no quiere ni plantear la cuestión del pecado cuando se trata de ella." },
  {
    año: "Siglo VIII",
    titulo: "Una fiesta antigua",
    texto: "En Oriente ya se celebraba la concepción de María. Con los siglos, la fiesta llegó a toda la Iglesia. Hubo grandes teólogos que tenían dudas sobre cómo explicarlo, y la Iglesia fue profundizando con calma.",
  },
  {
    año: "1546",
    titulo: "Concilio de Trento",
    texto: "Al hablar del pecado original, el Concilio aclara que no es su intención incluir a la «bienaventurada e inmaculada Virgen María, Madre de Dios».",
  },
  {
    año: "1830",
    titulo: "La Medalla Milagrosa",
    texto: "En la capilla de la Rue du Bac (París), la Virgen se aparece a santa Catalina Labouré y pide la medalla con la oración «Oh María sin pecado concebida». La Virgen también pidió formar una asociación de jóvenes: de ese pedido nace nuestra Asociación de Juventudes Marianas Vicencianas.",
  },
  { año: "1854", titulo: "El dogma", texto: "El 8 de diciembre, el beato Pío IX proclama solemnemente que María fue preservada del pecado original desde el primer instante de su concepción." },
  { año: "1858", titulo: "Lourdes", texto: "Cuatro años después, la Virgen dice a santa Bernardita, que no sabía de teología: «Yo soy la Inmaculada Concepción»." },
];

// ── ¿Fiel o herejía? ──
export const TARJETAS: Tarjeta[] = [
  { frase: "La Inmaculada Concepción es cuando Jesús fue concebido sin padre humano.", fiel: false, porque: "Esa es la concepción virginal de Jesús. La Inmaculada habla de la concepción de María, sin pecado original." },
  { frase: "María fue preservada del pecado original desde el primer instante de su concepción.", fiel: true, porque: "Es el dogma definido por Pío IX en 1854 (CIC 491)." },
  { frase: "María no necesitó Salvador.", fiel: false, porque: "Ella dice «mi Salvador» (Lc 1,47). Fue redimida, y de modo eminente (LG 53)." },
  { frase: "María fue salvada por los méritos de Jesús, de manera anticipada.", fiel: true, porque: "«En razón de los méritos redentores del que sería su Hijo» (Redemptoris Mater 10)." },
  { frase: "María fue concebida por obra del Espíritu Santo, sin padres.", fiel: false, porque: "María tuvo padres y fue concebida de forma natural. Solo Jesús fue concebido por obra del Espíritu Santo." },
  { frase: "María se ganó ser inmaculada porque era muy buena.", fiel: false, porque: "Fue un don gratuito de Dios, antes de que ella pudiera hacer nada." },
  { frase: "Con la gracia de Dios, María no cometió ningún pecado en toda su vida.", fiel: true, porque: "«No cometió ninguna clase de pecado» (CIC 411)." },
  { frase: "La Inmaculada es un invento de 1854.", fiel: false, porque: "En 1854 se definió lo que la Iglesia ya creía y celebraba desde hacía siglos." },
  { frase: "Como no tenía pecado, María no era libre: no podía hacer otra cosa.", fiel: false, porque: "María fue plenamente libre. Dio su «sí» con fe y lo mantuvo toda su vida, también en la cruz." },
  { frase: "María es la nueva Eva.", fiel: true, porque: "Lo enseñan los Padres desde el siglo II, como san Justino y san Ireneo (CIC 411)." },
  { frase: "Como es inmaculada, María es divina y hay que adorarla.", fiel: false, porque: "María es criatura. A ella la veneramos; solo a Dios lo adoramos." },
  { frase: "Lo que Dios hizo en María es lo que quiere hacer en todos nosotros.", fiel: true, porque: "Nos eligió para ser santos e inmaculados ante Él (Ef 1,4)." },
];

export const RAZONAMIENTO = [
  "Dios quiso que su Hijo naciera de una mujer.",
  "Preparó para Él una madre llena de gracia.",
  "La salvó por anticipado, por los méritos de Jesús.",
  "Por eso María es la Inmaculada: la obra más bella de la gracia de su Hijo.",
];

export const ORACION: Oracion = {
  titulo: "La oración de la Medalla",
  nota: "Es la oración que la Virgen pidió grabar en la Medalla Milagrosa en 1830. ¡La oración de nuestra familia vicenciana!",
  texto: [
    "Oh María sin pecado concebida, ruega por nosotros que recurrimos a ti.",
    "Bendita sea tu pureza y eternamente lo sea, pues todo un Dios se recrea en tan graciosa belleza. A ti, celestial princesa, Virgen sagrada María, yo te ofrezco en este día alma, vida y corazón. Mírame con compasión, no me dejes, Madre mía. Amén.",
  ],
};

export const ME_LLEVO = [
  "Inmaculada Concepción: María fue preservada del pecado original desde el primer instante de su vida.",
  "María sí necesitó Salvador: Jesús la salvó por anticipado, de la forma más perfecta.",
  "En María vemos lo que Dios quiere hacer con nosotros: hacernos santos e inmaculados por amor.",
];

export const CONVERSEN_FINAL = [
  "¿Cómo le explicarías a un amigo la diferencia entre la Inmaculada Concepción y la concepción virginal de Jesús?",
  "Dios preparó a María para recibir a Jesús. ¿Cómo puedes preparar tu corazón para recibirlo, por ejemplo en la Eucaristía?",
  "La Medalla Milagrosa es parte de nuestro carisma. ¿A quién podrías regalarle una medalla y explicarle su sentido?",
];

export const FUENTES = [
  "Sagrada Escritura: Gn 3,15.20; Lc 1,28.47; Rm 3,23; Hb 4,15; Ef 1,4-6; Jn 19,25-27; Ap 12,1",
  "Catecismo de la Iglesia Católica, n. 410-411, 490-493",
  "Pío IX, bula Ineffabilis Deus (1854)",
  "Concilio de Trento, sesión V (decreto sobre el pecado original) y sesión VI, canon 23",
  "Concilio Vaticano II, Lumen Gentium 53, 56 y 59",
  "San Juan Pablo II, Redemptoris Mater 10 y catequesis de los miércoles (1996)",
  "San Ireneo, Contra las herejías III,22,4; san Justino, Diálogo con Trifón 100; san Efrén, Himnos de Nísibe 27; san Agustín, De natura et gratia 36,42",
];

export const PROFUNDIZAR: Recurso[] = [
  // ── Tengo 5 minutos
  {
    camino: "hoy",
    tipo: "Biblia",
    titulo: "Lucas 1,26-38",
    autor: "La Anunciación",
    porque: "Lee despacio el saludo del ángel: «Alégrate, llena de gracia». Quédate con esa palabra y piensa que Dios también te mira con amor.",
  },
  {
    camino: "hoy",
    tipo: "Biblia",
    titulo: "Efesios 1,3-6",
    autor: "San Pablo",
    porque: "La segunda lectura de la misa del 8 de diciembre: Dios nos eligió para ser santos e inmaculados. Es el plan que en María ya se cumplió.",
  },
  {
    camino: "hoy",
    tipo: "Santos",
    titulo: "La Medalla Milagrosa",
    autor: "Santa Catalina Labouré, 1830",
    porque: "Lleva tu medalla o consigue una. Cada vez que la veas, reza la jaculatoria: «Oh María sin pecado concebida, ruega por nosotros que recurrimos a ti».",
  },
  {
    camino: "hoy",
    tipo: "Para visitar",
    titulo: "Lourdes, 25 de marzo de 1858",
    porque: "Busca la historia de la aparición número 16: santa Bernardita pregunta su nombre y la Virgen responde «Yo soy la Inmaculada Concepción».",
  },
  // ── Una lectura esta semana
  {
    camino: "semana",
    tipo: "Iglesia",
    titulo: "Catecismo de la Iglesia Católica, n. 487-493",
    porque: "Cinco números cortos que resumen todo: la llena de gracia, el dogma de 1854, la santidad de María y su redención.",
    href: `${VAT}/archive/catechism_sp/index_sp.html`,
  },
  {
    camino: "semana",
    tipo: "Iglesia",
    titulo: "Redemptoris Mater, n. 7-11",
    autor: "San Juan Pablo II (1987)",
    porque: "El Papa explica la «llena de gracia» y la Inmaculada dentro del plan de salvación que empieza en Efesios 1.",
    href: `${VAT}/content/john-paul-ii/es/encyclicals/documents/hf_jp-ii_enc_25031987_redemptoris-mater.html`,
  },
  {
    camino: "semana",
    tipo: "Iglesia",
    titulo: "Catequesis marianas de 1996",
    autor: "San Juan Pablo II",
    porque: "Varias audiencias de los miércoles (mayo-junio de 1996) dedicadas a la Inmaculada: la Escritura, los Padres, el dogma y la santidad de María.",
  },
  {
    camino: "semana",
    tipo: "Libro",
    titulo: "Dios te salve, Reina y Madre",
    autor: "Scott Hahn",
    porque: "Explica con la Biblia la nueva Eva, el arca de la alianza y la Inmaculada. Muy claro y con ejemplos.",
  },
  {
    camino: "semana",
    tipo: "Santos",
    titulo: "La vida de santa Catalina Labouré",
    porque: "Una Hija de la Caridad sencilla, que guardó en silencio las apariciones durante 46 años. Su humildad es otra forma de pureza.",
  },
  // ── Estudiarlo a fondo
  {
    camino: "fondo",
    tipo: "Iglesia",
    titulo: "Ineffabilis Deus",
    autor: "Beato Pío IX (1854)",
    porque: "La bula que define el dogma. Antes de la definición repasa la Escritura, los Padres y la fe de toda la Iglesia.",
  },
  {
    camino: "fondo",
    tipo: "Iglesia",
    titulo: "Lumen Gentium, capítulo VIII",
    autor: "Concilio Vaticano II",
    porque: "Los números 53, 56 y 59 sitúan la Inmaculada dentro de todo el misterio de Cristo y de la Iglesia.",
    href: `${VAT}/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_sp.html`,
  },
  {
    camino: "fondo",
    tipo: "Iglesia",
    titulo: "Fulgens corona",
    autor: "Venerable Pío XII (1953)",
    porque: "Encíclica para el centenario del dogma. Recoge testimonios de los Padres, como el de san Efrén.",
  },
  {
    camino: "fondo",
    tipo: "Padres",
    titulo: "Contra las herejías, libro III, 22",
    autor: "San Ireneo de Lyon",
    porque: "El texto clásico de la nueva Eva: Cristo recapitula a Adán y María desata el nudo de Eva.",
  },
  {
    camino: "fondo",
    tipo: "Padres",
    titulo: "Diálogo con Trifón, 100",
    autor: "San Justino Mártir",
    porque: "El testimonio más antiguo del paralelo Eva-María, escrito a mediados del siglo II.",
  },
  {
    camino: "fondo",
    tipo: "Libro",
    titulo: "La hija de Sión",
    autor: "Joseph Ratzinger",
    porque: "Lee a María desde el Antiguo Testamento, como la «hija de Sión», el Israel fiel. Ayuda a ver la Inmaculada como obra de la gracia y no como un privilegio aislado.",
  },
];
