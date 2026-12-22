// Contenido de la formación «María, Madre de Dios» (1 de enero).
// Fuente: Catecismo de la Iglesia Católica (CIC), concilios de Nicea, Éfeso y Calcedonia,
// Lumen Gentium (cap. VIII). Las frases entre comillas son textuales del Catecismo o de la
// Escritura; lo demás es explicación catequética fiel a esos textos.

export const SLUG = "maria-madre-de-dios";
export const TITULO = "María, Madre de Dios";

export interface Cita {
  texto: string;
  fuente: string;
}

export interface Opcion {
  texto: string;
  ok: boolean;
  /** Lo que se le responde al elegirla */
  eco: string;
}

/** Lo que se puede tocar en el ícono */
export interface PuntoIcono {
  id: string;
  x: number;
  y: number;
  titulo: string;
  texto: string;
}

export const ICONO: PuntoIcono[] = [
  {
    id: "mr-thy",
    x: 48,
    y: 90,
    titulo: "ΜΡ ΘΥ",
    texto:
      "Son las abreviaturas griegas de Μήτηρ Θεοῦ: «Madre de Dios». Los cristianos las escriben en los íconos de María desde hace siglos.",
  },
  {
    id: "aureola",
    x: 205,
    y: 148,
    titulo: "La aureola con la cruz",
    texto:
      "Solo Jesús lleva una cruz dentro de su aureola. Las letras Ο ΩΝ significan «El que es»: el nombre con que Dios se reveló a Moisés (Ex 3,14). ¡Ese niño es Dios!",
  },
  {
    id: "rostro",
    x: 238,
    y: 268,
    titulo: "El rollo y el rostro del Niño",
    texto:
      "El Niño se pinta con rostro de adulto y un rollo en la mano: es pequeño, pero es la Palabra eterna de Dios. «Y la Palabra se hizo carne y habitó entre nosotros» (Jn 1,14).",
  },
  {
    id: "mano",
    x: 120,
    y: 296,
    titulo: "La mano de María",
    texto:
      "María no se señala a sí misma: señala a Jesús. Este ícono se llama Hodegetria, «la que muestra el camino». Toda la grandeza de María viene de su Hijo.",
  },
  {
    id: "estrellas",
    x: 140,
    y: 78,
    titulo: "Las estrellas del manto",
    texto:
      "Según la tradición de los íconos, las estrellas en la frente y los hombros de María recuerdan que es siempre virgen: antes, durante y después del nacimiento de Jesús (CIC 499).",
  },
  {
    id: "ic-xc",
    x: 262,
    y: 182,
    titulo: "IC XC",
    texto: "Las abreviaturas griegas de «Jesucristo». Al Niño se le nombra con su nombre y con su misión: es el Cristo, el Ungido.",
  },
];

export const PERSONA_NATURALEZA = {
  persona: {
    pregunta: "¿QUIÉN es?",
    respuesta: "Uno solo: el Hijo de Dios",
    texto: "En Jesús hay una sola Persona, divina: el Hijo eterno del Padre. No son dos «alguien», es Uno.",
  },
  naturaleza: {
    pregunta: "¿QUÉ es?",
    respuesta: "Verdadero Dios y verdadero hombre",
    texto: "En Jesús hay dos naturalezas completas: la divina y la humana (con cuerpo, alma, inteligencia, voluntad y sentimientos).",
  },
};

// ── Pregunta 1 ──
export const P1 = {
  pregunta: "¿Cómo puede María ser Madre de Dios si Dios es eterno?",
  conversen: "Antes de ver la respuesta: ¿alguna vez alguien les hizo esta pregunta? ¿Qué le respondieron?",
  opciones: [
    {
      texto: "Porque María existió antes que Dios",
      ok: false,
      eco: "No. Dios existe desde siempre; María es una criatura, como nosotros. Ella no le dio a Dios su divinidad.",
    },
    {
      texto: "En realidad, solo es madre del hombre Jesús",
      ok: false,
      eco: "Eso decía Nestorio, y la Iglesia lo rechazó en el Concilio de Éfeso (año 431). Sigue y verás por qué.",
    },
    {
      texto: "Porque el Hijo eterno de Dios se hizo hombre y nació de ella",
      ok: true,
      eco: "¡Exacto! María no «creó» a Dios: el Hijo, que existe desde siempre, quiso nacer de ella.",
    },
  ] satisfies Opcion[],
  linea: [
    { hasta: 34, titulo: "Desde siempre", texto: "El Hijo existe desde siempre junto al Padre: «engendrado, no creado, de la misma naturaleza del Padre» (Credo)." },
    { hasta: 67, titulo: "En Nazaret", texto: "«La Palabra se hizo carne» (Jn 1,14): el Hijo eterno se hace hombre en el seno de María." },
    { hasta: 101, titulo: "En Belén", texto: "María da a luz a su hijo… que es el mismo Hijo eterno de Dios. No empieza a existir Dios: empieza a vivir como hombre." },
  ],
  citas: [
    {
      texto: "María es verdaderamente «Madre de Dios» porque es la madre del Hijo eterno de Dios hecho hombre, que es Dios mismo.",
      fuente: "Catecismo, n. 509",
    },
    {
      texto:
        "Madre de Dios, no porque el Verbo de Dios haya tomado de ella su naturaleza divina, sino porque es de ella de quien tiene el cuerpo sagrado dotado de un alma racional, unido a la persona del Verbo.",
      fuente: "Concilio de Éfeso (431), citado en el Catecismo, n. 466",
    },
    {
      texto: "¿Quién soy yo para que me visite la madre de mi Señor?",
      fuente: "Isabel a María, Lc 1,43",
    },
  ] satisfies Cita[],
  ejemplo:
    "En Navidad no celebramos el día en que Dios empezó a existir, sino el nacimiento humano de quien existe desde siempre. El Niño que María alimentaba y arrullaba era el mismo Hijo eterno de Dios (CIC 525).",
  errores: [
    { nombre: "Arrianismo", texto: "Decía que el Hijo tuvo un comienzo, que fue creado. El Concilio de Nicea (325) respondió: «engendrado, no creado»." },
    { nombre: "Nestorianismo", texto: "Decía que «Dios es eterno, así que María solo es madre del hombre Jesús». Éfeso (431) lo rechazó." },
  ],
};

// ── Pregunta 2 ──
export const P2 = {
  pregunta: "¿Jesús es solo hombre o también Dios?",
  conversen: "Si tuvieran que explicárselo a un niño de catequesis, ¿qué ejemplo usarían? Guárdenlo: al final vemos si es fiel.",
  opciones: [
    { texto: "Un hombre muy santo, nada más", ok: false, eco: "Jesús es santo, pero es mucho más: es el Hijo de Dios «por naturaleza y no por adopción» (CIC 465)." },
    { texto: "Dios que solo parecía hombre", ok: false, eco: "No: Jesús de verdad nació, tuvo hambre, lloró, sufrió y murió. Su humanidad no es un disfraz." },
    { texto: "Mitad Dios y mitad hombre", ok: false, eco: "Casi… pero no se reparte en mitades. Es 100% Dios y 100% hombre." },
    { texto: "Verdadero Dios y verdadero hombre", ok: true, eco: "¡Así es! «Verdadero Dios y verdadero hombre» (CIC 464)." },
  ] satisfies Opcion[],
  calcedonia: [
    { id: "confusion", nombre: "Sin confusión", texto: "No se mezclan: Dios sigue siendo Dios y el hombre sigue siendo hombre." },
    { id: "cambio", nombre: "Sin cambio", texto: "Ninguna se transforma en la otra: la divinidad no se vuelve humanidad, ni al revés." },
    { id: "division", nombre: "Sin división", texto: "No son dos Jesús: es una sola Persona, el Hijo de Dios." },
    { id: "separacion", nombre: "Sin separación", texto: "Nunca se separan: desde la Encarnación son, para siempre, del mismo Hijo." },
  ],
  citas: [
    {
      texto: "Es verdaderamente el Hijo de Dios que se ha hecho hombre, nuestro hermano, y eso sin dejar de ser Dios, nuestro Señor.",
      fuente: "Catecismo, n. 469",
    },
    {
      texto: "Trabajó con manos de hombre, pensó con inteligencia de hombre, obró con voluntad de hombre, amó con corazón de hombre.",
      fuente: "Concilio Vaticano II, Gaudium et spes 22, en el Catecismo, n. 470",
    },
  ] satisfies Cita[],
  ejemplo:
    "Jesús aprendió el oficio de carpintero como tú aprendes algo nuevo: mirando, practicando, equivocándose de medida. El mismo Jesús que lijaba madera en Nazaret es al que adoramos como Dios.",
  errores: [
    { nombre: "Arrianismo", texto: "El Hijo sería una criatura superior. Niega que sea Dios." },
    { nombre: "Adopcionismo", texto: "Jesús habría sido un hombre bueno «adoptado» por Dios. Pero es Hijo por naturaleza (CIC 465)." },
    { nombre: "Docetismo", texto: "Su cuerpo habría sido solo apariencia. Pero nació, sufrió y murió de verdad." },
    { nombre: "Monofisismo", texto: "Su humanidad se habría disuelto en la divinidad. Pero conserva sus dos naturalezas (CIC 467)." },
  ],
};

// ── Pregunta 3 ──
export const P3 = {
  pregunta: "¿María es madre solo de la parte humana de Jesús?",
  conversen: "¿Una mamá es mamá de un cuerpo… o de una persona? Conversen un minuto antes de seguir.",
  chat: [
    {
      pregunta: "Empecemos contigo. ¿Quién creó tu alma?",
      opciones: [
        { texto: "Mi mamá", ok: false, eco: "Tu mamá te dio la vida, pero el Catecismo enseña que «cada alma espiritual es directamente creada por Dios» (CIC 366)." },
        { texto: "Dios", ok: true, eco: "¡Así es! «Cada alma espiritual es directamente creada por Dios» (CIC 366)." },
      ],
    },
    {
      pregunta: "Entonces… ¿tu mamá es madre solo de tu cuerpo?",
      opciones: [
        { texto: "Sí, solo del cuerpo", ok: false, eco: "¿Le dirías eso el Día de la Madre? 😅 Nadie piensa así: ella es tu mamá, de ti entero." },
        { texto: "No, ¡es mi mamá, de todo yo!", ok: true, eco: "¡Claro! Una madre no es madre de «algo», es madre de «alguien»: de una persona." },
      ],
    },
    {
      pregunta: "Y María… ¿de quién es madre?",
      opciones: [
        { texto: "De una parte de Jesús", ok: false, eco: "Recuerda: una madre es madre de alguien. Y ese alguien es Jesús, el Hijo de Dios." },
        { texto: "De Jesús, que es el Hijo de Dios", ok: true, eco: "¡Eso es! María es madre de la Persona de Jesús. Y esa Persona es el Hijo eterno de Dios." },
      ],
    },
  ],
  limite:
    "Ojo con el ejemplo: la divinidad de Jesús no es «su alma». Jesús tiene también un alma humana verdadera (CIC 471). El ejemplo solo muestra que una madre es madre de la persona entera.",
  citas: [
    {
      texto: "Aquel que ella concibió como hombre por obra del Espíritu Santo y que se ha hecho verdaderamente su Hijo según la carne, no es otro que el Hijo eterno del Padre.",
      fuente: "Catecismo, n. 495",
    },
    {
      texto: "Todo en la humanidad de Jesucristo debe ser atribuido a su persona divina como a su propio sujeto.",
      fuente: "Catecismo, n. 468",
    },
  ] satisfies Cita[],
  error: {
    nombre: "Nestorianismo",
    texto:
      "Nestorio veía en Cristo una persona humana junto a la persona divina, y por eso no quería llamar a María «Madre de Dios». En Éfeso (431) la Iglesia proclamó: hay un solo Hijo, y María es verdaderamente Theotokos (CIC 466).",
  },
};

// ── ¿Fiel o herejía? ──
export interface Tarjeta {
  frase: string;
  fiel: boolean;
  porque: string;
}

export const TARJETAS: Tarjeta[] = [
  { frase: "El niño que María tuvo en brazos es el Hijo eterno de Dios.", fiel: true, porque: "«No es otro que el Hijo eterno del Padre» (CIC 495)." },
  { frase: "Jesús es mitad Dios y mitad hombre.", fiel: false, porque: "No se reparte en mitades: es verdadero Dios y verdadero hombre (CIC 464)." },
  { frase: "Dios se disfrazó de hombre por un tiempo.", fiel: false, porque: "Eso es docetismo. Su humanidad es real: nació, sufrió y murió." },
  { frase: "En Jesús hay dos naturalezas y una sola Persona.", fiel: true, porque: "Es lo que enseñó el Concilio de Calcedonia (CIC 467)." },
  { frase: "Jesús fue tan bueno que Dios lo adoptó como Hijo.", fiel: false, porque: "Eso es adopcionismo. Es Hijo «por naturaleza y no por adopción» (CIC 465)." },
  { frase: "María es madre del hombre Jesús, pero no de Dios.", fiel: false, porque: "Eso es nestorianismo, rechazado en Éfeso (CIC 466)." },
  { frase: "Jesús es como un superhéroe: a veces activa su «modo Dios».", fiel: false, porque: "Jesús no alterna: siempre es Dios y siempre es hombre, sin separación." },
  { frase: "María no le dio a Jesús su divinidad, y aun así es su madre.", fiel: true, porque: "Es Madre de Dios «no porque el Verbo haya tomado de ella su naturaleza divina» (CIC 466)." },
  { frase: "El Hijo de Dios fue la primera criatura que Dios hizo.", fiel: false, porque: "Eso es arrianismo. El Credo dice: «engendrado, no creado»." },
  { frase: "Jesús amó con corazón de hombre.", fiel: true, porque: "«Amó con corazón de hombre» (CIC 470)." },
  { frase: "María también es madre del Padre y del Espíritu Santo.", fiel: false, porque: "No: es madre del Hijo, la segunda Persona de la Trinidad, hecho hombre." },
  { frase: "Como es Madre de Dios, María es una diosa.", fiel: false, porque: "María es criatura. A ella la veneramos; solo a Dios lo adoramos (LG 66)." },
];

export const RAZONAMIENTO = [
  "María es verdaderamente madre de Jesús.",
  "Jesús es verdaderamente Dios.",
  "Por tanto, María es verdaderamente Madre de Dios.",
];

export const VENERAR = {
  adorar: {
    titulo: "A Dios lo adoramos",
    texto: "Adorar es reconocer a alguien como Dios y darle todo. Solo se adora a Dios: Padre, Hijo y Espíritu Santo.",
  },
  venerar: {
    titulo: "A María la veneramos",
    texto:
      "Venerar es honrar, amar y pedir su ayuda. María es una criatura, redimida por su Hijo; el amor que le tenemos es del todo especial, pero es esencialmente distinto de la adoración (Lumen Gentium 53 y 66).",
  },
};

export const ORACION = {
  titulo: "Bajo tu amparo",
  nota: "Es la oración a María más antigua que se conoce (se encontró en un papiro de hace unos 1.700 años) y ya la llamaba «Madre de Dios».",
  texto:
    "Bajo tu amparo nos acogemos, santa Madre de Dios; no deseches las súplicas que te dirigimos en nuestras necesidades, antes bien, líbranos siempre de todo peligro, ¡oh Virgen gloriosa y bendita! Amén.",
};

export const ME_LLEVO = [
  "Jesús es una sola Persona: el Hijo de Dios, verdadero Dios y verdadero hombre.",
  "Una madre es madre de alguien, no de algo: María es madre de Jesús, que es Dios.",
  "María no es una diosa: es criatura y nos lleva a Jesús.",
];

export const CONVERSEN_FINAL = [
  "¿Qué le responderías a un amigo que dice que «María es solo una mujer buena»?",
  "El Hijo de Dios quiso tener una mamá. ¿Qué nos dice eso del valor de la familia y de la vida humana?",
  "Los primeros cristianos acudían a María como «Madre de Dios». ¿Cómo puedes acudir a ella esta semana?",
];

export const FUENTES = [
  "Catecismo de la Iglesia Católica, n. 242, 366, 464-471, 495, 499, 509, 525",
  "Concilio de Nicea (325) y Credo niceno-constantinopolitano",
  "Concilio de Éfeso (431): María, Theotokos",
  "Concilio de Calcedonia (451): dos naturalezas, una Persona",
  "Concilio Vaticano II, Lumen Gentium, cap. VIII (n. 53, 61, 66) y Gaudium et spes 22",
  "Sagrada Escritura: Lc 1,43; Jn 1,14; Gál 4,4; Ex 3,14",
];
