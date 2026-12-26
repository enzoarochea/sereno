// Lee el diario y devuelve preguntas a la medida y un perfil. Todo se calcula en el teléfono.
import { FACTORES, PREGUNTAS } from './contenido.js';
import { fecha, mover } from './logic.js';

const media = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
const diaNum = (k) => Math.round(fecha(k) / 864e5);
const girar = (xs, n) => xs.map((_, i) => xs[(i + n) % xs.length]);
const largo = (k) => new Intl.DateTimeFormat('es', { day: 'numeric', month: 'long' }).format(fecha(k));
const veces = (n) => `${n} ${n === 1 ? 'día' : 'días'}`;
const nombre = (f) => FACTORES[f].nombre;
/** Lo que escribió la persona, sin las preguntas que inserta la app. */
const propio = (t) => t.split('\n').filter((l) => !l.startsWith('— ')).join('\n').trim();

function cita(texto) {
  const frase = propio(texto).split(/(?<=[.!?])\s|\n/).find((f) => f.trim().length >= 25)?.trim();
  if (!frase) return '';
  return frase.length <= 120 ? frase.replace(/\.$/, '') : `${frase.slice(0, 120).replace(/\s+\S*$/, '')}…`;
}

const RELECTURAS = ['¿Qué sabes hoy que ese día no sabías?', '¿Qué le contestarías a quien escribió eso?',
  '¿Sigue siendo cierto?', '¿Qué pasó después?'];

function personales(animo, factores, previas, k) {
  const lista = [];
  const alto = animo >= 4;
  for (const f of animo ? factores : []) {
    const con = previas.filter(([, e]) => e.animo && e.factores.includes(f));
    const iguales = con.filter(([, e]) => (alto ? e.animo >= 4 : e.animo <= 3)).length;
    if (iguales >= 2 && iguales / con.length >= 0.7) lista.push(alto
      ? `Es al menos la tercera vez que «${nombre(f)}» aparece en un día bueno. ¿Qué más tienen en común esos días?`
      : `Es al menos la tercera vez que marcas «${nombre(f)}» en un día así. Cuenta qué pasó justo antes esta vez.`);
    else if (con.length >= 3 && iguales / con.length <= 0.3) lista.push(
      `«${nombre(f)}» casi siempre aparece en tus días ${alto ? 'difíciles' : 'buenos'}, y hoy no. ¿Qué fue distinto esta vez?`);
  }
  const viejas = previas.filter(([d, e]) => d <= mover(k, -7) && cita(e.respuesta));
  const afines = viejas.filter(([, e]) => e.factores.some((f) => factores.includes(f)));
  const fuente = afines.length ? afines : viejas;
  if (fuente.length) {
    const [d, e] = fuente[diaNum(k) % fuente.length];
    lista.push(`El ${largo(d)} escribiste: «${cita(e.respuesta)}». ${RELECTURAS[diaNum(k) % RELECTURAS.length]}`);
  }
  return lista;
}

/** Preguntas para el día k, de la más oportuna a la menos; las ya respondidas van al final. */
export function preguntasPara({ animo, factores, entradas, k }) {
  const conocidos = factores.filter((f) => Object.hasOwn(FACTORES, f));
  const previas = Object.entries(entradas).filter(([d]) => d < k).sort(([a], [b]) => (a < b ? -1 : 1));
  const n = diaNum(k);
  const tono = animo >= 4 ? 'bien' : 'mal';
  const porFactor = animo ? conocidos.map((f) => girar(FACTORES[f][tono], n)) : [];
  const alternadas = [0, 1, 2, 3].flatMap((i) => porFactor.map((p) => p[i]).filter(Boolean));
  const generales = girar(PREGUNTAS[animo], n);
  const mias = personales(animo, conocidos, previas, k);
  const base = [...alternadas, ...generales];
  // Lo personal abre uno de cada tres días y el resto espera en segundo lugar: si fuera siempre, cansaría.
  const lista = n % 3 === 0 ? [...mias, ...base] : [base[0], ...mias, ...base.slice(1)];
  const usada = new Map(previas.filter(([, e]) => e.respuesta.trim()).map(([d, e]) => [e.pregunta, d]));
  return lista.sort((a, b) => (usada.get(a) ?? '').localeCompare(usada.get(b) ?? ''));
}

const plano = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const EXIGENCIA = /\b(tengo que|tenia que|deberia|debo|hay que)\b/;
const ABSOLUTO = /\b(siempre|nunca|nadie|jamas)\b/;
const VACIAS = new Set(`para pero porque como cuando donde quien quienes cual cuales esta este esto estas estos esos esas aquel
  estaba estoy estar estuve estuvo sido tengo tiene tenia tener tuve hacer hace hago hice hizo haciendo algo alguien nada nadie todo todos
  toda todas mucho mucha muchos muchas poco menos tambien aunque entonces despues antes ahora luego sobre entre desde hasta hacia
  siempre nunca jamas solo sola bien mejor peor otra otro otras otros misma mismo cosa cosas dias hoy ayer manana cada creo siento sentir
  senti puedo puede poder quiero quiere querer voy vamos dijo digo decir dije fueron fuera eran seria sera porque aqui alli
  ellos ellas nosotros usted unos unas sido siendo haber habia hubo hubiera algun alguna algunos algunas tanto tanta casi verdad
  realmente parece igual vez veces parte rato debo deberia mientras sino cuanto contra ademas todavia nuestro nuestra`.split(/\s+/));

function palabras(textos) {
  const dias = new Map();
  for (const t of textos) {
    const vistas = new Map();
    for (const p of t.match(/\p{L}{4,}/gu) ?? []) vistas.set(plano(p), p.toLowerCase());
    for (const [clave, p] of vistas) if (!VACIAS.has(clave)) dias.set(clave, { p, n: (dias.get(clave)?.n ?? 0) + 1 });
  }
  return [...dias.values()].filter((x) => x.n >= 3).sort((a, b) => b.n - a.n).slice(0, 6);
}

export const MINIMO = 5;

/** Observaciones con el conteo que las sostiene; nada se afirma con menos de tres días de cada lado. */
export function perfil(entradas, sesiones, hoyK) {
  const todas = Object.entries(entradas).filter(([k]) => k <= hoyK).sort(([a], [b]) => (a < b ? -1 : 1));
  const con = todas.filter(([, e]) => e.animo);
  const recientes = con.filter(([k]) => k > mover(hoyK, -14)).slice(-7);
  const res = {
    dias: con.length,
    cuidado: recientes.length >= 5 && recientes.filter(([, e]) => e.animo <= 2).length >= 5,
    observaciones: [], palabras: [],
  };
  if (con.length < MINIMO) return res;
  const obs = (titulo, texto, pregunta) => res.observaciones.push({ titulo, texto, pregunta });
  const comparar = (es) => {
    const si = con.filter(es).map(([, e]) => e.animo);
    const no = con.filter((x) => !es(x)).map(([, e]) => e.animo);
    return si.length >= 3 && no.length >= 3 ? { d: media(si) - media(no), si: si.length, no: no.length } : null;
  };

  const efectos = Object.keys(FACTORES)
    .map((f) => ({ f, ...comparar(([, e]) => e.factores.includes(f)) }))
    .filter((x) => Math.abs(x.d) >= 0.6).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
  for (const x of efectos.filter((e) => e.d < 0).slice(0, 2)) obs(`Te pesa: ${nombre(x.f)}`,
    `En los ${x.si} días que lo marcaste, tu ánimo fue más bajo que en los otros ${x.no}.`,
    `«${nombre(x.f)}» suele coincidir con mis días más bajos. ¿Qué parte de eso puedo mover, aunque sea un poco?`);
  for (const x of efectos.filter((e) => e.d > 0).slice(0, 2)) obs(`Te levanta: ${nombre(x.f)}`,
    `En los ${x.si} días que lo marcaste, tu ánimo fue más alto que en los otros ${x.no}.`,
    `«${nombre(x.f)}» suele coincidir con mis mejores días. ¿Qué tendría que pasar para que aparezca una vez más esta semana?`);

  if (!efectos.length) {
    const [f, n] = Object.keys(FACTORES).map((x) => [x, con.filter(([, e]) => e.factores.includes(x)).length])
      .sort((a, b) => b[1] - a[1])[0];
    if (n >= 3) obs(`Lo que más aparece: ${nombre(f)}`,
      `Lo marcaste ${veces(n)} de ${con.length}. Todavía no se ve si te sube o te baja.`,
      `«${nombre(f)}» es lo que más marco. ¿Es lo que más me importa, o lo que más ruido hace?`);
  }

  const [gris] = [0, 1, 2, 3, 4, 5, 6].map((n) => ({ n, ...comparar(([k]) => fecha(k).getDay() === n) }))
    .filter((x) => x.d <= -0.6).sort((a, b) => a.d - b.d);
  if (gris) {
    const dia = ['domingos', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábados'][gris.n];
    obs(`Los ${dia} te cuestan más`, `En ${gris.si} ${dia}, tu ánimo fue más bajo que en los otros ${gris.no} días.`,
      `¿Qué tienen mis ${dia} que no tienen los demás días? ¿Es lo que pasa ese día, o lo que viene después?`);
  }

  const medito = new Set(sesiones.map((s) => s.dia));
  const m = comparar(([k]) => medito.has(k));
  if (m && Math.abs(m.d) >= 0.4) obs(m.d > 0 ? 'Meditar y tus días buenos van juntos' : 'Meditas más cuando el día pesa',
    `Meditaste en ${m.si} de tus ${con.length} días. Tu ánimo fue más ${m.d > 0 ? 'alto' : 'bajo'} que en los otros ${m.no}.`,
    m.d > 0 ? '¿Medito porque estoy bien, o estoy bien porque medito? ¿Qué día podría comprobarlo?' : '¿Qué busco cuando me siento a meditar en un día difícil, y qué encuentro en realidad?');

  const saltos = con.slice(1).flatMap(([k, e], i) => (mover(con[i][0], 1) === k ? [Math.abs(e.animo - con[i][1].animo)] : []));
  if (saltos.length >= 6) {
    const s = media(saltos);
    if (s >= 1.3) obs('Tu ánimo cambia rápido', `En ${saltos.length} pares de días seguidos, saltó en promedio ${s.toFixed(1).replace('.', ',')} puntos de 5.`,
      '¿En qué momento decido que un día entero fue bueno o malo? ¿Qué lo decide?');
    else if (s <= 0.5) obs('Tu ánimo es estable', `En ${saltos.length} pares de días seguidos, casi no cambió.`,
      '¿Mis días se parecen porque estoy en calma, o porque dejé de notar las diferencias?');
  }

  const textos = todas.map(([, e]) => propio(e.respuesta)).filter(Boolean);
  const cuenta = (re) => textos.filter((t) => re.test(plano(t))).length;
  const debo = cuenta(EXIGENCIA);
  if (debo >= 3 && debo / textos.length >= 0.3) obs('Te hablas con exigencia',
    `Escribiste «tengo que», «debería» o algo parecido en ${debo} de tus ${textos.length} textos.`,
    'De todos mis «tengo que», ¿cuál es de otra persona?');
  const abs = cuenta(ABSOLUTO);
  if (abs >= 3 && abs / textos.length >= 0.3) obs('Usas palabras sin salida',
    `«Siempre», «nunca» o «nadie» aparecen en ${abs} de tus ${textos.length} textos.`,
    'Elijo un «siempre» o un «nunca» que escribí. ¿Cuándo fue la última vez que no se cumplió?');
  res.palabras = palabras(textos);
  return res;
}
