// Contenido de la formación «María, siempre Virgen» (virginidad perpetua).
// Fuentes: Catecismo (CIC 496-507, 510, 2337-2348), Lumen Gentium 57 y 63, concilios de
// Constantinopla II (553) y Letrán (649), san Agustín, san Jerónimo, san Ambrosio, Eusebio
// (Hegesipo), Patris corde y Redemptoris Custos. Lo que va entre comillas son fragmentos
// literales; lo que va en `antes` y las explicaciones son paráfrasis catequéticas.

import { VAT, type Cita, type ErrorDoctrinal, type Opcion, type Oracion, type PasoChat, type Recurso, type Tarjeta } from "@/components/formaciones/shared/tipos";

export const SLUG = "virginidad-perpetua";
export const TITULO = "María, siempre Virgen";

// ── Las tres estrellas del manto ──
export interface Estrella {
  id: "antes" | "durante" | "despues";
  x: number;
  y: number;
  titulo: string;
  texto: string;
  cita: string;
}

export const ESTRELLAS: Estrella[] = [
  {
    id: "antes",
    x: 150,
    y: 112,
    titulo: "Virgen antes del parto",
    texto:
      "Jesús fue concebido sin intervención de varón, por obra del Espíritu Santo. No tuvo padre humano: su Padre es Dios. María pregunta al ángel «¿cómo será eso?», y el ángel le responde que el Espíritu Santo vendrá sobre ella.",
    cita: "Lc 1,34-35 · Is 7,14",
  },
  {
    id: "durante",
    x: 72,
    y: 268,
    titulo: "Virgen durante el parto",
    texto:
      "Jesús nació de verdad, como un bebé, de su madre. Y la Iglesia enseña que ese nacimiento no le quitó nada a María: al contrario, consagró su virginidad. Es un misterio que la fe recibe con respeto, sin curiosidad morbosa.",
    cita: "Catecismo, n. 499",
  },
  {
    id: "despues",
    x: 228,
    y: 268,
    titulo: "Virgen después del parto",
    texto:
      "María no tuvo otros hijos y vivió toda su vida entregada a Dios, junto a José, que la respetó siempre. Su corazón y su cuerpo fueron, para siempre, de Dios.",
    cita: "Catecismo, n. 499-501",
  },
];

export const ESTRELLAS_CITA: Cita = {
  antes: "Con san Agustín, el Catecismo resume que María fue",
  texto: "Virgen al concebir a su Hijo, Virgen durante el embarazo, Virgen en el parto, Virgen después del parto, Virgen siempre",
  fuente: "Catecismo, n. 510",
};

// ── Pregunta 1: ¿cómo se puede ser virgen siempre? ──
export const P1 = {
  pregunta: "¿Cómo puede alguien ser virgen siempre: antes, durante y después del parto?",
  conversen: "¿Qué es lo primero que les viene a la mente cuando escuchan «virgen»? ¿Es algo que se pierde o algo que se entrega?",
  opciones: [
    { texto: "Es solo un símbolo: no pasó de verdad", ok: false, eco: "No. La Iglesia confiesa una virginidad real, no solo simbólica (CIC 499). Es un hecho y también un mensaje." },
    {
      texto: "Porque a María no le interesaba el amor",
      ok: false,
      eco: "¡Al contrario! María amó como nadie: a Dios, a José y a su Hijo. Su virginidad no es falta de amor, sino un amor entregado por completo.",
    },
    {
      texto: "Por obra de Dios y por la entrega total de María: toda para Dios",
      ok: true,
      eco: "¡Exacto! Para Dios nada es imposible (Lc 1,37). Y María respondió con todo su ser: «Aquí está la esclava del Señor».",
    },
  ] satisfies Opcion[],
  figuras: [
    {
      id: "zarza",
      emoji: "🔥",
      titulo: "La zarza que ardía sin consumirse",
      cita: "Ex 3,2",
      texto: "Moisés ve un arbusto en llamas que no se quema. Los Padres de la Iglesia vieron ahí a María: Dios habitó en ella y ella quedó intacta.",
    },
    {
      id: "puerta",
      emoji: "🚪",
      titulo: "La puerta que quedó cerrada",
      cita: "Ez 44,1-2",
      texto: "El profeta ve una puerta del templo que debe permanecer cerrada, porque por ella entró el Señor. San Ambrosio y san Jerónimo la leyeron como figura de María.",
    },
    {
      id: "vellon",
      emoji: "🐑",
      titulo: "El vellón de Gedeón",
      cita: "Jue 6,37-40",
      texto: "Un vellón de lana recibe el rocío del cielo de forma milagrosa. La tradición vio ahí a María, que recibió a Jesús como rocío que baja del cielo.",
    },
  ],
  luz: {
    titulo: "Una imagen antigua: la luz y el cristal",
    texto:
      "La tradición cristiana usa una imagen para el nacimiento de Jesús: como la luz del sol atraviesa un cristal sin romperlo, así Jesús nació de María sin dañar su virginidad.",
    limite: "Ojo: es solo una imagen. Jesús no es «luz» en vez de cuerpo: nació de verdad, con un cuerpo real. La imagen solo ayuda a intuir que su nacimiento no dañó a su madre.",
  },
  citas: [
    { antes: "Al profundizar en la fe, la Iglesia llegó a confesar", texto: "la virginidad real y perpetua de María", fuente: "Catecismo, n. 499" },
    { antes: "El nacimiento de Cristo, lejos de disminuirla,", texto: "consagró la integridad virginal", fuente: "Catecismo, n. 499, citando Lumen Gentium 57" },
    { antes: "Por eso la liturgia la llama", texto: "Aeiparthenos", fuente: "Catecismo, n. 499: la «siempre virgen»" },
  ] satisfies Cita[],
  errores: [
    { nombre: "«Es solo una manera de hablar»", texto: "Falso: la Iglesia confiesa una virginidad real, de cuerpo y de corazón (CIC 499)." },
    { nombre: "«La virginidad es despreciar el cuerpo»", texto: "Falso: Dios se hizo carne en el cuerpo de María. La virginidad es entregar el cuerpo a Dios, no despreciarlo." },
  ] satisfies ErrorDoctrinal[],
};

// ── Pregunta 2: los «hermanos» de Jesús ──
export const P2 = {
  pregunta: "Si María no tuvo más hijos, ¿quiénes son los «hermanos de Jesús» de los que habla el Evangelio?",
  conversen: "¿Alguien les ha dicho «la Biblia dice que Jesús tenía hermanos»? ¿Qué respondieron?",
  opciones: [
    { texto: "Otros hijos de María y José", ok: false, eco: "Eso dijo Helvidio en el siglo IV, pero la Biblia no lo dice. Sigue las pistas y verás." },
    { texto: "Parientes cercanos de Jesús", ok: true, eco: "¡Bien! Ahora comprobémoslo con la Biblia en la mano." },
    { texto: "Los apóstoles", ok: false, eco: "No: el Evangelio distingue a los «hermanos» de los apóstoles (Jn 7,5). Sigue las pistas." },
  ] satisfies Opcion[],
  intro: "Hagamos de detectives 🔍. Abre las cuatro pistas de la Biblia:",
  pistas: [
    {
      id: "hijo",
      titulo: "Pista 1: «el hijo de María»",
      cita: "Mc 6,3",
      texto:
        "La gente de Nazaret dice: «¿No es este el carpintero, el hijo de María, y hermano de Santiago, José, Judas y Simón?». Fíjate: Jesús es «el hijo de María», nunca «uno de los hijos de María». Y de esos «hermanos» nunca se dice que sean hijos de María.",
    },
    {
      id: "otra",
      titulo: "Pista 2: la otra María",
      cita: "Mt 27,56 · Mt 28,1",
      texto:
        "Junto a la cruz está «María, la madre de Santiago y de José». ¡Son dos de los «hermanos» de Mc 6,3! Pero su madre es otra María, a quien Mateo llama «la otra María». No es la madre de Jesús.",
    },
    {
      id: "abrahan",
      titulo: "Pista 3: Abrahán y Lot",
      cita: "Gn 13,8 · Gn 14,12",
      texto:
        "Abrahán le dice a Lot: «somos hermanos». Pero Lot era su sobrino. En hebreo y arameo no había una palabra propia para «primo» o «sobrino»: a los parientes cercanos se les llamaba «hermanos». ¡Como hoy en muchos de nuestros pueblos!",
    },
    {
      id: "cruz",
      titulo: "Pista 4: la entrega en la cruz",
      cita: "Jn 19,26-27",
      texto:
        "Antes de morir, Jesús encarga a su madre al discípulo amado: «Ahí tienes a tu madre». Si María hubiera tenido otros hijos, lo normal en esa cultura era que ellos la cuidaran. Jesús es su único Hijo.",
    },
  ],
  conclusion: {
    titulo: "Los «hermanos» de Jesús eran sus parientes cercanos.",
    texto:
      "En la tradición hay dos explicaciones: en Oriente se dijo que eran hijos de José de un matrimonio anterior; en Occidente, con san Jerónimo, que eran primos. Las dos mantienen la fe: María no tuvo otros hijos. El Catecismo simplemente los llama parientes próximos.",
  },
  dato:
    "Un dato antiguo: hacia el año 180, el historiador Hegesipo (citado por Eusebio) cuenta que Simeón, obispo de Jerusalén, era hijo de Clopás y primo del Señor.",
  citas: [
    { antes: "La Iglesia siempre ha comprendido estos pasajes como", texto: "no referidos a otros hijos de la Virgen María", fuente: "Catecismo, n. 500" },
    { antes: "Santiago y José son hijos de una discípula llamada", texto: "la otra María", fuente: "Catecismo, n. 500 (Mt 28,1)" },
    { antes: "Se trata de", texto: "parientes próximos de Jesús", fuente: "Catecismo, n. 500" },
    { texto: "Jesús es el Hijo único de María", fuente: "Catecismo, n. 501" },
  ] satisfies Cita[],
  error: {
    nombre: "Helvidio (siglo IV)",
    texto: "Enseñaba que María tuvo otros hijos con José. San Jerónimo le respondió con un escrito famoso (Contra Helvidio, año 383), mostrando que en la Biblia «hermano» se usa para parientes.",
  } satisfies ErrorDoctrinal,
};

// ── ¿Quién es quién? Las Marías del Evangelio ──
export const MARIAS = [
  { id: "madre", nombre: "María de Nazaret", emoji: "💙", quien: "La madre de Jesús", cita: "Lc 1,26-38" },
  { id: "magdalena", nombre: "María Magdalena", emoji: "🌸", quien: "La primera testigo de la Resurrección", cita: "Jn 20,11-18" },
  { id: "cleofas", nombre: "María de Clopás, «la otra María»", emoji: "🌿", quien: "La madre de Santiago y José, los «hermanos» de Jesús", cita: "Mt 27,56 · Jn 19,25" },
  { id: "betania", nombre: "María de Betania", emoji: "🏡", quien: "La hermana de Marta y Lázaro, a los pies de Jesús", cita: "Lc 10,38-42" },
  { id: "marcos", nombre: "María, madre de Juan Marcos", emoji: "🕯️", quien: "En su casa se reunía a rezar la primera comunidad", cita: "Hch 12,12" },
];

export const CALVARIO =
  "Junto a la cruz estaban su madre, la hermana de su madre, María la de Clopás y María Magdalena (Jn 19,25). ¡Tres Marías a la vez! Por eso es tan fácil confundirlas… y por eso hay que leer con calma.";

// ── Pregunta 3: «hasta que» y «primogénito» ──
export const P3 = {
  pregunta: "Pero Mateo dice que José «no la conoció hasta que dio a luz» (Mt 1,25) y Lucas llama a Jesús «primogénito» (Lc 2,7). ¿Entonces?",
  conversen: "Cuando decimos «hasta que», ¿siempre significa que después cambia algo? Piensen un ejemplo.",
  chat: [
    {
      pregunta: "La Biblia dice: «Mical, hija de Saúl, no tuvo hijos hasta el día de su muerte» (2 Sam 6,23). ¿Tuvo hijos después de morir?",
      opciones: [
        { texto: "¡Obvio que no! 😅", ok: true, eco: "Claro. En la Biblia, «hasta que» dice lo que pasó hasta un momento, sin decir que después cambió." },
        { texto: "Sí, después", ok: false, eco: "😅 Imposible: murió. «Hasta que» no dice que después cambie algo; solo cuenta lo que pasó hasta ese momento." },
      ],
    },
    {
      pregunta: "Jesús dice: «Yo estoy con ustedes todos los días hasta el fin del mundo» (Mt 28,20). ¿Después del fin nos deja?",
      opciones: [
        { texto: "No, estará siempre", ok: true, eco: "¡Exacto! Mateo usa el «hasta que» para subrayar algo (que Jesús no tuvo padre humano), no para contar lo que pasó después." },
        { texto: "Sí, ahí se acaba", ok: false, eco: "No: Jesús estará con nosotros para siempre. El «hasta» no anuncia un cambio. Lo mismo pasa en Mt 1,25." },
      ],
    },
    {
      pregunta: "Último: en la ley de Moisés, ¿hacía falta tener un segundo hijo para que el primero fuera «primogénito»?",
      opciones: [
        { texto: "Sí, si no, no es «primero»", ok: false, eco: "No. «Primogénito» era el que abría el seno de su madre (Ex 13,2). Por eso se presentaba en el templo a los 40 días, sin esperar a ver si venían más (Lc 2,22-23)." },
        { texto: "No, era el primer hijo, viniera o no otro", ok: true, eco: "¡Así es! «Primogénito» era el que abría el seno de su madre (Ex 13,2), y se presentaba en el templo a los 40 días (Lc 2,22-23), sin esperar a otros hijos." },
      ],
    },
  ] satisfies PasoChat[],
  conclusion: {
    titulo: "«Hasta que» y «primogénito» no hablan de otros hijos.",
    texto: "Mateo quiere dejar claro que Jesús no es hijo de José, sino del Espíritu Santo. Y Lucas lo llama primogénito porque así se llamaba al primer hijo, con todos sus derechos ante Dios.",
  },
  primoUni: {
    titulo: "¿Y por qué «primogénito» y no «unigénito»?",
    intro: "Son dos palabras distintas que dicen cosas distintas. Voltea las dos tarjetas:",
    primo: {
      palabra: "Primogénito",
      cita: "Lc 2,7",
      texto:
        "Es un título legal y religioso: el hijo que abre el seno de su madre, consagrado a Dios y con los derechos del primero (Ex 13,2). Lucas lo usa porque va a contar la presentación en el templo, que se hacía con el primogénito. No exige que haya más hijos.",
    },
    uni: {
      palabra: "Unigénito",
      cita: "Jn 1,14 · Jn 3,16",
      texto:
        "Significa «hijo único». San Juan lo usa sobre todo para decir quién es Jesús ante el Padre: el Hijo único de Dios. No es una palabra para hablar de la familia de Nazaret.",
    },
    giro:
      "Y un detalle precioso: san Pablo llama a Jesús «primogénito entre muchos hermanos» (Rm 8,29). ¡Esos hermanos somos nosotros! Jesús es el Hijo único de María, pero ella se vuelve madre de todos los que Él vino a salvar (CIC 501).",
  },
  dato:
    "Dato curioso: en Egipto se encontró la tumba de una mujer judía (año 5 a. C.) cuya inscripción dice que murió al dar a luz a su «primogénito». ¡Ese hijo era el único! Así se usaba la palabra.",
};

// ── San José ──
export const JOSE = {
  momentos: [
    {
      titulo: "Un hombre justo",
      cita: "Mt 1,18-19",
      texto: "Cuando José supo que María esperaba un hijo, no quiso exponerla a la vergüenza pública. Antes que defenderse a sí mismo, cuidó el nombre de María.",
      emoji: "🤔",
    },
    {
      titulo: "Escucha y acoge",
      cita: "Mt 1,20-24",
      texto: "Un ángel le explica en sueños que el niño viene del Espíritu Santo. José se despierta y hace lo que Dios le pide: recibe a María en su casa.",
      emoji: "💭",
    },
    {
      titulo: "Protege",
      cita: "Mt 2,13-15",
      texto: "Cuando Herodes busca al niño, José se levanta de noche y huye a Egipto con María y Jesús. Su amor se nota en lo que hace, no en lo que dice.",
      emoji: "🛡️",
    },
    {
      titulo: "Custodio para siempre",
      cita: "Lc 2,51",
      texto: "En Nazaret, José cuidó a María y a Jesús toda su vida, respetando que María era toda de Dios. Las letanías lo llaman «José castísimo».",
      emoji: "🏠",
    },
  ],
  amar: [
    { frase: "Respeto su «no», aunque me cueste.", si: true, porque: "Así ama José: el amor verdadero nunca presiona." },
    { frase: "«Si de verdad me quieres, me lo tienes que demostrar».", si: false, porque: "Eso es presión, no amor. Quien ama no pone condiciones para seguir amando." },
    { frase: "Cuido su nombre: no cuento sus cosas ni comparto sus fotos.", si: true, porque: "Como José, que antes que nada protegió el nombre de María." },
    { frase: "Amar es fijarme en qué gano yo.", si: false, porque: "Eso es usar. Amar es buscar el bien del otro." },
    { frase: "Sé esperar: lo valioso no se apura.", si: true, porque: "José supo esperar y confiar en el plan de Dios." },
    { frase: "La castidad es solo para curas y monjas.", si: false, porque: "Todos estamos llamados a la castidad, cada uno según su estado de vida (CIC 2348)." },
  ],
  castidad: {
    titulo: "La castidad no es un «no»: es un «sí» a amar de verdad",
    texto:
      "Ser casto no es reprimirse ni despreciar el cuerpo: es tener el corazón libre para amar sin usar a nadie. El papa Francisco dice, hablando de san José, que la castidad es ser libres del afán de poseer.",
  },
  citas: [{ texto: "Todo bautizado es llamado a la castidad", fuente: "Catecismo, n. 2348" }] satisfies Cita[],
  cuidado:
    "Si alguna vez alguien no respetó tu «no», no es tu culpa. Habla con una persona adulta de confianza: un familiar, tu asesor o un sacerdote.",
};

// ── Mi compromiso ──
export const COMPROMISOS = [
  { id: "rezar", emoji: "📿", texto: "Rezar cada día un Ave María pidiendo un corazón limpio." },
  { id: "mirada", emoji: "👀", texto: "Cuidar lo que veo y comparto en redes." },
  { id: "respeto", emoji: "🤝", texto: "Tratar a los demás con el respeto con que José trató a María." },
  { id: "defender", emoji: "💬", texto: "Explicar con cariño, cuando me pregunten, por qué María es siempre Virgen." },
];

// ── ¿Fiel o herejía? ──
export const TARJETAS: Tarjeta[] = [
  { frase: "María fue virgen antes, durante y después del parto.", fiel: true, porque: "Es la fe de la Iglesia: «Virgen siempre» (CIC 510)." },
  { frase: "La virginidad de María es solo un símbolo.", fiel: false, porque: "La Iglesia confiesa una virginidad real y perpetua (CIC 499)." },
  { frase: "Jesús tuvo hermanos de sangre, hijos de María.", fiel: false, porque: "Los «hermanos» eran parientes próximos (CIC 500). Jesús es el Hijo único de María (CIC 501)." },
  { frase: "En la Biblia, «hermano» puede significar primo o pariente.", fiel: true, porque: "Abrahán llama «hermano» a Lot, que era su sobrino (Gn 13,8)." },
  { frase: "Si dice «hasta que dio a luz», después tuvieron hijos.", fiel: false, porque: "«Hasta que» no anuncia un cambio: Mical no tuvo hijos «hasta su muerte» (2 Sam 6,23)." },
  { frase: "Jesús es «primogénito» aunque no haya tenido hermanos.", fiel: true, porque: "Primogénito era el que abría el seno de su madre (Ex 13,2)." },
  { frase: "José fue el padre biológico de Jesús.", fiel: false, porque: "Jesús fue concebido por obra del Espíritu Santo. José fue su padre legal y lo cuidó como padre." },
  { frase: "José respetó siempre a María como toda de Dios.", fiel: true, porque: "Fue el custodio fiel de María y de Jesús: «José castísimo»." },
  { frase: "María era virgen porque despreciaba el matrimonio.", fiel: false, porque: "María estaba casada con José. Su virginidad es entrega total a Dios, no desprecio." },
  { frase: "La castidad es para todos, cada uno según su vida.", fiel: true, porque: "«Todo bautizado es llamado a la castidad» (CIC 2348)." },
  { frase: "La «otra María» del Calvario es la madre de Jesús.", fiel: false, porque: "Es María de Clopás, madre de Santiago y José (Mt 27,56; 28,1)." },
  { frase: "La Iglesia llama a María «Aeiparthenos», siempre virgen.", fiel: true, porque: "Así la celebra la liturgia (CIC 499)." },
  { frase: "Si fuera hijo único, Lucas lo habría llamado «unigénito».", fiel: false, porque: "«Primogénito» es un título legal del primer hijo, haya o no otros (Ex 13,2). Lucas lo usa por la presentación en el templo." },
];

export const RAZONAMIENTO = [
  "Dios eligió a María para ser la madre de su Hijo.",
  "Jesús fue concebido por obra del Espíritu Santo, sin intervención de varón.",
  "Su nacimiento no disminuyó, sino que consagró la virginidad de María.",
  "María vivió toda su vida entregada a Dios: es la siempre Virgen.",
];

export const ORACION: Oracion = {
  titulo: "Acordaos",
  nota: "Una oración muy antigua que la tradición atribuye a san Bernardo. Llama a María «Virgen de las vírgenes».",
  texto: [
    "Acordaos, oh piadosísima Virgen María, que jamás se ha oído decir que ninguno de los que han acudido a vuestra protección, implorando vuestro auxilio, haya sido desamparado.",
    "Animado con esta confianza, a Vos también acudo, oh Madre, Virgen de las vírgenes, y aunque gimiendo bajo el peso de mis pecados, me atrevo a comparecer ante vuestra presencia soberana.",
    "No desechéis, oh Madre de Dios, mis humildes súplicas, antes bien, escuchadlas y acogedlas benignamente. Amén.",
  ],
};

export const ME_LLEVO = [
  "María fue virgen antes, durante y después del parto: toda de Dios, en cuerpo y alma.",
  "Los «hermanos» de Jesús eran sus parientes cercanos: Jesús es el Hijo único de María.",
  "José respetó siempre a María. Amar de verdad es respetar, cuidar y saber esperar.",
];

export const CONVERSEN_FINAL = [
  "Si un amigo les dice «la Biblia dice que Jesús tenía hermanos», ¿cómo le responderían en dos frases?",
  "¿Qué tiene que ver la forma en que José trató a María con nuestras amistades y noviazgos de hoy?",
  "¿Qué compromiso eligieron? ¿Cómo pueden ayudarse en comunidad a cumplirlo?",
];

export const FUENTES = [
  "Sagrada Escritura: Is 7,14; Lc 1,26-38; Mt 1,18-25; Lc 2,7.22-23; Mc 6,3; Mt 27,56; 28,1; Jn 19,25-27; Gn 13,8; 2 Sam 6,23; Mt 28,20; Ex 3,2; Ez 44,1-2; Jue 6,37-40",
  "Catecismo de la Iglesia Católica, n. 496-507, 510 y 2337-2348",
  "Concilio Vaticano II, Lumen Gentium 57 y 63",
  "Concilio de Constantinopla II (553): María, «siempre virgen»; Concilio de Letrán (649)",
  "San Agustín, Sermón 186; san Jerónimo, Contra Helvidio; san Ambrosio, Sobre la formación de la virgen",
  "Eusebio de Cesarea, Historia eclesiástica (testimonio de Hegesipo)",
  "Francisco, Patris corde (2020); san Juan Pablo II, Redemptoris Custos (1989)",
];

export const PROFUNDIZAR: Recurso[] = [
  // ── Tengo 5 minutos
  {
    camino: "hoy",
    tipo: "Biblia",
    titulo: "Mateo 1,18-25",
    autor: "El sueño de José",
    porque: "Léelo poniéndote en el lugar de José: ¿qué sintió?, ¿qué decidió? Pídele un corazón como el suyo.",
  },
  {
    camino: "hoy",
    tipo: "Biblia",
    titulo: "Juan 19,25-27",
    autor: "Junto a la cruz",
    porque: "Jesús te entrega a su madre como entregó a Juan: «Ahí tienes a tu madre». Recíbela hoy en tu casa.",
  },
  {
    camino: "hoy",
    tipo: "Santos",
    titulo: "Las letanías de san José",
    porque: "Búscalas y rézalas despacio: «José justísimo, José castísimo, José prudentísimo…». Cada título es un programa de vida.",
  },
  // ── Una lectura esta semana
  {
    camino: "semana",
    tipo: "Iglesia",
    titulo: "Catecismo de la Iglesia Católica, n. 496-507",
    porque: "La concepción virginal, la virginidad perpetua y los «hermanos» de Jesús, explicados en pocos números.",
    href: `${VAT}/archive/catechism_sp/index_sp.html`,
  },
  {
    camino: "semana",
    tipo: "Iglesia",
    titulo: "Patris corde",
    autor: "Papa Francisco (2020)",
    porque: "Una carta cercana sobre san José: padre amado, tierno, obediente, valiente y casto. Perfecta para jóvenes.",
    href: `${VAT}/content/francesco/es/apost_letters/documents/papa-francesco-lettera-ap_20201208_patris-corde.html`,
  },
  {
    camino: "semana",
    tipo: "Libro",
    titulo: "La Teología del Cuerpo para principiantes",
    autor: "Christopher West",
    porque: "Explica con lenguaje sencillo la enseñanza de san Juan Pablo II sobre el amor, el cuerpo y la castidad.",
  },
  {
    camino: "semana",
    tipo: "Libro",
    titulo: "Dios te salve, Reina y Madre",
    autor: "Scott Hahn",
    porque: "Responde con la Biblia a las objeciones más comunes sobre María, también la de los «hermanos» de Jesús.",
  },
  // ── Estudiarlo a fondo
  {
    camino: "fondo",
    tipo: "Padres",
    titulo: "Contra Helvidio",
    autor: "San Jerónimo (383)",
    porque: "La respuesta clásica a quien decía que María tuvo otros hijos. Repasa uno por uno los textos sobre los «hermanos».",
  },
  {
    camino: "fondo",
    tipo: "Padres",
    titulo: "Sobre la formación de la virgen",
    autor: "San Ambrosio de Milán",
    porque: "Aquí aparece la lectura de la «puerta cerrada» de Ezequiel como figura de María.",
  },
  {
    camino: "fondo",
    tipo: "Iglesia",
    titulo: "Redemptoris Custos",
    autor: "San Juan Pablo II (1989)",
    porque: "La exhortación sobre san José como custodio del Redentor y esposo de María.",
    href: `${VAT}/content/john-paul-ii/es/apost_exhortations/documents/hf_jp-ii_exh_15081989_redemptoris-custos.html`,
  },
  {
    camino: "fondo",
    tipo: "Iglesia",
    titulo: "Lumen Gentium, n. 57 y 63",
    autor: "Concilio Vaticano II",
    porque: "La virginidad de María en el nacimiento de Jesús y María como modelo de la Iglesia, virgen y madre.",
    href: `${VAT}/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_sp.html`,
  },
  {
    camino: "fondo",
    tipo: "Iglesia",
    titulo: "Catequesis marianas de 1996",
    autor: "San Juan Pablo II",
    porque: "Varias audiencias de los miércoles dedicadas a la concepción virginal y a la virginidad perpetua de María.",
  },
];
