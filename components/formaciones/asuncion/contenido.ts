// Contenido de la formación «María, asunta al cielo» (dogma de la Asunción).
// Fuentes: Munificentissimus Deus (Pío XII, 1950), Lumen Gentium 59, 62 y 68, Catecismo
// (CIC 966-975, 954-958, 1021-1023, 997-1001), Benedictus Deus (Benedicto XII, 1336),
// Dei Verbum 9, san Juan Damasceno, san Germán de Constantinopla y san Andrés de Creta.
// Lo que va entre comillas son fragmentos literales; lo que va en `antes` y las
// explicaciones son paráfrasis catequéticas.

import { VAT, type Cita, type ErrorDoctrinal, type Opcion, type Oracion, type PasoChat, type Recurso, type Tarjeta } from "@/components/formaciones/shared/tipos";

export const SLUG = "asuncion";
export const TITULO = "María, asunta al cielo";

// ── «Una gran señal en el cielo» (Ap 12,1): los detalles del ícono ──
export interface Senal {
  id: "corona" | "sol" | "luna" | "nubes";
  x: number;
  y: number;
  titulo: string;
  texto: string;
  cita: string;
}

export const SENALES: Senal[] = [
  {
    id: "corona",
    x: 150,
    y: 58,
    titulo: "Una corona de doce estrellas",
    texto:
      "Doce, como las tribus de Israel y los apóstoles: María es la madre del pueblo de Dios. La corona dice también que Dios la enalteció como Reina, porque es la madre del Rey.",
    cita: "Ap 12,1 · Lumen Gentium 59",
  },
  {
    id: "sol",
    x: 232,
    y: 150,
    titulo: "Vestida de sol",
    texto: "María está envuelta en la luz de Dios. No brilla con luz propia: brilla con la luz de su Hijo, el «Sol de justicia» (Mal 3,20).",
    cita: "Ap 12,1",
  },
  {
    id: "luna",
    x: 150,
    y: 318,
    titulo: "La luna bajo sus pies",
    texto:
      "La luna, que crece y mengua, es imagen de lo que pasa y se acaba. María ya no está sometida a la muerte ni a la corrupción: vive para siempre con Dios.",
    cita: "Ap 12,1",
  },
  {
    id: "nubes",
    x: 64,
    y: 270,
    titulo: "Llevada sobre las nubes",
    texto:
      "En la Biblia, la nube es señal de la presencia de Dios. María no sube por su propio poder: Dios la lleva, en cuerpo y alma, a su gloria. Por eso se dice «Asunción» (ser asumida, llevada).",
    cita: "Ex 13,21 · Hch 1,9",
  },
];

export const SENALES_CITA: Cita = {
  texto: "Apareció en el cielo una gran señal: una mujer vestida del sol, con la luna bajo sus pies, y una corona de doce estrellas sobre su cabeza",
  fuente: "Apocalipsis 12,1",
};

export const DEFINICION: Cita = {
  antes: "El 1 de noviembre de 1950, el papa Pío XII definió como dogma que",
  texto: "la Inmaculada Madre de Dios, siempre Virgen María, cumplido el curso de su vida terrena, fue asunta en cuerpo y alma a la gloria celestial",
  fuente: "Munificentissimus Deus, 44",
};

// ── Pregunta 1: ¿en serio subió en cuerpo y alma? ──
export const P1 = {
  pregunta: "¿En serio María subió al cielo en cuerpo y alma? ¿Se puede subir al cielo con el cuerpo?",
  conversen: "Cuando piensan en el cielo, ¿se lo imaginan con cuerpos o solo con «almitas» flotando? ¿Por qué?",
  opciones: [
    {
      texto: "No: al cielo solo llega el alma",
      ok: false,
      eco: "Hoy, los santos están en el cielo con su alma. Pero Dios no se olvida del cuerpo: al final todos resucitaremos con él (CIC 997). En María, eso ya se cumplió.",
    },
    {
      texto: "Sí, porque Dios la llevó a su gloria con su cuerpo",
      ok: true,
      eco: "¡Así es! No subió por su propio poder: Dios la llevó, en cuerpo y alma. Y no es la única vez que la Biblia cuenta algo así. Míralo:",
    },
    {
      texto: "Es una forma bonita de decir que está en nuestro corazón",
      ok: false,
      eco: "Es más que eso. La Iglesia habla de algo real: María está con Dios en cuerpo y alma, no solo en nuestro recuerdo.",
    },
  ] satisfies Opcion[],
  llevados: [
    {
      id: "enoc",
      emoji: "🚶",
      titulo: "Enoc",
      cita: "Gn 5,24 · Heb 11,5",
      texto: "«Enoc anduvo con Dios, y desapareció porque Dios se lo llevó». La carta a los Hebreos dice que fue llevado «sin ver la muerte».",
    },
    {
      id: "elias",
      emoji: "🔥",
      titulo: "Elías",
      cita: "2 Re 2,11",
      texto: "Mientras Elías conversaba con Eliseo, un carro de fuego los separó, y «Elías subió al cielo en el torbellino».",
    },
    {
      id: "jesus",
      emoji: "✝️",
      titulo: "Jesús resucitado",
      cita: "Hch 1,9 · Lc 24,39",
      texto: "Jesús resucitó con su cuerpo («tóquenme: un fantasma no tiene carne y huesos») y subió al cielo ante sus discípulos. Él es el primero, y abre el camino.",
    },
  ],
  cuerpo: {
    titulo: "¿Cómo es un cuerpo en el cielo?",
    texto:
      "No es un cuerpo cansado, que se enferma y envejece: es el mismo cuerpo, pero transformado por Dios, glorioso. San Pablo lo compara con una semilla: se siembra algo pequeño y frágil, y brota algo lleno de vida (1 Co 15,42-44).",
    limite: "Ojo: no sabemos «dónde» queda el cielo en un mapa. El cielo no es un lugar del universo, sino estar con Dios para siempre. María está ahí, con su cuerpo glorioso.",
    /** 1 Co 15,42-43: lo que se siembra y lo que resucita */
    etapas: [
      { siembra: "corruptible", resucita: "incorruptible", emoji: "✨" },
      { siembra: "sin gloria", resucita: "glorioso", emoji: "☀️" },
      { siembra: "débil", resucita: "fuerte", emoji: "💪" },
    ],
  },
  citas: [
    {
      antes: "La Asunción de la Virgen es",
      texto: "una participación singular en la Resurrección de su Hijo y una anticipación de la resurrección de los demás cristianos",
      fuente: "Catecismo, n. 966",
    },
    {
      antes: "Fue enaltecida por Dios como Reina del universo",
      texto: "para ser conformada más plenamente a su Hijo, Señor de los señores y vencedor del pecado y de la muerte",
      fuente: "Lumen Gentium 59 · Catecismo, n. 966",
    },
  ] satisfies Cita[],
  errores: [
    { nombre: "«María subió al cielo por su propio poder»", texto: "No: eso solo lo hizo Jesús, que es Dios (Ascensión). María fue llevada por Dios (Asunción)." },
    { nombre: "«Como está en el cielo con su cuerpo, es una diosa»", texto: "No: María sigue siendo criatura. Lo que tiene es regalo de Dios, el mismo que Él nos promete a nosotros." },
  ] satisfies ErrorDoctrinal[],
};

// ── ¿Ascensión o Asunción? ──
export const ASC = {
  intro: "Se parecen mucho, pero no son lo mismo. ¿De cuál habla cada frase?",
  frases: [
    { texto: "Sube al cielo por su propio poder, porque es Dios.", de: "ascension" },
    { texto: "Es llevada al cielo por Dios, en cuerpo y alma.", de: "asuncion" },
    { texto: "Ocurre cuarenta días después de la Resurrección.", de: "ascension" },
    { texto: "Se celebra el 15 de agosto.", de: "asuncion" },
    { texto: "Los discípulos lo ven elevarse hasta que una nube lo oculta.", de: "ascension" },
    { texto: "Es un regalo de Dios a una criatura: el primero de los redimidos en llegar a la meta.", de: "asuncion" },
  ] as { texto: string; de: "ascension" | "asuncion" }[],
  clave: {
    titulo: "Jesús asciende; María es asunta.",
    texto: "Ascensión viene de «ascender», subir por uno mismo. Asunción viene de «asumir», tomar o llevar: Dios toma a María y la lleva junto a su Hijo.",
  },
};

// ── Pregunta 2: ¿dónde lo dice la Biblia? ──
export const P2 = {
  pregunta: "Si la Biblia no cuenta la Asunción, ¿de dónde la saca la Iglesia?",
  conversen: "¿Todo lo que creemos tiene que estar escrito palabra por palabra en la Biblia? ¿Dónde dice la Biblia cuáles libros forman la Biblia?",
  opciones: [
    { texto: "Se la inventó un papa en 1950", ok: false, eco: "No. Pío XII no inventó nada: declaró algo que los cristianos ya celebraban desde hacía unos 1400 años. Lo verás en la línea del tiempo." },
    {
      texto: "De la Biblia leída en la Tradición viva de la Iglesia",
      ok: true,
      eco: "¡Exacto! La Palabra de Dios nos llega por la Escritura y por la Tradición, que brotan de la misma fuente divina (Dei Verbum 9). Y la Biblia sí deja pistas. Vamos a verlas.",
    },
    { texto: "De una visión que tuvo un santo", ok: false, eco: "No. Los dogmas no se apoyan en revelaciones privadas, sino en la Revelación que Dios confió a toda la Iglesia." },
  ] satisfies Opcion[],
  // El Arca de la Alianza y María: 2 Sam 6 y Lc 1
  parejas: [
    { id: "camino", arca: "El arca va a una ciudad de la montaña de Judá", arcaCita: "2 Sam 6,2", maria: "María va de prisa a un pueblo de la montaña de Judá", mariaCita: "Lc 1,39" },
    { id: "quien", arca: "David: «¿Cómo va a venir a mí el arca del Señor?»", arcaCita: "2 Sam 6,9", maria: "Isabel: «¿Quién soy yo para que me visite la madre de mi Señor?»", mariaCita: "Lc 1,43" },
    { id: "salta", arca: "David salta y danza de alegría ante el arca", arcaCita: "2 Sam 6,14-16", maria: "Juan salta de alegría en el seno de Isabel", mariaCita: "Lc 1,41.44" },
    { id: "meses", arca: "El arca se queda tres meses en casa de Obed-Edom", arcaCita: "2 Sam 6,11", maria: "María se queda unos tres meses con Isabel", mariaCita: "Lc 1,56" },
  ],
  arca: {
    titulo: "María es el Arca de la nueva Alianza",
    /** Lo que guardaba el arca y lo que llevó María (Heb 9,4) */
    pares: [
      { arca: "Las tablas de la Ley", arcaEmoji: "📜", maria: "Jesús, la Palabra de Dios hecha carne", mariaEmoji: "📖" },
      { arca: "El maná del desierto", arcaEmoji: "🍯", maria: "Jesús, el Pan de vida", mariaEmoji: "🍞" },
      { arca: "La vara de Aarón, el sacerdote", arcaEmoji: "🌿", maria: "Jesús, el Sumo Sacerdote", mariaEmoji: "✝️" },
    ],
    texto:
      "El arca guardaba las tablas de la Ley, el maná y la vara de Aarón (Heb 9,4). María llevó en su seno a Jesús: la Palabra de Dios, el Pan de vida y el Sumo Sacerdote. Por eso la llamamos, en las letanías, «Arca de la Alianza».",
  },
  apocalipsis: {
    titulo: "Y el Arca apareció… en el cielo",
    cita: "Ap 11,19–12,1",
    texto:
      "San Juan ve abrirse el templo de Dios en el cielo, y aparece el arca de la alianza. Y enseguida: «una gran señal en el cielo: una mujer vestida del sol». La mujer que da a luz al Niño que regirá las naciones (Ap 12,5) está en el cielo.",
  },
  dato:
    "Un dato precioso: la traducción griega antigua de la Biblia llama a la madera del arca «madera incorruptible» (Ex 25,10). La tradición vio ahí a María: el arca que no se corrompe.",
  pistas: [
    { cita: "Gn 3,15", texto: "La mujer y su descendencia vencen a la serpiente. Si María participó en la victoria sobre el pecado, participa también en la victoria sobre la muerte, que es su fruto (1 Co 15,54-57)." },
    { cita: "Lc 1,28", texto: "«Llena de gracia». Quien estuvo siempre llena de Dios no quedó en poder de la corrupción del sepulcro." },
    { cita: "Sal 132,8", texto: "«Levántate, Señor, ven a tu lugar de reposo, tú y el arca de tu poder». Los Padres lo leyeron pensando en Jesús que sube… con el arca, su madre." },
  ],
  citas: [
    {
      antes: "La Tradición y la Sagrada Escritura",
      texto: "están íntimamente unidas y compenetradas",
      fuente: "Dei Verbum 9 · Catecismo, n. 80",
    },
  ] satisfies Cita[],
  error: {
    nombre: "«Solo creo lo que está escrito en la Biblia»",
    texto:
      "Ni la misma Biblia dice eso. San Pablo pide guardar las tradiciones recibidas «de palabra o por carta» (2 Tes 2,15). Y la lista de los libros de la Biblia la conocemos gracias a la Tradición de la Iglesia.",
  } satisfies ErrorDoctrinal,
};

// ── Lo que la Iglesia siempre creyó: Padres, concilios y magisterio ──
export const LINEA = [
  {
    fecha: "Siglo I",
    emoji: "📜",
    titulo: "La Biblia y los apóstoles",
    texto: "María vive con el discípulo amado (Jn 19,27) y reza con la primera comunidad (Hch 1,14). La Escritura no cuenta su final, pero deja las pistas que acabamos de ver.",
  },
  {
    fecha: "Siglo V",
    emoji: "⛪",
    titulo: "Jerusalén celebra a María",
    texto: "En Jerusalén se celebra cada 15 de agosto una gran fiesta de la Madre de Dios, que con el tiempo se llamará la «Dormición»: el paso de María de esta vida a Dios.",
  },
  {
    fecha: "Hacia el año 600",
    emoji: "👑",
    titulo: "La fiesta se extiende",
    texto: "El emperador Mauricio manda celebrar la Dormición de María el 15 de agosto en todo el Imperio. Pronto se celebra también en Roma.",
  },
  {
    fecha: "Siglos VII-VIII",
    emoji: "🕯️",
    titulo: "Los Padres de la Iglesia la predican",
    texto:
      "San Germán de Constantinopla, san Andrés de Creta y san Juan Damasceno predican que el cuerpo de la Madre de Dios no conoció la corrupción del sepulcro: convenía que quien llevó en su seno a la Vida fuera llevada junto a su Hijo.",
  },
  {
    fecha: "Siglos IX-XIX",
    emoji: "🙏",
    titulo: "Toda la Iglesia lo cree y lo canta",
    texto: "Durante siglos, en Oriente y en Occidente, se celebra la fiesta, se predica en las homilías y se reza en el Rosario: es el cuarto misterio glorioso.",
  },
  {
    fecha: "1946",
    emoji: "✉️",
    titulo: "El papa pregunta a todos los obispos",
    texto: "Pío XII escribe a todos los obispos del mundo: «¿Creen ustedes y sus fieles en la Asunción? ¿Se puede definir?». La respuesta es casi unánime: sí.",
  },
  {
    fecha: "1 de noviembre de 1950",
    emoji: "✨",
    titulo: "Pío XII lo proclama dogma",
    texto: "Con la constitución Munificentissimus Deus, el papa define solemnemente la Asunción ante una multitud en la plaza de San Pedro.",
  },
  {
    fecha: "1964 y 1992",
    emoji: "📘",
    titulo: "El Concilio y el Catecismo",
    texto: "El Concilio Vaticano II la enseña en Lumen Gentium 59, y el Catecismo la recoge en el n. 966.",
  },
];

export const P2B = {
  pregunta: "Si los cristianos ya lo creían, ¿por qué se proclamó recién en 1950?",
  conversen: "¿Una verdad empieza a ser verdad el día en que se escribe, o ya era verdad antes?",
  chat: [
    {
      pregunta: "La Santísima Trinidad, ¿empezó a existir cuando el Concilio de Nicea (325) explicó que el Hijo es Dios como el Padre?",
      opciones: [
        { texto: "No, Dios siempre fue Trinidad", ok: true, eco: "¡Claro! El concilio no inventó la Trinidad: la expresó con palabras precisas cuando hizo falta. Lo mismo pasa con los dogmas marianos." },
        { texto: "Sí, desde ese día", ok: false, eco: "No: Dios siempre fue Padre, Hijo y Espíritu Santo. El concilio solo lo dijo con claridad. Un dogma no crea la verdad: la declara." },
      ],
    },
    {
      pregunta: "Cuando en una familia se celebra un cumpleaños desde hace muchos años y un día alguien lo escribe en el álbum familiar, ¿la fecha se vuelve verdadera ese día?",
      opciones: [
        { texto: "No, ya era verdad; solo quedó por escrito", ok: true, eco: "Exacto. En 1950 la Iglesia puso «por escrito», con toda su autoridad, lo que vivía y celebraba desde el siglo V." },
        { texto: "Sí, antes no contaba", ok: false, eco: "Sí contaba: la familia lo celebraba igual. Así pasó con la Asunción: se celebraba desde hacía unos 1400 años." },
      ],
    },
    {
      pregunta: "Último: ¿a un dogma lo puede cambiar después otro papa o la votación de la gente?",
      opciones: [
        {
          texto: "No, porque es verdad revelada por Dios",
          ok: true,
          eco: "Así es. Al definir un dogma, el papa no da su opinión: con la asistencia del Espíritu Santo declara lo que Dios reveló, y eso no cambia (CIC 88-91).",
        },
        { texto: "Sí, si la mayoría quiere", ok: false, eco: "No: la verdad de Dios no se vota. El dogma declara lo que Dios reveló, y eso no cambia (CIC 88-91)." },
      ],
    },
  ] satisfies PasoChat[],
  conclusion: {
    titulo: "Un dogma no inventa: declara.",
    texto:
      "Por eso la Iglesia proclamó la Asunción cuando todo el pueblo de Dios ya la creía. Es una de las pocas veces en que un papa ha definido un dogma de forma solemne («ex cathedra»), como Pío IX con la Inmaculada en 1854.",
  },
};

// ── Preguntas que siempre salen ──
export const RAPIDAS = [
  {
    id: "murio",
    corto: "No es dogma: el Papa lo dejó abierto.",
    emoji: "🕊️",
    pregunta: "¿María murió antes de ser llevada al cielo?",
    respuesta:
      "El dogma no lo dice: Pío XII escribió «cumplido el curso de su vida terrena» y dejó la pregunta abierta. La tradición de Oriente habla de su «Dormición» (se durmió en el Señor), y san Juan Pablo II enseñó que lo más probable es que muriera como su Hijo, para después resucitar. Lo que es dogma es que su cuerpo no quedó en el sepulcro.",
  },
  {
    id: "tumba",
    corto: "Existe… y está vacía.",
    emoji: "🪦",
    pregunta: "¿Y dónde está su tumba?",
    respuesta:
      "En Jerusalén, junto al huerto de Getsemaní, se venera desde muy antiguo la «Tumba de la Virgen»… vacía. A diferencia de los apóstoles y de tantos santos, cuyos restos se veneran, ninguna iglesia ha dicho nunca tener el cuerpo de María.",
  },
  {
    id: "reina",
    corto: "Porque es la Madre del Rey.",
    emoji: "👑",
    pregunta: "¿Por qué la llamamos Reina?",
    respuesta:
      "En el Israel antiguo, la reina era la madre del rey: Salomón hizo poner un trono para su madre Betsabé a su derecha (1 Re 2,19). Jesús es el Rey, y María es la Reina Madre que intercede ante Él. Es el quinto misterio glorioso.",
  },
  {
    id: "jn313",
    corto: "Jesús sube solo; a María la llevan.",
    emoji: "📖",
    pregunta: "Pero Jesús dijo: «nadie ha subido al cielo sino el que bajó del cielo» (Jn 3,13)",
    respuesta:
      "Jesús habla de sí mismo: nadie subió al cielo por su propio poder para conocer los secretos de Dios y contárnoslos, solo Él, que viene del Padre. María no subió sola: fue llevada, como Enoc y Elías.",
  },
  {
    id: "importa",
    corto: "Lo que Dios hizo en ella, lo quiere hacer en ti.",
    emoji: "💡",
    pregunta: "¿Y a mí qué me cambia que María esté en el cielo?",
    respuesta:
      "¡Mucho! María es como la hermana mayor que ya llegó a la meta: lo que Dios hizo en ella, lo quiere hacer en ti. Tu cuerpo, tus seres queridos que murieron, tu historia: nada está destinado a perderse.",
  },
];

// ── Pregunta 3: si esperamos al Salvador, ¿cómo María ya está en el cielo escuchándonos? ──
export const P3 = {
  pregunta: "Si todavía esperamos que Jesús vuelva y los muertos resuciten al final, ¿cómo es posible que María ya esté en el cielo escuchándonos?",
  conversen: "Cuando muere alguien que queremos, ¿dónde creen que está ahora? ¿Esperando dormido, o ya con Dios?",
  chat: [
    {
      pregunta: "En la cruz, Jesús le dice al buen ladrón: «Te aseguro que hoy estarás conmigo en el paraíso» (Lc 23,43). ¿Cuándo?",
      opciones: [
        { texto: "Hoy mismo", ok: true, eco: "¡Exacto! No le dice «al fin del mundo», sino «hoy». Quien muere en gracia de Dios no tiene que esperar para estar con Él." },
        { texto: "Al fin del mundo", ok: false, eco: "Jesús dice «hoy». Quien muere en la amistad de Dios va a estar con Él ya, sin esperar al fin del mundo (CIC 1023)." },
      ],
    },
    {
      pregunta: "En la Transfiguración, Moisés y Elías aparecen y conversan con Jesús (Mt 17,3). Moisés había muerto hacía siglos. ¿Estaba dormido sin saber nada?",
      opciones: [
        { texto: "No, estaba vivo para Dios", ok: true, eco: "Así es. Jesús lo dijo: Dios «no es Dios de muertos, sino de vivos, porque para Él todos están vivos» (Lc 20,38)." },
        { texto: "Sí, estaba dormido", ok: false, eco: "No: ¡conversaba con Jesús! Para Dios «todos están vivos» (Lc 20,38). Los que mueren en Él no están dormidos sin saber nada." },
      ],
    },
    {
      pregunta: "En el Apocalipsis, los ancianos del cielo presentan «copas de oro llenas de incienso, que son las oraciones de los santos» (Ap 5,8). ¿Las oraciones de la tierra llegan al cielo?",
      opciones: [
        { texto: "Sí, y los del cielo las presentan a Dios", ok: true, eco: "¡Eso es la comunión de los santos! Los que están con Dios no se desentienden de nosotros: interceden por nosotros (CIC 956)." },
        { texto: "No, el cielo no se entera", ok: false, eco: "El Apocalipsis dice lo contrario: en el cielo se presentan a Dios las oraciones de la tierra (Ap 5,8). Los santos interceden por nosotros (CIC 956)." },
      ],
    },
  ] satisfies PasoChat[],
  tiempos: [
    {
      id: "hoy",
      emoji: "🕊️",
      titulo: "Hoy, al morir",
      texto: "El alma de quien muere en gracia de Dios, ya purificada, va a estar con Dios y lo ve cara a cara. No espera dormida.",
      cita: "Lc 23,43 · Catecismo, n. 1023",
    },
    {
      id: "final",
      emoji: "🎺",
      titulo: "Al final, cuando Jesús vuelva",
      texto: "Esperamos la segunda venida de Jesús. Entonces resucitarán los cuerpos y se unirán a sus almas: la salvación será completa, para todos.",
      cita: "1 Tes 4,16 · Catecismo, n. 997-1001",
    },
    {
      id: "maria",
      emoji: "💙",
      titulo: "María: ya, las dos cosas",
      texto: "Los santos están ya con Dios en alma, y esperan la resurrección de su cuerpo. María es la única que ya vive con Dios en cuerpo y alma, junto a Jesús: Dios le adelantó lo que nos dará a todos.",
      cita: "Catecismo, n. 966 y 974",
    },
  ],
  clave: {
    titulo: "Lo que esperamos es la plenitud, no el comienzo.",
    texto:
      "Esperar la venida del Salvador no quiere decir que los que murieron en Él estén lejos de Dios. Quiere decir que todavía falta lo último: la resurrección de los cuerpos y el mundo nuevo. Y en María, eso ya empezó.",
  },
  escucha: {
    cadena: [
      { emoji: "🙋", titulo: "Tú", texto: "le pides que rece por ti" },
      { emoji: "💙", titulo: "María", texto: "presenta tu súplica" },
      { emoji: "✝️", titulo: "Jesús", texto: "el único Mediador, escucha" },
    ],
    titulo: "¿Y cómo puede escucharnos a todos a la vez?",
    texto:
      "María no es Dios: no lo sabe todo ni está en todas partes por su poder. Pero vive en Dios, fuera de nuestro tiempo, y Dios le concede conocer y presentarle las súplicas de sus hijos. Es como pedirle a tu mamá que rece por ti… solo que ella está junto al Hijo.",
    ejemplo: "Así como en la tierra pides a un amigo «reza por mí», en el cielo pides lo mismo a María y a los santos. No compiten con Jesús: rezan contigo a Jesús (1 Tim 2,5 y Sant 5,16 van juntos).",
  },
  citas: [
    {
      antes: "Asunta a los cielos, no ha dejado esta misión salvadora, sino que",
      texto: "con su múltiple intercesión continúa obteniéndonos los dones de la salvación eterna",
      fuente: "Lumen Gentium 62 · Catecismo, n. 969",
    },
    {
      antes: "La Madre de Jesús, glorificada ya en cuerpo y alma, brilla ante el pueblo de Dios en marcha",
      texto: "como señal de esperanza cierta y de consuelo",
      fuente: "Lumen Gentium 68 · Catecismo, n. 972",
    },
  ] satisfies Cita[],
  errores: [
    {
      nombre: "El «sueño de las almas»",
      texto: "Decía que los muertos duermen sin saber nada hasta el fin del mundo. El papa Benedicto XII (Benedictus Deus, 1336) enseñó que las almas de los santos ven ya a Dios, antes de la resurrección de los cuerpos.",
    },
    { nombre: "«María lo escucha todo por su propio poder, como Dios»", texto: "No: solo Dios está en todas partes. María nos escucha porque vive en Dios y Él se lo concede." },
  ] satisfies ErrorDoctrinal[],
};

// ── ¿Qué llega al cielo? (llevarlo a la vida) ──
export const MALETA = {
  intro: "María llegó a la meta. ¿Y tú qué llevarías al cielo? Decide si cada cosa llega o se queda.",
  items: [
    { texto: "El tiempo que pasaste cuidando a tu abuela enferma", llega: true, porque: "El amor es lo único que no pasa (1 Co 13,8)." },
    { texto: "Tus seguidores y tus likes", llega: false, porque: "Se quedan aquí. Pueden servir para algo bueno, pero no son el tesoro." },
    { texto: "El plato de comida que diste a quien tenía hambre", llega: true, porque: "«Tuve hambre y me diste de comer» (Mt 25,35). Lo que haces por los pobres lo haces por Jesús: ¡es nuestro carisma vicenciano!" },
    { texto: "Tu celular nuevo", llega: false, porque: "«Donde está tu tesoro, allí estará tu corazón» (Mt 6,21). Las cosas se quedan." },
    { texto: "El perdón que diste aunque te costó", llega: true, porque: "«Perdonen y serán perdonados» (Lc 6,37). El perdón construye el cielo desde ya." },
    { texto: "Tu propio cuerpo", llega: true, porque: "¡Sorpresa! Resucitará glorioso, como el de María. Por eso tu cuerpo es templo y merece respeto (1 Co 6,19-20)." },
    { texto: "Tu fama y lo que piensan de ti", llega: false, porque: "Dios no mira las apariencias sino el corazón (1 Sam 16,7)." },
  ],
  clave: {
    titulo: "Mirar al cielo sin dejar la tierra",
    texto:
      "La Asunción no nos saca del mundo: nos dice que lo que hacemos con amor aquí tiene valor para siempre. Por eso María, desde el cielo, nos sigue mostrando el camino: servir, amar y cuidar a los más pobres.",
  },
};

// ── Mi compromiso ──
export const COMPROMISOS = [
  { id: "salve", emoji: "📿", texto: "Rezar cada noche una Salve, pidiéndole a María que me muestre a Jesús." },
  { id: "difuntos", emoji: "🕯️", texto: "Rezar por un ser querido que murió, con la esperanza de volver a verlo." },
  { id: "cuerpo", emoji: "💪", texto: "Cuidar mi cuerpo como templo: descanso, comida, nada que me dañe." },
  { id: "pobre", emoji: "🤝", texto: "Hacer esta semana un gesto concreto por alguien que lo necesita: un tesoro para el cielo." },
];

// ── ¿Fiel o herejía? ──
export const TARJETAS: Tarjeta[] = [
  { frase: "María fue llevada al cielo en cuerpo y alma.", fiel: true, porque: "Es dogma de fe, proclamado por Pío XII en 1950 (CIC 966)." },
  { frase: "María subió al cielo por su propio poder, como Jesús.", fiel: false, porque: "Jesús asciende por su poder; María es asunta, llevada por Dios." },
  { frase: "La Asunción es un invento de 1950.", fiel: false, porque: "Se celebra desde el siglo V; en 1950 se proclamó como dogma lo que la Iglesia ya creía." },
  { frase: "Es dogma que María murió antes de su Asunción.", fiel: false, porque: "El dogma no lo define: dice «cumplido el curso de su vida terrena»." },
  { frase: "María es imagen de lo que Dios quiere para nosotros.", fiel: true, porque: "Su Asunción es «anticipación de la resurrección de los demás cristianos» (CIC 966)." },
  { frase: "Enoc y Elías fueron llevados por Dios.", fiel: true, porque: "Así lo cuenta la Biblia (Gn 5,24; 2 Re 2,11)." },
  { frase: "Los muertos duermen sin enterarse de nada hasta el fin del mundo.", fiel: false, porque: "«Hoy estarás conmigo en el paraíso» (Lc 23,43). Los santos ya están con Dios (CIC 1023)." },
  { frase: "Como está en el cielo con su cuerpo, María es una diosa.", fiel: false, porque: "Es criatura. Lo que tiene es regalo de Dios, el mismo que nos promete a nosotros." },
  { frase: "María intercede por nosotros desde el cielo.", fiel: true, porque: "«Con su múltiple intercesión continúa obteniéndonos los dones de la salvación eterna» (LG 62)." },
  { frase: "Solo se puede creer lo que la Biblia dice con todas sus letras.", fiel: false, porque: "La Palabra de Dios nos llega por la Escritura y la Tradición (Dei Verbum 9; 2 Tes 2,15)." },
  { frase: "María es Reina porque es la madre del Rey.", fiel: true, porque: "Como la reina madre de Israel (1 Re 2,19). Lumen Gentium 59 la llama «Reina del universo»." },
  { frase: "Lo que Dios hizo en María no tiene nada que ver conmigo.", fiel: false, porque: "¡Al contrario! Es el adelanto de la resurrección que nos espera a todos (CIC 974)." },
];

export const RAZONAMIENTO = [
  "María, la Inmaculada, estuvo siempre unida a su Hijo, vencedor del pecado y de la muerte.",
  "Por eso Dios no permitió que su cuerpo quedara en poder de la corrupción del sepulcro.",
  "Cumplido el curso de su vida terrena, fue llevada en cuerpo y alma a la gloria del cielo.",
  "Allí intercede por nosotros, y nos muestra la meta que Dios nos tiene preparada.",
];

export const ORACION: Oracion = {
  titulo: "La Salve",
  nota: "Una oración de hace casi mil años que llama a María «Reina» y le pide que nos mire desde el cielo: «vuelve a nosotros esos tus ojos misericordiosos».",
  texto: [
    "Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A ti llamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando, en este valle de lágrimas.",
    "Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce Virgen María!",
    "Ruega por nosotros, santa Madre de Dios, para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo. Amén.",
  ],
};

export const ME_LLEVO = [
  "María fue llevada por Dios, en cuerpo y alma, a la gloria del cielo: es dogma de fe desde 1950, y la Iglesia lo celebra desde el siglo V.",
  "Los que mueren en Dios ya están con Él; al final resucitarán los cuerpos. En María, eso ya se cumplió.",
  "Desde el cielo, María nos escucha e intercede: lo que hacemos con amor aquí llega al cielo.",
];

export const CONVERSEN_FINAL = [
  "Si un amigo les dice «la Asunción no está en la Biblia», ¿qué pistas le mostrarían?",
  "¿Cómo cambia la manera de vivir el saber que nuestro cuerpo también está llamado a la gloria?",
  "¿Qué compromiso eligieron? ¿Cómo pueden ayudarse en comunidad a cumplirlo?",
];

export const FUENTES = [
  "Sagrada Escritura: Ap 11,19–12,6; Gn 3,15; Gn 5,24; Heb 11,5; 2 Re 2,11; Hch 1,9; 1 Co 15,20-26.42-44.54-57; 2 Sam 6; Lc 1,39-56; Sal 132,8; Lc 23,43; Mt 17,3; Lc 20,38; Ap 5,8; 1 Tes 4,16; 1 Re 2,19; Jn 3,13; 2 Tes 2,15",
  "Pío XII, Munificentissimus Deus (1 de noviembre de 1950)",
  "Concilio Vaticano II, Lumen Gentium 59, 62 y 68; Dei Verbum 9",
  "Catecismo de la Iglesia Católica, n. 80-82, 88-91, 954-959, 966-975, 997-1001 y 1021-1023",
  "Benedicto XII, Benedictus Deus (1336)",
  "San Juan Damasceno, Homilías sobre la Dormición; san Germán de Constantinopla y san Andrés de Creta, homilías sobre la Dormición",
  "San Juan Pablo II, catequesis marianas de 1997 sobre la Asunción",
];

export const PROFUNDIZAR: Recurso[] = [
  // ── Tengo 5 minutos
  {
    camino: "hoy",
    tipo: "Biblia",
    titulo: "Apocalipsis 11,19–12,6",
    autor: "La mujer vestida de sol",
    porque: "Lee despacio la gran señal en el cielo. Fíjate en el arca que aparece justo antes: ¿quién es esa mujer?",
  },
  {
    camino: "hoy",
    tipo: "Biblia",
    titulo: "Lucas 1,39-56",
    autor: "La Visitación",
    porque: "Léelo junto a 2 Samuel 6 y busca tú mismo los parecidos entre María y el Arca de la Alianza.",
  },
  {
    camino: "hoy",
    tipo: "Santos",
    titulo: "El cuarto y quinto misterio glorioso",
    porque: "Reza hoy esas dos decenas del Rosario: la Asunción y la Coronación de María. Pídele que te muestre a Jesús.",
  },
  // ── Una lectura esta semana
  {
    camino: "semana",
    tipo: "Iglesia",
    titulo: "Catecismo de la Iglesia Católica, n. 966-975",
    porque: "En pocos números: la Asunción, María como madre en el orden de la gracia y signo de esperanza.",
    href: `${VAT}/archive/catechism_sp/index_sp.html`,
  },
  {
    camino: "semana",
    tipo: "Iglesia",
    titulo: "Munificentissimus Deus",
    autor: "Pío XII (1950)",
    porque: "El documento de la definición. Lee sobre todo la parte final: verás cómo el papa repasa la fe de los Padres y de la liturgia.",
    href: `${VAT}/content/pius-xii/es/apost_constitutions/documents/hf_p-xii_apc_19501101_munificentissimus-deus.html`,
  },
  {
    camino: "semana",
    tipo: "Libro",
    titulo: "Dios te salve, Reina y Madre",
    autor: "Scott Hahn",
    porque: "Explica con la Biblia el Arca de la Alianza, la mujer del Apocalipsis y la Reina Madre de Israel.",
  },
  {
    camino: "semana",
    tipo: "Iglesia",
    titulo: "Spe salvi",
    autor: "Benedicto XVI (2007)",
    porque: "Una encíclica sobre la esperanza cristiana y la vida eterna; termina mirando a María, «Estrella de la esperanza».",
    href: `${VAT}/content/benedict-xvi/es/encyclicals/documents/hf_ben-xvi_enc_20071130_spe-salvi.html`,
  },
  // ── Estudiarlo a fondo
  {
    camino: "fondo",
    tipo: "Padres",
    titulo: "Homilías sobre la Dormición",
    autor: "San Juan Damasceno (siglo VIII)",
    porque: "Tres homilías predicadas en Jerusalén: la fuente patrística más citada por Pío XII.",
  },
  {
    camino: "fondo",
    tipo: "Padres",
    titulo: "Homilías sobre la Dormición",
    autor: "San Germán de Constantinopla y san Andrés de Creta",
    porque: "Los grandes predicadores de Oriente sobre el paso de María a la gloria.",
  },
  {
    camino: "fondo",
    tipo: "Iglesia",
    titulo: "Lumen Gentium, capítulo VIII",
    autor: "Concilio Vaticano II",
    porque: "María en el misterio de Cristo y de la Iglesia; los n. 59, 62 y 68 hablan de la Asunción y de su intercesión.",
    href: `${VAT}/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_sp.html`,
  },
  {
    camino: "fondo",
    tipo: "Iglesia",
    titulo: "Catequesis sobre la Asunción (junio-julio de 1997)",
    autor: "San Juan Pablo II",
    porque: "Varias audiencias de los miércoles sobre la Dormición, la Asunción y la realeza de María.",
  },
  {
    camino: "fondo",
    tipo: "Para visitar",
    titulo: "La Tumba de la Virgen, en Jerusalén",
    porque: "Junto a Getsemaní: una iglesia antigua que guarda un sepulcro vacío. Busca fotos y su historia.",
  },
];
