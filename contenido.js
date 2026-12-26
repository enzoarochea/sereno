// Textos de la app. Puedes cambiar, quitar o agregar preguntas y pasos aquí.
// Una buena pregunta parte de algo que pasó, no da nada por hecho y se puede empezar a contestar con una escena.

export const RESPIRACIONES = {
  calma: { patron: [4, 0, 6, 0], nota: 'Inhala 4 segundos y exhala 6.' },
  cuadrada: { patron: [4, 4, 4, 4], nota: 'Inhala, sostén, exhala y descansa, 4 segundos cada vez.' },
  dormir: { patron: [4, 7, 8, 0], nota: 'Inhala 4, sostén 7 y exhala 8. Si te mareas, vuelve a respirar normal.' },
};

// Cada paso: [lo que haces, la ayuda que aparece unos segundos después].
export const GUIAS = {
  soltar: [
    ['Deja el teléfono donde puedas verlo sin sostenerlo.', 'Que las manos descansen. No tienen nada que hacer.'],
    ['Suelta el aire por la boca, como si empañaras un vidrio.', 'Otra vez, más lento. Luego respira como te salga.'],
    ['Vuelve al principio del día: la primera luz que viste.', 'No tienes que recordarlo todo. Basta una imagen.'],
    ['Deja que el día pase en orden, como desde la ventana de un tren.', 'Si te bajas en alguna escena, vuelve a subir.'],
    ['¿Qué momento sigue haciendo ruido?', 'Míralo sin discutir con él. Ya pasó.'],
    ['Busca en qué parte del cuerpo se quedó.', 'Garganta, pecho, estómago… Respira cerca de ahí, sin empujar.'],
    ['Ponle nombre a lo que quedó pendiente. Una palabra por cosa.', 'Mañana van a seguir ahí. No hace falta cuidarlas de noche.'],
    ['Busca un momento de hoy que no pesó.', 'Puede ser mínimo: el agua tibia, una puerta que te abrieron.'],
    ['Quédate en ese momento un poco más de lo que duró.', '¿Qué se oía? ¿Qué temperatura había?'],
    ['Suelta el aire y deja el día donde está.', 'No tiene que haber sido bueno para que termine.'],
  ],
  cuerpo: [
    ['Recuéstate, o siéntate con la espalda apoyada.', 'Deja que la cama o la silla haga el trabajo de sostenerte.'],
    ['Empieza por los pies: su temperatura, lo que los toca.', 'Si no sientes nada, eso también es notar.'],
    ['Sube por las pantorrillas hasta las rodillas.', 'No busques relajarlas. Solo averigua cómo están.'],
    ['Siente el peso de los muslos y la cadera.', 'Al exhalar, deja que pesen un poco más.'],
    ['Lleva la atención al vientre.', 'Sube y baja sin que se lo pidas.'],
    ['Recorre la espalda, de abajo hacia arriba.', 'Si una zona duele, puedes pasar de largo o respirar a su lado.'],
    ['Baja los hombros. Quizá estaban más arriba de lo que creías.', 'Deja que el peso llegue hasta la punta de los dedos.'],
    ['Separa los dientes y suelta la lengua.', 'La cara no tiene que poner ninguna expresión.'],
    ['Afloja los ojos y el espacio entre las cejas.', 'No hay nada que mirar por ahora.'],
    ['Siente el cuerpo entero, de una sola vez.', 'Una sola forma, respirando.'],
  ],
  presente: [
    ['Mira algo cercano como si fueras a dibujarlo.', 'Sigue su borde con los ojos, sin prisa.'],
    ['Busca dónde cae la luz y dónde empieza la sombra.', 'Quédate en el límite entre las dos.'],
    ['Cierra los ojos si quieres. Escucha lo que suena más lejos.', 'No hace falta saber qué es.'],
    ['Ahora, lo que suena más cerca.', 'Tal vez sea tu propia respiración.'],
    ['Siente dónde te sostiene lo que tienes debajo.', 'El suelo, la silla, la cama: algo te está cargando ahora.'],
    ['Nota el aire en la nariz: entra más fresco de lo que sale.', 'Con sentirlo una vez es suficiente. Luego, otra.'],
    ['Sigue una respiración desde que empieza hasta que termina.', 'Fíjate en la pausa pequeña que hay al final.'],
    ['Tu mente se va a ir. Es lo que hacen las mentes.', 'Darte cuenta ya es haber vuelto.'],
    ['Si llega un pensamiento, dile «pensando» y vuelve al aire.', 'No importa cuántas veces. Volver es el ejercicio.'],
    ['Abre la atención a todo: sonidos, cuerpo, aire.', 'Este momento no te está pidiendo nada.'],
  ],
  amable: [
    ['Pon una mano donde sientas tu respiración.', 'Nota su peso y su calor, como si fuera de alguien más.'],
    ['Piensa en alguien a quien sea fácil querer.', 'Puede ser una persona, un animal, alguien que ya no está.'],
    ['Imagina su cara en un momento tranquilo.', 'No tienes que sentir nada especial. Solo mirar.'],
    ['Deséale en silencio: que descanses, que te traten bien.', 'Dilo despacio, una vez por respiración.'],
    ['Imagina que esa persona te mira a ti, hoy, tal como estás.', '¿Qué vería que tú pasas por alto?'],
    ['Recuerda algo de hoy que te costó.', 'Algo pequeño está bien. No hace falta lo más difícil.'],
    ['Dite lo que le dirías a esa persona si le hubiera pasado.', 'Con el mismo tono. El tono importa más que las palabras.'],
    ['Ahora para ti: que descanse, que me trate bien.', 'Si suena raro, déjalo sonar raro.'],
    ['Si aparece un «pero», déjalo sentarse al lado.', 'No tienes que convencerlo. Vuelve a la frase.'],
    ['Quédate con la mano ahí un momento más.', 'Puedes volver a este gesto en cualquier parte del día.'],
  ],
};

// Factores del día. "mal" se usa en días bajos o regulares; "bien", en los buenos.
export const FACTORES = {
  dormir: { nombre: 'Cómo dormí', mal: [
    '¿Qué seguía dando vueltas en tu cabeza cuando apagaste la luz?',
    '¿Qué cosa de hoy viste más grande de lo que era, solo por cansancio?',
    '¿A quién le tocó tu cansancio hoy? ¿Qué le dirías después de dormir bien?',
    'Si te dormiste más tarde de lo que querías, ¿qué parte del día no querías soltar?',
  ], bien: [
    'Con el cuerpo descansado, ¿qué te pareció fácil hoy que la semana pasada te parecía enorme?',
    'Reconstruye tu última hora de anoche. ¿Qué parte vale la pena repetir?',
    '¿Qué problema amaneció más pequeño de como lo dejaste?',
  ] },
  cuerpo: { nombre: 'Mi cuerpo', mal: [
    '¿En qué momento de hoy notaste el cuerpo tenso? Cuenta qué estaba pasando justo antes.',
    'Si tu cuerpo pudiera cancelar una sola cosa de esta semana, ¿cuál sería?',
    '¿Qué señal te dio el cuerpo hoy, y qué hiciste para no escucharla?',
    '¿Cómo le hablaste hoy a tu cuerpo? Escribe la frase tal cual, y luego léela como si fuera para otra persona.',
  ], bien: [
    '¿Qué hizo tu cuerpo hoy por ti que casi no notaste?',
    '¿Qué pudiste hacer hoy con el cuerpo que hace un tiempo te costaba?',
    '¿En qué momento de hoy estabas en el cuerpo y no en la cabeza?',
  ] },
  trabajo: { nombre: 'Trabajo o estudio', mal: [
    '¿Qué hiciste hoy sobre todo para que nadie pensara mal de ti?',
    '¿Qué te dolió más hoy: la tarea, o lo que crees que dice de ti?',
    '¿Qué conversación de trabajo o estudio sigues teniendo en la cabeza? Escribe lo que no dijiste.',
    '¿Qué parte de lo de hoy va a importar dentro de un año, y cuál ocupó más horas?',
  ], bien: [
    '¿Qué hiciste bien hoy que nadie va a notar si tú no lo escribes?',
    '¿En qué momento se te olvidó mirar la hora? ¿Qué tenía eso que otras tareas no?',
    '¿Qué te salió hoy casi sin esfuerzo que antes tuviste que aprender?',
  ] },
  pendientes: { nombre: 'Lo pendiente', mal: [
    'De tu lista, ¿qué cosa sabes que no vas a hacer nunca? ¿Qué pasaría si la tachas esta noche?',
    '¿Qué pendiente te da más vergüenza que trabajo?',
    '¿Cuál llevas días esquivando? Describe solo el primer paso, el que dura cinco minutos.',
    '¿Qué pendiente de hoy es en realidad de otra persona?',
  ], bien: [
    '¿Qué cerraste hoy que llevaba demasiado tiempo abierto, y qué te había frenado en realidad?',
    '¿A qué le dijiste que no para que el día te alcanzara?',
    '¿Qué hiciste con el espacio que quedó cuando terminaste?',
  ] },
  dinero: { nombre: 'Dinero', mal: [
    'Cuando te preocupa el dinero, ¿qué escena imaginas? Describe el lugar y quién está, no la cifra.',
    '¿Qué se decía del dinero en tu casa cuando eras niño o niña? ¿Qué frase sigues repitiendo?',
    '¿Con quién te cuesta hablar de esto, y qué temes que piense?',
    '¿Qué gasto o cuenta te pesó hoy más de lo que vale? ¿Qué tocaba en ti?',
  ], bien: [
    '¿Qué te dio hoy el dinero que no fue una cosa: tiempo, calma, permiso?',
    '¿Qué te parecía un lujo hace años y hoy usaste sin darte cuenta?',
    '¿En qué gastaste, o dejaste de gastar, y te sentiste bien al decidirlo?',
  ] },
  familia: { nombre: 'Familia', mal: [
    '¿Qué papel volviste a hacer hoy con tu familia, aunque ya no te quede?',
    '¿Qué frase de alguien de tu familia sigue sonando? ¿Qué oíste tú, y qué crees que quiso decir?',
    '¿Qué te gustaría que alguien de tu familia te dijera algún día? Escríbelo con su voz.',
    '¿Qué te molestó hoy de alguien de tu familia que alguna vez has hecho tú?',
  ], bien: [
    '¿Qué gesto de tu familia de hoy vas a extrañar algún día?',
    '¿Qué heredaste de alguien de tu casa que hoy te sirvió?',
    '¿Qué momento de hoy con tu familia no salió en ninguna foto? Descríbelo.',
  ] },
  pareja: { nombre: 'Pareja o amor', mal: [
    '¿Qué querías que notara hoy sin tener que decírselo?',
    'Cuenta lo que pasó como lo contaría la otra persona. ¿En qué parte tendría razón?',
    '¿Qué te dio miedo pedir hoy, y qué hiciste en lugar de pedirlo?',
    '¿Qué extrañas: a esa persona, o cómo eras tú con ella?',
  ], bien: [
    '¿En qué momento de hoy pudiste estar sin cuidar cómo te veías?',
    '¿Qué te dieron hoy que te cuesta recibir?',
    '¿Qué detalle de esa persona notaste hoy como si fuera la primera vez?',
  ] },
  amigos: { nombre: 'Amistades', mal: [
    '¿A quién echas de menos aunque no se hayan peleado? ¿Cuál fue la última vez que hablaron de verdad?',
    '¿De quién estás esperando que escriba primero? ¿Qué le dirías si escribieras tú?',
    '¿Qué dijiste hoy en broma que iba un poco en serio?',
    '¿Con quién sentiste hoy que tenías que actuar? ¿Qué parte de ti dejaste fuera?',
  ], bien: [
    '¿Quién eres con esa persona que no eres con los demás?',
    '¿Qué te preguntaron hoy que casi nadie te pregunta?',
    '¿De qué se rieron hoy? Cuéntalo para no olvidarlo.',
  ] },
  conflicto: { nombre: 'Una discusión', mal: [
    '¿Qué dijo la otra persona que fue injusto, y qué dijo que fue un poco cierto?',
    'Debajo del tema de la discusión, ¿qué estabas defendiendo?',
    '¿Cuál fue la frase que lo cambió todo? ¿Qué habría pasado si nadie la dice?',
    '¿Qué quieres más: que te den la razón, que te pidan perdón o que vuelva la calma?',
  ], bien: [
    '¿Qué dijiste hoy que antes te habrías tragado?',
    '¿En qué momento cambió el tono, y quién lo cambió?',
    '¿Qué entendiste de la otra persona que ayer no entendías?',
  ] },
  solo: { nombre: 'Estar a solas', mal: [
    '¿A quién pensaste en escribirle hoy? ¿Qué le ibas a decir?',
    '¿Qué compañía te hizo falta: alguien que escuche, alguien que distraiga o alguien que ya sepa todo?',
    '¿A qué hora se notó más la soledad hoy? ¿Con qué la tapaste?',
    '¿En qué momento de hoy estar a solas dejó de ser descanso?',
  ], bien: [
    '¿Qué hiciste a solas hoy que no le contarías a nadie, solo porque es tuyo?',
    '¿Qué pensamiento apareció cuando por fin nadie te pedía nada?',
    '¿Qué disfrutas más cuando no hay nadie a quien contárselo en el momento?',
  ] },
  comparar: { nombre: 'Compararme', mal: [
    '¿Con quién te comparaste hoy, y qué parte de su vida no estás viendo?',
    'De lo que envidiaste hoy, ¿qué quieres de verdad y qué solo quieres que te vean tener?',
    'Sientes que vas tarde: ¿tarde para qué, y quién puso la fecha?',
    '¿Qué estabas haciendo a gusto justo antes de compararte?',
  ], bien: [
    '¿Qué dejaste de querer desde que te preguntas si de verdad lo quieres tú?',
    '¿Qué tienes hoy que hace cinco años habrías envidiado?',
    '¿El logro de quién te alegró hoy sin que te doliera nada?',
  ] },
  pantallas: { nombre: 'El teléfono', mal: [
    '¿Qué estabas sintiendo un segundo antes de tomar el teléfono?',
    '¿Qué viste hoy en la pantalla que sigue contigo, aunque no lo buscaste?',
    '¿Qué se quedó esperando mientras mirabas la pantalla: una persona, una tarea, el sueño?',
    'De todo lo que viste hoy en el teléfono, ¿qué recuerdas ahora mismo? ¿Qué te dice esa lista?',
  ], bien: [
    '¿Qué notaste hoy en un rato en que no miraste el teléfono?',
    '¿Qué mensaje de hoy te cambió el ánimo, y por qué ese?',
    '¿Qué encontraste hoy en la pantalla que sí valió el tiempo?',
  ] },
  futuro: { nombre: 'No saber qué viene', mal: [
    '¿Hay alguna decisión que ya tomaste por dentro y todavía cuentas como duda?',
    'Escribe el final que temes, paso a paso. ¿En qué paso empieza a sonar inventado?',
    '¿Qué estás esperando saber para empezar? ¿Se puede saber desde aquí?',
    'De lo que te preocupa, ¿qué te toca esta semana y qué todavía no te toca?',
  ], bien: [
    '¿Qué salió bien justo porque no lo tenías planeado?',
    '¿Qué posibilidad te emociona tanto que te da pudor decirla en voz alta?',
    '¿Qué incertidumbre de hace un año ya se resolvió, y cómo?',
  ] },
  tiempo: { nombre: 'Tiempo para mí', mal: [
    '¿A quién le diste hoy el tiempo que era para ti? ¿Te lo pidió?',
    '¿Qué te da culpa disfrutar cuando otros están ocupados?',
    'Si mañana aparecieran dos horas libres, ¿qué harías? ¿Y qué harías en realidad?',
    '¿Qué cosa tuya llevas semanas dejando para cuando haya tiempo?',
  ], bien: [
    '¿Qué hiciste hoy sin que sirviera para nada? ¿Cómo se sintió no justificarlo?',
    '¿Qué de este rato quieres proteger la próxima semana, y de qué o de quién?',
    '¿Qué gusto tuyo reapareció hoy que tenías olvidado?',
  ] },
};

// Sin factores marcados: por ánimo (0 = todavía sin marcar).
export const PREGUNTAS = {
  0: [
    '¿Qué escena de hoy se te quedó pegada? Cuéntala como si fuera el inicio de una película.',
    '¿Qué estuviste a punto de decir hoy? ¿A quién?',
    '¿Qué respondiste hoy en automático y ahora responderías de otra forma?',
    '¿Qué notaste hoy que probablemente nadie más notó?',
    '¿Qué le contaste hoy a alguien un poco distinto de como fue?',
    '¿En qué pensabas hoy cuando nadie te hablaba?',
  ],
  1: [
    'No busques la causa todavía. ¿A qué hora de hoy empezó a pesar, y qué pasaba justo entonces?',
    '¿Qué te estás diciendo sobre este día? Escríbelo tal cual, aunque suene duro.',
    '¿Qué parte de esto es de hoy, y qué parte viene de antes?',
    '¿Quién podría saber que hoy estuviste así? ¿Qué le dirías, en una sola línea?',
    'Hoy basta con poco. Termina la frase: «Lo más difícil fue…».',
    '¿Qué fue lo menos malo de hoy? No para compensar, solo para que también conste.',
  ],
  2: [
    '¿Qué fue lo primero que hoy te cayó mal, aunque pareciera una tontería?',
    '¿Cuándo dijiste hoy «no pasa nada» y sí pasaba?',
    'Si tu mal humor de hoy cuidara algo tuyo, ¿qué estaría cuidando?',
    '¿Qué esperabas de hoy que no le dijiste a nadie?',
    '¿Qué necesitabas a media tarde, y qué te diste en su lugar?',
    '¿Qué momento de hoy quitarías? ¿Qué quedaría del día sin él?',
  ],
  3: [
    'Un día regular también tiene relieve. ¿Qué momento estuvo por encima, y cuál por debajo?',
    '¿Qué hiciste hoy con la cabeza en otro lado? ¿En qué lado?',
    '¿Qué dejaste pasar hoy para no complicarte?',
    'Si este día se repitiera todo el mes, ¿qué sería lo primero que cambiarías?',
    '¿Qué le faltó a hoy para ser un buen día? ¿Dependía de ti?',
    '¿Con quién hablaste hoy sin hablar de nada? ¿Qué te habría gustado preguntarle?',
  ],
  4: [
    '¿Qué permitiste hoy que otros días no te permites?',
    '¿Qué parte de este buen día la hiciste tú, y cuál te cayó del cielo?',
    '¿Qué preocupación de ayer ni siquiera apareció hoy?',
    '¿A quién quisiste contárselo primero? ¿Se lo contaste?',
    '¿En qué momento te diste cuenta de que estabas bien?',
    '¿Qué hiciste hoy con más calma que de costumbre?',
  ],
  5: [
    'Describe el mejor minuto de hoy con detalle: la luz, quién hablaba, qué tenías en las manos.',
    '¿Qué riesgo pequeño, tuyo o de alguien más, hizo posible lo de hoy?',
    'Cuando algo sale tan bien, ¿puedes quedarte ahí, o ya esperas que se arruine?',
    '¿Qué quieres recordar de hoy la próxima vez que digas que nada cambia?',
    '¿Quién más estuvo detrás de este día, aunque no lo sepa?',
    'Escríbele una línea a tu yo de un mal día. ¿Qué le cuentas de hoy?',
  ],
};

// Aparecen con "Ir más hondo", después de haber escrito algo. Sirven igual para un día malo que para uno bueno.
export const HONDO = [
  '¿Qué parte de esto te cuesta escribir tal como es?',
  'De lo que escribiste, ¿qué pasó de verdad y qué es lo que te cuentas sobre eso?',
  '¿A qué otra época de tu vida se parece esto?',
  'Si nada de esto cambiara, ¿qué parte te sorprendería extrañar?',
  'Si alguien que te quiere leyera esto, ¿qué diría que falta?',
  '¿De quién es la voz con la que te hablas aquí?',
  'Si te creyeras lo que acabas de escribir, ¿qué harías mañana antes del mediodía?',
  'Vuelve a la frase que escribiste más rápido. ¿Qué hay debajo?',
  '¿A quién no mencionaste, y también estaba ahí?',
  'Cambia un «porque» de tu texto por otro. ¿Sigue siendo cierto?',
  '¿Qué emoción no has nombrado todavía?',
  'Resume todo en siete palabras. ¿Cuál fue la más difícil de elegir?',
];

// Tres pistas concretas por día para agradecer; caben en una línea del teléfono.
export const GRACIAS = [
  ['Alguien que te hizo fácil el día', 'Algo que diste por hecho', 'Un rato que repetirías'],
  ['Una frase que te cayó bien', 'Algo que funcionó sin ti', 'Un problema que no llegó'],
  ['Alguien que te tuvo paciencia', 'Un sabor, olor o sonido de hoy', 'Algo que ya no te duele'],
  ['Quién te enseñó algo que usaste', 'Un lugar donde pudiste parar', 'Algo que hiciste a pesar de todo'],
  ['Alguien que no sabe que ayudó', 'Una cosa vieja que aún te sirve', 'Un no que te hizo bien'],
  ['Alguien que te hizo reír', 'Lo mejor que comiste hoy', 'Algo que hoy no tuviste que hacer'],
  ['Un mensaje que te alegró ver', 'Algo bonito que viste de paso', 'Un error que salió barato'],
  ['Alguien con quien no finges', 'Algo que hace años no tenías', 'Algo que aprendiste tarde'],
];
