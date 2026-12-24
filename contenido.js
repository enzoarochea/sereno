// Textos de la app. Puedes cambiar, quitar o agregar preguntas y pasos aquí.

export const RESPIRACIONES = {
  calma: { patron: [4, 0, 6, 0], nota: 'Inhala 4 segundos y exhala 6.' },
  cuadrada: { patron: [4, 4, 4, 4], nota: 'Inhala, sostén, exhala y descansa, 4 segundos cada vez.' },
  dormir: { patron: [4, 7, 8, 0], nota: 'Inhala 4, sostén 7 y exhala 8. Si te mareas, vuelve a respirar normal.' },
};

export const GUIAS = {
  soltar: [
    'Deja el teléfono donde puedas verlo sin sostenerlo.',
    'Suelta el aire por la boca, despacio, como si empañaras un vidrio.',
    'Recuerda el momento más ruidoso de hoy. Solo míralo, sin arreglarlo.',
    '¿Dónde quedó ese momento en tu cuerpo? Lleva la respiración hasta ahí.',
    'Lo que quedó pendiente puede esperar hasta mañana. Esta noche no te necesita.',
    'Busca algo pequeño que haya salido bien. Quédate un rato con eso.',
    'Con cada exhalación, deja el día un poco más lejos.',
    'Ya terminó. No hay nada más que hacer por hoy.',
  ],
  cuerpo: [
    'Recuéstate o siéntate con la espalda apoyada.',
    'Siente los pies: su temperatura, su peso, lo que tocan.',
    'Sube por las piernas. Si encuentras tensión, aflójala al exhalar.',
    'Lleva la atención al vientre. Nota cómo sube y baja solo.',
    'Pasa por el pecho y la espalda. Dales espacio.',
    'Deja caer los hombros. Abre las manos.',
    'Afloja la mandíbula, la lengua, el espacio entre las cejas.',
    'Siente el cuerpo entero a la vez, respirando.',
  ],
  presente: [
    'Mira a tu alrededor sin buscar nada en particular.',
    'Nota cinco cosas que puedes ver.',
    'Siente cuatro cosas que tocan tu piel.',
    'Escucha tres sonidos, del más cercano al más lejano.',
    'Percibe dos olores, aunque sean muy leves.',
    'Nota un sabor, o la humedad de tu boca.',
    'Ahora sigue una respiración completa, desde que entra hasta que sale.',
    'Estás aquí. Eso alcanza.',
  ],
  amable: [
    'Pon una mano sobre el pecho y siente su calor.',
    'Piensa en alguien a quien quieres sin esfuerzo.',
    'Deséale en silencio: que estés bien, que tengas calma.',
    'Nota qué te pasa en el cuerpo al desearlo.',
    'Ahora ponte tú en ese lugar.',
    'Dite: que esté bien, que tenga calma.',
    'Si aparece una crítica, déjala pasar y repite la frase.',
    'Quédate con la mano en el pecho un momento más.',
  ],
};

// Factores del día. "mal" se usa en días bajos o regulares; "bien", en los buenos.
export const FACTORES = {
  dormir: { nombre: 'Cómo dormí', mal: [
    '¿Qué estabas haciendo en la última hora antes de dormir, y qué evitabas con eso?',
    'Si anoche hubieras dormido ocho horas, ¿qué problema de hoy seguiría siendo un problema?',
    '¿A quién le tocó tu cansancio hoy, sin que tuviera la culpa?',
  ], bien: [
    'Con el cuerpo descansado, ¿qué te pareció fácil hoy que la semana pasada te parecía enorme?',
    '¿Qué decidiste anoche, aunque fuera sin pensarlo, que hizo posible este descanso?',
  ] },
  cuerpo: { nombre: 'Mi cuerpo', mal: [
    'Si esa molestia del cuerpo hablara en una sola frase, ¿a quién se la diría?',
    '¿Qué le has pedido a tu cuerpo esta semana que no le pedirías a alguien que quieres?',
    '¿En qué momento exacto de hoy notaste que apretabas la mandíbula, los hombros o el estómago? ¿Qué pasaba ahí?',
  ], bien: [
    '¿Qué hizo tu cuerpo hoy por ti que casi no notaste?',
    '¿Qué pudiste hacer hoy con el cuerpo que hace un tiempo te costaba?',
  ] },
  trabajo: { nombre: 'Trabajo o estudio', mal: [
    '¿Qué parte del trabajo de hoy hiciste para que nadie pensara mal de ti?',
    'Si mañana no pudieras quejarte de esto, ¿qué tendrías que decidir?',
    '¿Qué te dolió más hoy: la tarea, o lo que crees que dice de ti?',
  ], bien: [
    '¿Qué hiciste bien hoy que nadie va a notar si tú no lo escribes?',
    '¿En qué momento se te olvidó mirar la hora? ¿Qué tenía esa tarea que otras no?',
  ] },
  pendientes: { nombre: 'Lo pendiente', mal: [
    'De todo lo que tienes pendiente, ¿qué cosa no piensas hacer nunca, pero no te atreves a tachar?',
    '¿Qué pendiente te da vergüenza más que trabajo?',
    'Si solo pudieras terminar una cosa esta semana, ¿cuál te dejaría dormir? ¿Es la que estás haciendo?',
  ], bien: [
    '¿Qué cerraste hoy que llevaba demasiado tiempo abierto, y qué te había frenado en realidad?',
    '¿A qué le dijiste que no para que el día te alcanzara?',
  ] },
  dinero: { nombre: 'Dinero', mal: [
    '¿Qué imaginas exactamente cuando te preocupa el dinero? Describe la escena, no la cifra.',
    '¿Qué se decía del dinero en tu casa en tu infancia, y qué parte de eso sigues repitiendo?',
    '¿Con quién no puedes hablar de esto, y qué crees que pensaría de ti?',
  ], bien: [
    '¿Qué te compró hoy el dinero que no fue una cosa: tiempo, calma, permiso?',
    '¿Qué cantidad te parecía inalcanzable hace años y ya dejaste de notar?',
  ] },
  familia: { nombre: 'Familia', mal: [
    '¿Qué papel volviste a hacer hoy con tu familia, aunque ya no te quede?',
    '¿Qué estás esperando que alguien de tu familia te diga, y qué pasaría si nunca lo dice?',
    '¿Qué te molestó hoy de alguien de tu familia que también haces tú?',
  ], bien: [
    '¿Qué gesto de tu familia de hoy vas a extrañar algún día?',
    '¿Qué heredaste de alguien de tu casa que hoy te sirvió?',
  ] },
  pareja: { nombre: 'Pareja o amor', mal: [
    '¿Qué querías que notara sin tener que decírselo?',
    '¿Qué parte de esta historia cuentas siempre a tu favor?',
    'Cuando te alejas, ¿qué esperas que haga la otra persona? ¿Lo sabe?',
  ], bien: [
    '¿En qué momento de hoy no estabas actuando para gustarle a nadie?',
    '¿Qué te dieron hoy que te cuesta recibir?',
  ] },
  amigos: { nombre: 'Amistades', mal: [
    '¿Con quién mantienes la costumbre, pero ya no la confianza?',
    '¿Qué amistad estás esperando que te busque primero, y cuánto tiempo llevas esperando?',
    '¿Qué dijiste hoy en broma que en realidad iba en serio?',
  ], bien: [
    '¿Quién eres con esa persona que no eres con los demás?',
    '¿Qué te preguntaron hoy que casi nadie te pregunta?',
  ] },
  conflicto: { nombre: 'Una discusión', mal: [
    '¿Qué dijo la otra persona que fue injusto, y qué dijo que fue cierto?',
    '¿Qué necesitabas defender en esa discusión? No el tema, lo de abajo.',
    'Si ganaras por completo, ¿qué perderías?',
  ], bien: [
    '¿Qué dijiste hoy que antes te habrías tragado?',
    '¿En qué momento cambió el tono, y quién lo cambió?',
  ] },
  solo: { nombre: 'Estar a solas', mal: [
    '¿A quién estuviste a punto de escribirle hoy? ¿Qué te detuvo?',
    '¿Qué clase de compañía te hizo falta: alguien que escuche, alguien que distraiga o alguien que sepa?',
    '¿Qué haces con el silencio cuando nadie te ve?',
  ], bien: [
    '¿Qué hiciste a solas hoy que no le contarías a nadie, solo porque es tuyo?',
    '¿Qué pensamiento apareció cuando por fin nadie te pedía nada?',
  ] },
  comparar: { nombre: 'Compararme', mal: [
    '¿Con quién te comparaste hoy, y qué parte de su vida no estás viendo?',
    'Si tuvieras lo que envidiaste hoy, ¿qué tendrías que dejar de hacer?',
    '¿Según las reglas de quién vas tarde?',
  ], bien: [
    '¿Qué dejaste de querer solo porque otros lo tenían?',
    '¿Qué tienes hoy que tu versión de hace cinco años envidiaría?',
  ] },
  pantallas: { nombre: 'El teléfono', mal: [
    '¿Qué estabas sintiendo un segundo antes de tomar el teléfono?',
    '¿Qué viste hoy en la pantalla que sigue contigo, aunque no lo hayas elegido?',
    'Si te devolvieran las horas de pantalla de hoy, ¿en qué te daría miedo usarlas?',
  ], bien: [
    '¿Qué notaste hoy en el rato en que no miraste el teléfono?',
    '¿Qué mensaje de hoy te cambió el ánimo, y por qué ese?',
  ] },
  futuro: { nombre: 'No saber qué viene', mal: [
    '¿Qué decisión ya tomaste por dentro y todavía presentas como duda?',
    'Escribe el peor final que imaginas. ¿En qué línea empieza a sonar inventado?',
    '¿Qué estás esperando saber para empezar, y si de verdad se puede saber?',
  ], bien: [
    '¿Qué salió bien justo porque no lo tenías planeado?',
    '¿Qué posibilidad te emociona tanto que te da pudor decirla en voz alta?',
  ] },
  tiempo: { nombre: 'Tiempo para mí', mal: [
    '¿A quién le diste hoy el tiempo que era para ti? ¿Te lo pidió?',
    '¿Qué te da culpa disfrutar cuando otros están ocupados?',
    '¿Qué excusa de hoy sonaba a falta de tiempo y era otra cosa?',
  ], bien: [
    '¿Qué hiciste hoy sin que sirviera para nada? ¿Cómo se sintió no justificarlo?',
    '¿Qué de este rato podrías proteger la próxima semana, y de quién?',
  ] },
};

// Sin factores marcados: por ánimo (0 = todavía sin marcar).
export const PREGUNTAS = {
  0: [
    '¿Qué le contaste hoy a alguien distinto de como fue?',
    '¿Qué respondiste hoy en automático y ahora responderías de otra forma?',
    '¿Qué escena de hoy repetirías igual, y cuál volverías a escribir desde la primera frase?',
    '¿Qué notaste hoy que probablemente nadie más notó?',
    '¿Qué hiciste hoy por costumbre que ya no va con quien eres?',
    '¿Qué estuviste a punto de decir hoy?',
  ],
  1: [
    'No busques la causa todavía. ¿A qué hora de hoy empezó a pesar, y qué pasaba justo entonces?',
    '¿Qué te estás diciendo sobre este día que no le dirías a nadie más?',
    '¿Qué parte de esto es de hoy, y qué parte es vieja y hoy encontró por dónde salir?',
    '¿Quién podría saber que hoy estuviste así? ¿Qué te hace no decírselo?',
  ],
  2: [
    '¿Qué fue lo primero que hoy te cayó mal, aunque pareciera una tontería?',
    '¿De qué te estás defendiendo cuando dices «no pasa nada»?',
    'Si tu mal humor de hoy cuidara algo tuyo, ¿qué estaría cuidando?',
    '¿Qué esperabas de hoy que no le dijiste a nadie?',
  ],
  3: [
    'Un día regular también esconde algo. ¿Qué momento estuvo por encima, y cuál por debajo?',
    '¿Qué hiciste hoy a medias, con la cabeza en otro lado? ¿En qué lado?',
    '¿Qué dejaste pasar hoy para no complicarte?',
    'Si este día se repitiera cien veces, ¿qué sería lo primero que no aguantarías?',
  ],
  4: [
    '¿Qué permitiste hoy que otros días no te permites?',
    '¿Qué parte de este buen día dependió de ti, y cuál te cuesta admitir que fue suerte?',
    '¿Qué preocupación de ayer ni siquiera apareció hoy?',
    '¿A quién quisiste contárselo primero? ¿Se lo contaste?',
  ],
  5: [
    'Describe el mejor minuto de hoy con detalle: la luz, quién hablaba, qué tenías en las manos.',
    '¿Qué riesgo pequeño tomaste para que hoy pasara?',
    'Cuando algo sale tan bien, ¿qué parte de ti espera que se arruine?',
    '¿Qué quieres recordar de hoy la próxima vez que digas que nada cambia?',
  ],
};

// Aparecen con "Ir más hondo", después de haber escrito algo.
export const HONDO = [
  '¿Qué parte de esto te cuesta escribir tal como es?',
  'De lo que escribiste, ¿qué es un hecho y qué es lo que te cuentas sobre ese hecho?',
  '¿Cuándo fue la primera vez que te sentiste así?',
  '¿Qué ganas con que esto siga igual?',
  'Si alguien que te quiere leyera esto, ¿qué diría que falta?',
  '¿De quién es la voz que dice eso?',
  'Si te creyeras lo que acabas de escribir, ¿qué harías mañana antes del mediodía?',
  'Vuelve a la frase que escribiste más rápido. ¿Qué hay debajo?',
];

// Tres pistas concretas por día para agradecer; caben en una línea del teléfono.
export const GRACIAS = [
  ['Alguien que te hizo fácil el día', 'Algo que diste por hecho', 'Un rato que repetirías'],
  ['Una frase que te cayó bien', 'Algo que funcionó sin ti', 'Un problema que no llegó'],
  ['Alguien que te tuvo paciencia', 'Un sabor, olor o sonido de hoy', 'Algo que ya no te duele'],
  ['Quién te enseñó algo que usaste', 'Un lugar donde pudiste parar', 'Algo que hiciste a pesar de todo'],
  ['Alguien que no sabe que ayudó', 'Una cosa vieja que aún te sirve', 'Un no que te hizo bien'],
];
