// Lógica pura: sin DOM ni almacenamiento, para poder probarla con `node --test`.

const dos = (n) => String(n).padStart(2, '0');
export const clave = (f) => `${f.getFullYear()}-${dos(f.getMonth() + 1)}-${dos(f.getDate())}`;
export const fecha = (k) => new Date(`${k}T12:00:00`);
export const mover = (k, dias) => {
  const f = fecha(k);
  f.setDate(f.getDate() + dias);
  return clave(f);
};
// Hasta las 4 a. m. sigue siendo "hoy": quien escribe antes de dormir no pierde el día.
export const hoy = (ahora = new Date()) =>
  ahora.getHours() < 4 ? mover(clave(ahora), -1) : clave(ahora);

export function racha(dias, hoyK) {
  let k = dias.has(hoyK) ? hoyK : mover(hoyK, -1);
  let n = 0;
  while (dias.has(k)) {
    n++;
    k = mover(k, -1);
  }
  return n;
}

const FASES = ['Inhala', 'Sostén', 'Exhala', 'Descansa'];
const suave = (x) => (1 - Math.cos(Math.PI * x)) / 2;

/** patron = segundos de [inhalar, sostener, exhalar, descansar]; luz va de 0 a 1. */
export function respiro(patron, seg) {
  let t = seg % patron.reduce((a, b) => a + b);
  let i = 0;
  while (t >= patron[i]) t -= patron[i++];
  const avance = t / patron[i];
  return {
    fase: FASES[i],
    faltan: Math.ceil(patron[i] - t),
    luz: [suave(avance), 1, 1 - suave(avance), 0][i],
  };
}

const MES_LUNAR = 29.530588853;
const LUNA_NUEVA = Date.UTC(2000, 0, 6, 18, 14);
// shortcut: fase media (error de unas horas) y luna vista desde el hemisferio norte; usar efemérides si importara.
export function luna(ahora = new Date()) {
  const dias = (ahora - LUNA_NUEVA) / 864e5;
  const p = (dias % MES_LUNAR) / MES_LUNAR;
  const nombres = ['Luna nueva', 'Luna creciente', 'Cuarto creciente', 'Gibosa creciente',
    'Luna llena', 'Gibosa menguante', 'Cuarto menguante', 'Luna menguante'];
  return {
    luz: (1 - Math.cos(2 * Math.PI * p)) / 2,
    menguante: p > 0.5,
    nombre: nombres[Math.round(p * 8) % 8],
  };
}

/** Contorno de la parte iluminada de una luna de radio r centrada en 0,0. */
export const contorno = (luz, r) =>
  `M0,${-r}A${r},${r} 0 0 1 0,${r}A${Math.abs(1 - 2 * luz) * r},${r} 0 0 ${luz < 0.5 ? 0 : 1} 0,${-r}Z`;

export const vacia = (e) => !e.animo && !e.factores.length && !e.respuesta.trim() && !e.gracias.some((g) => g.trim());

const esDia = (k) => /^\d{4}-\d\d-\d\d$/.test(k) && !isNaN(fecha(k));
const texto = (x) => (typeof x === 'string' ? x.slice(0, 20000) : '');

/** Limpia datos leídos del teléfono o de un respaldo; lanza un error si no son de Sereno. */
export function validar(d) {
  if (d?.app !== 'sereno' || typeof d.entradas !== 'object' || !d.entradas || !Array.isArray(d.sesiones))
    throw new Error('No es un respaldo de Sereno');
  const entradas = {};
  for (const [k, e] of Object.entries(d.entradas)) {
    if (!esDia(k) || !e) continue;
    entradas[k] = {
      animo: [1, 2, 3, 4, 5].includes(e.animo) ? e.animo : 0,
      factores: Array.isArray(e.factores) ? [...new Set(e.factores.filter((f) => /^[a-z]{1,20}$/.test(f)))].slice(0, 30) : [],
      pregunta: texto(e.pregunta),
      respuesta: texto(e.respuesta),
      gracias: [0, 1, 2].map((i) => texto(e.gracias?.[i])),
      t: Number(e.t) || 0,
    };
  }
  const sesiones = d.sesiones
    .filter((s) => s && Number.isFinite(s.t) && Number.isFinite(s.min) && s.min > 0 && esDia(s.dia))
    .map(({ t, min, dia }) => ({ t, min, dia }));
  return { app: 'sereno', entradas, sesiones };
}

/** Une dos copias: por día gana la entrada editada más tarde. */
export function mezclar(a, b) {
  const entradas = { ...a.entradas };
  for (const [k, e] of Object.entries(b.entradas))
    if (!entradas[k] || e.t > entradas[k].t) entradas[k] = e;
  const sesiones = [...new Map([...a.sesiones, ...b.sesiones].map((s) => [s.t, s])).values()];
  return { app: 'sereno', entradas, sesiones };
}
