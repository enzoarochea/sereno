import { clave, fecha, mover, hoy, racha, respiro, luna, contorno, vacia, validar, mezclar } from './logic.js';
import { RESPIRACIONES, GUIAS, FACTORES, HONDO, GRACIAS } from './contenido.js';
import { preguntasPara, perfil, MINIMO } from './perfil.js';

const $ = (id) => document.getElementById(id);
const ANIMOS = ['', 'Muy mal', 'Mal', 'Regular', 'Bien', 'Muy bien'];
const LUCES = [0, 0.04, 0.27, 0.5, 0.75, 1];
const calmado = matchMedia('(prefers-reduced-motion: reduce)');
const formato = (k, o) => new Intl.DateTimeFormat('es', o).format(fecha(k));
const mayuscula = (s) => s[0].toUpperCase() + s.slice(1);
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

// ---------- Datos ----------
const LLAVE = 'sereno';
function leer() {
  const crudo = localStorage.getItem(LLAVE);
  if (!crudo) return { app: 'sereno', entradas: {}, sesiones: [] };
  try {
    return validar(JSON.parse(crudo));
  } catch {
    localStorage.setItem(`${LLAVE}-dañado-${Date.now()}`, crudo); // no se pisa: se aparta para poder rescatarlo
    return { app: 'sereno', entradas: {}, sesiones: [] };
  }
}
let datos = leer();
function guardar() {
  try {
    localStorage.setItem(LLAVE, JSON.stringify(datos));
    navigator.storage?.persist?.();
    return true;
  } catch {
    return false;
  }
}
addEventListener('storage', (e) => {
  if (e.key !== LLAVE) return;
  datos = leer();
  navegar();
});

// ---------- Dibujo ----------
function svg(tipo, atributos, ...hijos) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tipo);
  for (const [k, v] of Object.entries(atributos)) el.setAttribute(k, v);
  el.append(...hijos);
  return el;
}

const lunita = (luz, r = 12) => [
  svg('circle', { r, fill: '#22314a', stroke: '#b0bdd0', 'stroke-opacity': 0.45, 'stroke-width': r / 14 }),
  svg('path', { d: contorno(luz, r), fill: '#f4ead6' }),
];
const lunitaSVG = (luz) => svg('svg', { viewBox: '-13 -13 26 26', 'aria-hidden': true }, ...lunita(luz));

/** Luna grande con relieve; devuelve la función que cambia cuánta luz tiene. */
function lunaGrande(caja) {
  const id = caja.id;
  const luzPath = svg('path', { fill: '#fff', filter: `url(#${id}-suave)` });
  const mares = [[-30, -28, 30, 24], [12, -40, 20, 15], [-38, 16, 20, 25], [26, -6, 23, 19], [2, 34, 17, 11], [45, 32, 11, 9]];
  caja.append(svg('svg', { viewBox: '-100 -100 200 200', 'aria-hidden': true },
    svg('defs', {},
      svg('radialGradient', { id: `${id}-piel`, cx: 0.42, cy: 0.38, r: 0.7 },
        svg('stop', { offset: 0, 'stop-color': '#fffaf0' }),
        svg('stop', { offset: 0.7, 'stop-color': '#f4ead6' }),
        svg('stop', { offset: 1, 'stop-color': '#d9ccb4' })),
      svg('radialGradient', { id: `${id}-mar` },
        svg('stop', { offset: 0, 'stop-color': '#a89c8c', 'stop-opacity': 0.5 }),
        svg('stop', { offset: 0.6, 'stop-color': '#a89c8c', 'stop-opacity': 0.3 }),
        svg('stop', { offset: 1, 'stop-color': '#a89c8c', 'stop-opacity': 0 })),
      svg('filter', { id: `${id}-suave`, x: '-20%', y: '-20%', width: '140%', height: '140%' }, svg('feGaussianBlur', { stdDeviation: 3 })),
      svg('mask', { id: `${id}-mascara`, maskUnits: 'userSpaceOnUse', x: -100, y: -100, width: 200, height: 200 }, luzPath)),
    svg('circle', { r: 98, fill: '#22314a' }),
    svg('g', { mask: `url(#${id}-mascara)` },
      svg('circle', { r: 98, fill: `url(#${id}-piel)` }),
      ...mares.map(([cx, cy, rx, ry]) => svg('ellipse', { cx, cy, rx, ry, fill: `url(#${id}-mar)` })))));
  return (luz, menguante = false) => {
    luzPath.setAttribute('d', contorno(luz, 102));
    luzPath.setAttribute('transform', menguante ? 'scale(-1 1)' : '');
    caja.style.setProperty('--luz', 0.15 + 0.85 * luz);
  };
}

$('estrellas').append(...Array.from({ length: 46 }, () => svg('circle', {
  cx: `${Math.random() * 100}%`,
  cy: `${12 + Math.random() ** 1.5 * 40}%`, // por debajo del título
  r: 0.5 + Math.random() * 0.7,
  opacity: 0.2 + Math.random() * 0.5,
})));

// ---------- Meditar ----------
const elegir = $('elegir');
const pintarLunaHoy = lunaGrande($('luna-hoy'));
const pintarLunaSesion = lunaGrande($('luna-sesion'));

try {
  for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem('sereno-gustos')) ?? {})) {
    const s = elegir.elements[k];
    if ([...(s?.options ?? [])].some((o) => o.value === v)) s.value = v;
  }
} catch { /* sin preferencias guardadas: quedan las iniciales */ }

function anotar() {
  const p = elegir.elements.practica.value;
  $('nota-practica').textContent = RESPIRACIONES[p]?.nota
    ?? (GUIAS[p] ? 'Diez pasos escritos, sin prisa. Lee, cierra los ojos y vuelve a mirar cuando quieras.' : 'Una campana al empezar y otra al terminar.');
}
elegir.addEventListener('change', () => {
  anotar();
  try { localStorage.setItem('sereno-gustos', JSON.stringify(Object.fromEntries(new FormData(elegir)))); } catch { /* no es esencial */ }
});
anotar();

// Los <select> siguen guardando el valor; encima va una hoja propia, porque la lista del sistema no admite estilos.
const hoja = $('hoja');
const deLista = (o) => mayuscula(o.text);
for (const s of elegir.querySelectorAll('select')) {
  const boton = Object.assign(document.createElement('button'), { type: 'button', className: 'opcion' });
  boton.setAttribute('aria-haspopup', 'dialog');
  const poner = () => {
    boton.textContent = s.selectedOptions[0].text;
    boton.setAttribute('aria-label', `${s.getAttribute('aria-label')}: ${boton.textContent}`);
  };
  s.addEventListener('change', poner);
  poner();
  s.hidden = true;
  s.after(boton);
  boton.addEventListener('click', () => {
    $('hoja-titulo').textContent = s.dataset.titulo;
    const grupos = s.querySelectorAll('optgroup');
    $('opciones').replaceChildren(...(grupos.length ? [...grupos] : [s]).map((g) => {
      const caja = document.createElement('div');
      caja.className = 'lista';
      caja.append(...[...g.querySelectorAll('option')].map((o) => {
        const fila = Object.assign(document.createElement('button'), { type: 'button', textContent: deLista(o) });
        fila.setAttribute('aria-pressed', o.selected);
        fila.addEventListener('click', () => {
          s.value = o.value;
          s.dispatchEvent(new Event('change', { bubbles: true }));
          hoja.close();
        });
        return fila;
      }));
      if (!g.label) return caja;
      const grupo = document.createElement('section');
      const titulo = Object.assign(document.createElement('h3'), { textContent: g.label });
      grupo.append(titulo, caja);
      return grupo;
    }));
    boton.focus({ focusVisible: false }); // Safari no enfoca al tocar; así el foco vuelve aquí al cerrar
    hoja.showModal();
    const actual = hoja.querySelector('[aria-pressed="true"]');
    actual.focus({ focusVisible: false });
  });
}
$('hoja-cerrar').addEventListener('click', () => hoja.close());
hoja.addEventListener('click', (e) => { if (e.target === hoja) hoja.close(); }); // toque fuera de la hoja

// Arrastrar el encabezado hacia abajo la cierra, como en iOS.
const asa = hoja.querySelector('header');
let desde = null;
asa.addEventListener('pointerdown', (e) => {
  if (e.target.closest('button')) return;
  desde = e.clientY;
  asa.setPointerCapture(e.pointerId);
  hoja.style.transition = 'none';
});
asa.addEventListener('pointermove', (e) => {
  if (desde !== null) hoja.style.translate = `0 ${Math.max(0, e.clientY - desde)}px`;
});
for (const tipo of ['pointerup', 'pointercancel']) asa.addEventListener(tipo, (e) => {
  if (desde === null) return;
  const cerrar = tipo === 'pointerup' && e.clientY - desde > 90;
  desde = null;
  hoja.style.transition = hoja.style.translate = '';
  if (cerrar) hoja.close();
});

function verMeditar() {
  const h = new Date().getHours();
  $('saludo').textContent = h >= 5 && h < 12 ? 'Buenos días' : h >= 12 && h < 19 ? 'Buenas tardes' : 'Buenas noches';
  const l = luna();
  pintarLunaHoy(l.luz, l.menguante);
  $('fase-hoy').textContent = l.nombre;
}

// ---------- Sonido ----------
let audio;
const sonidos = {};
function cargar(nombre) {
  sonidos[nombre] ??= fetch(`sonidos/${nombre}.m4a`)
    .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))
    .then((b) => audio.decodeAudioData(b))
    .catch((e) => { delete sonidos[nombre]; throw e; });
  return sonidos[nombre];
}
/** Funde el final con el inicio para que el bucle no se note. */
function enBucle(buf) {
  const cruce = Math.floor(buf.sampleRate * 2);
  const largo = buf.length - cruce;
  const sal = audio.createBuffer(buf.numberOfChannels, largo, buf.sampleRate);
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const de = buf.getChannelData(c);
    const a = sal.getChannelData(c);
    a.set(de.subarray(0, largo));
    for (let i = 0; i < cruce; i++) {
      const x = (i / cruce) * Math.PI / 2;
      a[i] = de[i] * Math.sin(x) + de[largo + i] * Math.cos(x);
    }
  }
  return sal;
}
async function campana() {
  try {
    const f = audio.createBufferSource();
    f.buffer = await cargar('cuenco');
    const g = audio.createGain();
    g.gain.value = 0.5;
    f.connect(g).connect(audio.destination);
    f.start();
  } catch { /* sin sonido la sesión sigue igual */ }
}
async function ambiente(nombre, sesionDe) {
  try {
    const buf = enBucle(await cargar(nombre));
    if (sesion !== sesionDe || sesionDe.fin) return; // terminó mientras cargaba
    const f = audio.createBufferSource();
    f.buffer = buf;
    f.loop = true;
    const g = audio.createGain();
    g.gain.setValueAtTime(0, audio.currentTime);
    g.gain.linearRampToValueAtTime(0.7, audio.currentTime + 4);
    f.connect(g).connect(audio.destination);
    f.start();
    sesionDe.callar = () => {
      g.gain.cancelScheduledValues(audio.currentTime);
      g.gain.setValueAtTime(g.gain.value, audio.currentTime);
      g.gain.linearRampToValueAtTime(0, audio.currentTime + 4);
      f.stop(audio.currentTime + 4);
    };
  } catch {
    if (sesion === sesionDe) $('reloj').title = 'No se pudo cargar el sonido';
  }
}

// ---------- Sesión ----------
const PREPARACION = 5;
const dialogo = $('sesion');
let sesion = null;
let vigilia = null;

async function noDormir() {
  try { vigilia = await navigator.wakeLock?.request('screen'); } catch { /* batería baja o sin soporte */ }
}

elegir.addEventListener('submit', (e) => {
  e.preventDefault();
  const { practica, minutos, sonido } = Object.fromEntries(new FormData(elegir));
  const patron = RESPIRACIONES[practica]?.patron;
  const ciclo = patron?.reduce((a, b) => a + b) ?? 1;
  sesion = {
    patron,
    guia: GUIAS[practica],
    total: Math.ceil((minutos * 60) / ciclo) * ciclo, // termina siempre al final de una exhalación
    inicio: Date.now() + PREPARACION * 1000,
    pausa: 0,
    fin: false,
  };
  // En iPhone, sin esto el interruptor de silencio apaga también la campana y la lluvia.
  if (navigator.audioSession) navigator.audioSession.type = 'playback';
  audio ??= new AudioContext();
  audio.resume();
  cargar('cuenco').catch(() => {});
  if (sonido) ambiente(sonido, sesion);
  noDormir();
  $('cuenta').setAttribute('aria-hidden', String(!!patron)); // contar segundos en voz alta estorbaría
  $('durante').hidden = false;
  $('despues').hidden = true;
  $('pausa').textContent = 'Pausar';
  dialogo.showModal();
  sesion.reloj = setInterval(avanzar, 500); // sigue contando aunque la pantalla no dibuje
  requestAnimationFrame(cuadro);
});

const decir = (id, t) => { if ($(id).textContent !== t) $(id).textContent = t; };
const susurrar = (id, t) => {
  if ($(id).textContent === t) return;
  decir(id, t);
  if (!calmado.matches) $(id).animate({ opacity: [0, 1] }, 1200);
};
const transcurrido = () => ((sesion.pausa || Date.now()) - sesion.inicio) / 1000;

function cuadro() {
  if (!sesion || sesion.fin) return;
  avanzar();
  requestAnimationFrame(cuadro);
}

function avanzar() {
  if (!sesion || sesion.fin) return;
  const { patron, guia, total } = sesion;
  const t = transcurrido();
  if (t >= total) return acabar();

  const falta = Math.ceil(total - Math.max(t, 0));
  decir('reloj', `${Math.floor(falta / 60)}:${String(falta % 60).padStart(2, '0')}`);
  let luz = Math.max(t, 0) / total;
  let escala = 1;
  if (t < 0) {
    decir('paso', 'Ponte en una postura cómoda');
    decir('cuenta', '');
    if (patron) escala = 0.78;
  } else {
    if (!sesion.sono) { sesion.sono = true; campana(); }
    if (patron) {
      const r = respiro(patron, t);
      luz = r.luz;
      escala = 0.78 + 0.22 * luz;
      decir('paso', r.fase);
      decir('cuenta', String(r.faltan));
    } else {
      const i = guia ? luz * guia.length : 0;
      const [frase, detalle] = guia?.[Math.floor(i)] ?? ['', ''];
      susurrar('paso', frase);
      // La ayuda llega a los 8 s; en sesiones de 1 minuto no aparece, porque no daría tiempo a leerla.
      susurrar('cuenta', guia && ((i % 1) * total) / guia.length >= 8 ? detalle : '');
    }
  }
  pintarLunaSesion(0.03 + 0.97 * luz);
  $('luna-sesion').style.transform = calmado.matches ? '' : `scale(${escala})`;
}

/** Cierra la sesión; se registra si duró al menos un minuto. */
function acabar() {
  const min = Math.floor(Math.min(transcurrido(), sesion.total) / 60);
  const completa = transcurrido() >= sesion.total;
  sesion.fin = true;
  clearInterval(sesion.reloj);
  audio.resume();
  sesion.callar?.();
  vigilia?.release().catch(() => {});
  vigilia = null;
  if (completa) campana();
  if (min < 1) return dialogo.close();

  datos.sesiones.push({ t: Date.now(), dia: hoy(), min });
  const ok = guardar();
  pintarLunaSesion(1);
  $('luna-sesion').style.transform = '';
  $('cuenta').setAttribute('aria-hidden', 'false');
  decir('reloj', '');
  decir('paso', completa ? 'Quédate un momento más si quieres' : 'Hasta aquí está bien');
  decir('cuenta', ok ? `Meditaste ${plural(min, 'minuto', 'minutos')}` : 'No se pudo guardar la sesión: el teléfono no tiene espacio.');
  $('durante').hidden = true;
  $('despues').hidden = false;
  $('a-escribir').focus({ focusVisible: false });
}

$('pausa').addEventListener('click', () => {
  if (sesion.pausa) {
    sesion.inicio += Date.now() - sesion.pausa;
    sesion.pausa = 0;
    audio.resume();
  } else {
    sesion.pausa = Date.now();
    audio.suspend();
  }
  $('pausa').textContent = sesion.pausa ? 'Seguir' : 'Pausar';
});
$('terminar').addEventListener('click', acabar);
$('volver').addEventListener('click', () => dialogo.close());
$('a-escribir').addEventListener('click', () => dialogo.close());
dialogo.addEventListener('cancel', (e) => { // Escape o gesto "atrás"
  if (sesion.fin) return;
  e.preventDefault();
  acabar();
});
dialogo.addEventListener('close', () => {
  if (!sesion.fin) acabar(); // el navegador puede cerrar sin pasar por "cancel"
});

// ---------- Diario ----------
const agradecer = [...document.querySelectorAll('.gracias input')];
let diaAbierto = null;
let diaEraHoy = true;

$('animos').append(...[1, 2, 3, 4, 5].map((n) => {
  const label = document.createElement('label');
  const radio = Object.assign(document.createElement('input'), { type: 'radio', name: 'animo', value: n });
  label.append(radio, lunitaSVG(LUCES[n]), ANIMOS[n]);
  return label;
}));

$('factores-lista').append(...Object.entries(FACTORES).map(([f, { nombre }]) => {
  const label = document.createElement('label');
  label.append(Object.assign(document.createElement('input'), { type: 'checkbox', name: 'factor', value: f }), nombre);
  return label;
}));

const factores = () => [...document.querySelectorAll('#factores :checked')].map((c) => c.value);
const animo = () => Number($('entrada').elements.animo.value);
const preguntas = () => preguntasPara({ animo: animo(), factores: factores(), entradas: datos.entradas, k: diaAbierto });
let elegida = ''; // pregunta traída del perfil: no cambia al marcar ánimo o factores

/** Ajusta lo que depende del ánimo, los factores y lo escrito. */
function adaptar() {
  const a = animo();
  const texto = $('respuesta').value;
  $('factores').hidden = !a;
  $('factores-titulo').textContent = a >= 4 ? '¿Qué lo está haciendo bueno?' : a === 3 ? '¿Qué está influyendo?' : '¿Qué lo está haciendo pesado?';
  $('otra').hidden = Boolean(texto);
  $('hondo').hidden = texto.trim().length < 60 || HONDO.every((p) => texto.includes(p));
  crecer();
}

function agregarPregunta(p) {
  const r = $('respuesta');
  if (!r.value.includes(p)) {
    r.value = `${r.value.trimEnd()}\n\n— ${p}\n`;
    r.dispatchEvent(new Event('input', { bubbles: true }));
  }
  r.focus();
  r.setSelectionRange(r.value.length, r.value.length);
}

function crecer() { // para navegadores sin field-sizing
  const a = $('respuesta');
  if (CSS.supports('field-sizing', 'content')) return;
  a.style.height = 'auto';
  a.style.height = `${a.scrollHeight}px`;
}

function verDiario(k) {
  diaAbierto = k;
  diaEraHoy = k === hoy();
  const e = datos.entradas[k];
  $('dia-titulo').textContent = mayuscula(formato(k, { weekday: 'long', day: 'numeric', month: 'long' }));
  $('respuesta').value = e?.respuesta ?? '';
  const ideas = GRACIAS[Math.round(fecha(k) / 864e5) % GRACIAS.length];
  agradecer.forEach((c, i) => {
    c.value = e?.gracias[i] ?? '';
    c.placeholder = ideas[i];
    c.setAttribute('aria-label', ideas[i]);
  });
  for (const r of $('entrada').elements.animo) r.checked = Number(r.value) === e?.animo;
  for (const c of $('entrada').elements.factor) c.checked = Boolean(e?.factores.includes(c.value));
  $('pregunta').textContent = (e?.respuesta && e.pregunta) || elegida || preguntas()[0];
  $('estado').textContent = '';
  adaptar();
}

$('entrada').addEventListener('input', (ev) => {
  if (['animo', 'factor'].includes(ev.target.name) && !$('respuesta').value && !elegida) $('pregunta').textContent = preguntas()[0];
  const e = {
    animo: animo(),
    factores: factores(),
    pregunta: $('pregunta').textContent,
    respuesta: $('respuesta').value,
    gracias: agradecer.map((c) => c.value),
    t: Date.now(),
  };
  if (vacia(e)) delete datos.entradas[diaAbierto];
  else datos.entradas[diaAbierto] = e;
  decir('estado', guardar() ? 'Guardado en este teléfono' : 'No se pudo guardar: el teléfono no tiene espacio. Copia tu texto antes de salir.');
  adaptar();
});
$('entrada').addEventListener('submit', (e) => e.preventDefault());
agradecer.forEach((c, i) => c.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') (agradecer[i + 1] ?? c)[agradecer[i + 1] ? 'focus' : 'blur']();
}));
$('otra').addEventListener('click', () => {
  elegida = '';
  const lista = preguntas();
  $('pregunta').textContent = lista[(lista.indexOf($('pregunta').textContent) + 1) % lista.length];
});
$('hondo').addEventListener('click', () => {
  const n = Math.round(fecha(diaAbierto) / 864e5);
  const p = HONDO.map((_, i) => HONDO[(i + n) % HONDO.length]).find((x) => !$('respuesta').value.includes(x));
  if (p) agregarPregunta(p);
});

// ---------- Perfil ----------
function verPerfil() {
  const { dias, cuidado, observaciones, palabras } = perfil(datos.entradas, datos.sesiones, hoy());
  $('perfil-resumen').textContent = dias < MINIMO
    ? `Llevas ${dias} de ${MINIMO} días con ánimo marcado. Con ${MINIMO} empieza a dibujarse, y mejora mientras más días tenga.`
    : observaciones.length ? `Lo que se repite en tus ${dias} días.`
      : `Con ${dias} días todavía no hay nada que se repita con claridad. Marca también qué influye en cada día.`;
  $('cuidado').hidden = !cuidado;
  $('observaciones').replaceChildren(...observaciones.map((o) => {
    const crear = (tipo, textContent, className = '') => Object.assign(document.createElement(tipo), { textContent, className });
    const tarjeta = crear('article', '', 'observacion');
    const boton = crear('button', 'Escribir sobre esto', 'enlace');
    boton.type = 'button';
    boton.addEventListener('click', () => {
      elegida = o.pregunta;
      location.hash = '#diario';
    });
    tarjeta.append(crear('h2', o.titulo), crear('p', o.texto, 'nota'), crear('p', o.pregunta, 'cuestion'), boton);
    return tarjeta;
  }));
  $('palabras').hidden = !palabras.length;
  $('palabras').querySelector('ul').replaceChildren(...palabras.map(({ p, n }) => {
    const li = document.createElement('li');
    li.append(p, Object.assign(document.createElement('span'), { textContent: plural(n, 'día', 'días') }));
    return li;
  }));
}

// ---------- Recordatorio ----------
// El teléfono crea las llaves; el envío lo hace cada noche .github/workflows/recordatorio.yml.
const AVISO = 'sereno-recordatorio';
const suscripcion = async () => (await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription();

async function verAviso() {
  const puede = 'Notification' in window && 'PushManager' in window;
  const activo = puede && Notification.permission === 'granted' && Boolean(localStorage.getItem(AVISO)) && Boolean(await suscripcion());
  $('aviso-texto').textContent = activo ? 'Este teléfono ya puede recibir avisos. Para que llegue uno cada noche, cerca de las 9, haz esto una sola vez:'
    : !puede ? 'Para recibir avisos, abre Sereno desde su icono en la pantalla de inicio.'
      : Notification.permission === 'denied' ? 'Los avisos están bloqueados. Actívalos en Ajustes > Notificaciones > Sereno y vuelve aquí.'
        : 'Un aviso cada noche, cerca de las 9, para que escribas un momento.';
  $('aviso-activar').hidden = activo || !puede || Notification.permission === 'denied';
  for (const id of ['aviso-pasos', 'aviso-copiar', 'aviso-github', 'aviso-quitar']) $(id).hidden = !activo;
}

$('aviso-activar').addEventListener('click', async () => {
  const boton = $('aviso-activar');
  boton.disabled = true;
  try {
    // Va primero: el iPhone solo muestra el permiso como respuesta directa al toque.
    if (await Notification.requestPermission() !== 'granted') return;
    const reg = await navigator.serviceWorker.ready;
    await (await reg.pushManager.getSubscription())?.unsubscribe();
    const par = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: await crypto.subtle.exportKey('raw', par.publicKey),
    });
    const { kty, crv, x, y, d } = await crypto.subtle.exportKey('jwk', par.privateKey);
    localStorage.setItem(AVISO, JSON.stringify({ endpoint: sub.endpoint, llave: { kty, crv, x, y, d } }));
    await reg.showNotification('Sereno', { body: 'Así se verá tu recordatorio.', icon: 'iconos/luna-192.png', tag: 'sereno' });
    $('aviso-estado').textContent = '';
  } catch {
    $('aviso-estado').textContent = 'No se pudo activar. Revisa tu conexión e inténtalo otra vez.';
  } finally {
    boton.disabled = false;
    verAviso();
  }
});
$('aviso-copiar').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(localStorage.getItem(AVISO));
    $('aviso-estado').textContent = 'Código copiado.';
  } catch {
    $('aviso-estado').textContent = 'No se pudo copiar. Inténtalo otra vez.';
  }
});
$('aviso-quitar').addEventListener('click', async () => {
  try {
    await (await suscripcion())?.unsubscribe();
    localStorage.removeItem(AVISO);
    $('aviso-estado').textContent = 'Recordatorio desactivado. Borra también el secreto RECORDATORIO en GitHub.';
  } catch {
    $('aviso-estado').textContent = 'No se pudo desactivar. Inténtalo otra vez.';
  }
  verAviso();
});
navigator.serviceWorker?.addEventListener('message', (e) => {
  if (e.data === 'diario' && (!sesion || sesion.fin)) location.hash = '#diario';
});

// ---------- Historial ----------
let mes = null;

function verHistorial() {
  const h = hoy();
  mes ??= h.slice(0, 7);
  const activos = new Set([...Object.keys(datos.entradas), ...datos.sesiones.map((s) => s.dia)]);
  const n = racha(activos, h);
  $('racha').textContent = n ? plural(n, 'día seguido', 'días seguidos') : 'Hoy es un buen día para empezar';
  const min = datos.sesiones.filter((s) => s.dia.startsWith(h.slice(0, 7))).reduce((a, s) => a + s.min, 0);
  $('resumen').textContent = `Este mes meditaste ${plural(min, 'minuto', 'minutos')}.`;
  verMes(h, activos);
  verAnimo(h);
  verAviso();
}

function verMes(h, activos) {
  const primero = `${mes}-01`;
  $('mes-titulo').textContent = mayuscula(formato(primero, { month: 'long', year: 'numeric' }));
  $('mes-despues').disabled = mes >= h.slice(0, 7);
  const celdas = Array.from({ length: (fecha(primero).getDay() + 6) % 7 }, () => document.createElement('span'));
  for (let k = primero; k.startsWith(mes); k = mover(k, 1)) {
    const futuro = k > h;
    const animo = datos.entradas[k]?.animo;
    const c = document.createElement(futuro ? 'span' : 'a');
    c.append(String(Number(k.slice(8))));
    if (futuro) c.className = 'futuro';
    else {
      c.href = `#diario/${k}`;
      const que = animo ? ANIMOS[animo] : activos.has(k) ? 'con actividad' : 'sin registro';
      c.setAttribute('aria-label', `${formato(k, { day: 'numeric', month: 'long' })}, ${que}`);
      if (animo) c.prepend(lunitaSVG(LUCES[animo]));
      else c.prepend(svg('svg', { viewBox: '-13 -13 26 26', 'aria-hidden': true },
        svg('circle', { r: activos.has(k) ? 4 : 1.5, fill: '#b0bdd0' })));
      if (k === h) c.setAttribute('aria-current', 'date');
    }
    if (futuro) c.prepend(svg('svg', { viewBox: '-13 -13 26 26', 'aria-hidden': true }));
    celdas.push(c);
  }
  $('calendario').replaceChildren(...celdas);
}

function cambiarMes(n) {
  const f = fecha(`${mes}-01`);
  f.setMonth(f.getMonth() + n);
  mes = clave(f).slice(0, 7);
  verHistorial();
}
$('mes-antes').addEventListener('click', () => cambiarMes(-1));
$('mes-despues').addEventListener('click', () => cambiarMes(1));

function verAnimo(h) {
  const W = 320, IZQ = 62, X = (i) => IZQ + 8 + (i * (W - IZQ - 16)) / 29, Y = (a) => 136 - a * 24;
  const puntos = [];
  for (let i = 0; i < 30; i++) {
    const k = mover(h, i - 29);
    const a = datos.entradas[k]?.animo;
    if (a) puntos.push({ i, k, a });
  }
  $('grafico').replaceChildren();
  if (puntos.length < 2) {
    $('animo-detalle').textContent = 'Marca tu ánimo al menos dos días y aquí verás cómo cambia.';
    return;
  }
  const detalle = (p) => {
    $('animo-detalle').textContent = `${mayuscula(formato(p.k, { weekday: 'long', day: 'numeric', month: 'long' }))}: ${ANIMOS[p.a].toLowerCase()}`;
  };
  // La línea se corta donde falta un día, para no inventar datos.
  const d = puntos.map((p, j) => `${j && puntos[j - 1].i === p.i - 1 ? 'L' : 'M'}${X(p.i)},${Y(p.a)}`).join('');
  const texto = (x, y, ancla, t) => svg('text', { x, y, 'text-anchor': ancla }, t);
  const g = svg('svg', { viewBox: `0 0 ${W} 146`, role: 'img', 'aria-label': `Ánimo de los últimos 30 días, ${puntos.length} registros. El detalle por día está en el calendario.` },
    ...[1, 3, 5].flatMap((a) => [
      svg('line', { class: 'guia', x1: IZQ, x2: W, y1: Y(a), y2: Y(a) }),
      texto(0, Y(a) + 4, 'start', ANIMOS[a]),
    ]),
    texto(IZQ, 142, 'start', 'Hace 30 días'), texto(W, 142, 'end', 'Hoy'),
    svg('path', { class: 'linea', d }),
    ...puntos.map((p) => svg('g', { transform: `translate(${X(p.i)} ${Y(p.a)})` }, ...lunita(LUCES[p.a], 5))));
  const mirar = (e) => {
    const r = g.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    detalle(puntos.reduce((m, p) => (Math.abs(X(p.i) - x) < Math.abs(X(m.i) - x) ? p : m)));
  };
  g.addEventListener('pointermove', mirar);
  g.addEventListener('pointerdown', mirar);
  detalle(puntos.at(-1));
  $('grafico').append(g);
}

// ---------- Respaldo ----------
$('exportar').addEventListener('click', async () => {
  const archivo = new File([JSON.stringify(datos, null, 1)], `sereno-${hoy()}.json`, { type: 'application/json' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [archivo] })) {
    try {
      await navigator.share({ files: [archivo] });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(archivo);
  Object.assign(document.createElement('a'), { href: url, download: archivo.name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
});
$('importar').addEventListener('change', async (e) => {
  const [archivo] = e.target.files;
  e.target.value = '';
  if (!archivo) return;
  let copia;
  try {
    copia = validar(JSON.parse(await archivo.text()));
  } catch {
    $('respaldo-estado').textContent = 'Ese archivo no es una copia de Sereno. Tu diario sigue igual.';
    return;
  }
  const antes = datos;
  datos = mezclar(datos, copia);
  if (!guardar()) {
    datos = antes;
    $('respaldo-estado').textContent = 'No hay espacio para restaurar la copia. Tu diario sigue igual.';
    return;
  }
  verHistorial();
  $('respaldo-estado').textContent = `Copia restaurada: ${plural(Object.keys(copia.entradas).length, 'entrada', 'entradas')}.`;
});

// ---------- Navegación ----------
function navegar() {
  const [ruta, k] = location.hash.slice(1).split('/');
  const vista = ['diario', 'historial', 'perfil'].includes(ruta) ? ruta : 'meditar';
  const sale = document.querySelector('main > section:not([hidden])');
  sale.style.setProperty('--y', `${sale.offsetTop - scrollY}px`); // se disuelve donde estaba
  for (const s of document.querySelectorAll('main > section')) s.hidden = s.id !== vista;
  for (const a of document.querySelectorAll('nav a')) {
    if (a.hash === `#${vista}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  if (vista === 'meditar') verMeditar();
  if (vista === 'diario') verDiario(/^\d{4}-\d\d-\d\d$/.test(k) && !isNaN(fecha(k)) && k <= hoy() ? k : hoy());
  if (vista === 'historial') verHistorial();
  if (vista === 'perfil') verPerfil();
  if (vista !== 'diario') elegida = '';
}
addEventListener('hashchange', () => {
  navegar();
  scrollTo(0, 0);
  if (!elegida) return;
  if (datos.entradas[diaAbierto]?.respuesta) {
    agregarPregunta(elegida);
    elegida = '';
  } else $('respuesta').focus();
  $('respuesta').scrollIntoView({ block: 'center' });
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (sesion && !sesion.fin) noDormir();
  else if (!diaAbierto || (diaEraHoy && diaAbierto !== hoy())) navegar(); // la app quedó abierta y cambió el día
});
navegar();

navigator.serviceWorker?.register('sw.js').catch(() => {});
