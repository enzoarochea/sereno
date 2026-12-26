import test from 'node:test';
import assert from 'node:assert/strict';
import { hoy, mover, racha, respiro, luna, validar, mezclar } from './logic.js';
import { FACTORES, PREGUNTAS, HONDO, GRACIAS, GUIAS } from './contenido.js';
import { preguntasPara, perfil } from './perfil.js';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { verify, createPublicKey, generateKeyPairSync } from 'node:crypto';

test('el día cambia a las 4 a. m.', () => {
  assert.equal(hoy(new Date(2027, 0, 1, 1, 30)), '2026-12-31');
  assert.equal(hoy(new Date(2027, 0, 1, 4, 0)), '2027-01-01');
  assert.equal(mover('2028-02-28', 1), '2028-02-29');
});

test('la racha sigue viva si hoy aún no hay nada', () => {
  const d = new Set(['2026-12-20', '2026-12-22', '2026-12-23']);
  assert.equal(racha(d, '2026-12-23'), 2);
  assert.equal(racha(d, '2026-12-24'), 2);
  assert.equal(racha(d, '2026-12-25'), 0);
});

test('la respiración recorre sus fases y omite las de 0 s', () => {
  const p = [4, 0, 6, 0];
  assert.deepEqual(respiro(p, 0), { fase: 'Inhala', faltan: 4, luz: 0 });
  assert.deepEqual(respiro(p, 4), { fase: 'Exhala', faltan: 6, luz: 1 });
  assert.equal(respiro(p, 10).fase, 'Inhala');
  assert.equal(respiro([4, 7, 8, 0], 5).fase, 'Sostén');
  assert.equal(respiro([4, 4, 4, 4], 15.5).fase, 'Descansa');
});

test('la luna coincide con fases conocidas', () => {
  assert.equal(luna(new Date(Date.UTC(2024, 3, 8, 18, 20))).nombre, 'Luna nueva'); // eclipse solar
  assert.equal(luna(new Date(Date.UTC(2025, 2, 14, 6, 55))).nombre, 'Luna llena'); // eclipse lunar
});

test('un respaldo ajeno se rechaza y uno viejo no pisa lo nuevo', () => {
  assert.throws(() => validar({ entradas: {} }));
  assert.throws(() => validar(null));
  const e = (respuesta, t) => ({ animo: 9, respuesta, t });
  const copia = (entradas, sesiones = []) => validar({ app: 'sereno', entradas, sesiones });
  const actual = copia({ '2026-12-23': e('nuevo', 2), basura: e('x', 1) }, [{ t: 1, min: 5, dia: '2026-12-23' }]);
  assert.deepEqual(Object.keys(actual.entradas), ['2026-12-23']);
  assert.equal(actual.entradas['2026-12-23'].animo, 0);
  const r = mezclar(actual, copia({ '2026-12-23': e('viejo', 1), '2026-12-22': e('ayer', 1) }, actual.sesiones));
  assert.equal(r.entradas['2026-12-23'].respuesta, 'nuevo');
  assert.equal(r.entradas['2026-12-22'].respuesta, 'ayer');
  assert.equal(r.sesiones.length, 1);
});

const ent = (animo, factores = [], respuesta = '', pregunta = '') => ({ animo, factores, respuesta, pregunta, gracias: ['', '', ''], t: 1 });
const K = '2026-12-24';

test('una copia vieja sin factores sigue sirviendo, y se descartan factores raros', () => {
  const { gracias, ...vieja } = ent(4);
  delete vieja.factores;
  const d = validar({ app: 'sereno', entradas: { [K]: vieja, '2026-12-23': ent(2, ['dormir', 'dormir', 7, '<b>']) }, sesiones: [] });
  assert.deepEqual(d.entradas[K].factores, []);
  assert.deepEqual(d.entradas['2026-12-23'].factores, ['dormir']);
});

test('no hay preguntas repetidas en todo el contenido', () => {
  const todas = [...Object.values(FACTORES).flatMap((f) => [...f.mal, ...f.bien]), ...Object.values(PREGUNTAS).flat(), ...HONDO, ...GRACIAS.flat()];
  assert.equal(new Set(todas).size, todas.length);
});

test('los textos caben en la pantalla del teléfono', () => {
  const preguntas = [...Object.values(FACTORES).flatMap((f) => [...f.mal, ...f.bien]), ...Object.values(PREGUNTAS).flat(), ...HONDO];
  assert.deepEqual(preguntas.filter((p) => p.length > 115), []);
  assert.deepEqual(GRACIAS.flat().filter((g) => g.length > 34), []);
  for (const pasos of Object.values(GUIAS)) {
    assert.equal(pasos.length, 10); // la app anuncia diez pasos
    assert.deepEqual(pasos.filter((p) => p.length !== 2 || p[0].length > 66 || p[1].length > 66), []);
  }
});

test('las preguntas siguen al ánimo y a los factores, y las respondidas van al final', () => {
  for (let animo = 0; animo <= 5; animo++) for (const k of [K, mover(K, 1), mover(K, 2)]) {
    const l = preguntasPara({ animo, factores: ['dinero', 'constructor'], entradas: {}, k });
    assert.ok(l.length >= 4 && l.every((p) => typeof p === 'string' && p));
    if (animo) assert.ok(FACTORES.dinero[animo >= 4 ? 'bien' : 'mal'].includes(l[0]));
  }
  const [p] = preguntasPara({ animo: 2, factores: ['dinero'], entradas: {}, k: K });
  const l = preguntasPara({ animo: 2, factores: ['dinero'], entradas: { [mover(K, -1)]: ent(2, [], 'algo', p) }, k: K });
  assert.equal(l.at(-1), p);
});

test('las preguntas personales citan un texto viejo y avisan de lo que se repite', () => {
  const entradas = { [mover(K, -10)]: ent(2, ['dinero'], 'Hoy no pude dejar de pensar en la renta. Otra cosa.'), [mover(K, -3)]: ent(1, ['dinero']) };
  const l = preguntasPara({ animo: 2, factores: ['dinero'], entradas, k: K }).join('\n');
  assert.match(l, /14 de diciembre escribiste: «Hoy no pude dejar de pensar en la renta»/);
  assert.match(l, /tercera vez/);
});

test('el perfil calla con pocos datos y luego encuentra lo que pesa y lo que levanta', () => {
  const pocos = Object.fromEntries([1, 2, 3, 4].map((i) => [mover(K, -i), ent(1, ['dinero'])]));
  assert.deepEqual(perfil(pocos, [], K).observaciones, []);
  const entradas = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [mover(K, -i),
    i % 2 ? ent(2, ['dinero'], 'Tengo que pagar la renta.\n\n— ¿Pregunta siempre añadida?\n') : ent(5, ['amigos'], 'Cené con Marta.')]));
  const r = perfil(entradas, [], K);
  const titulos = r.observaciones.map((o) => o.titulo).join('|');
  assert.match(titulos, new RegExp(`Te pesa: ${FACTORES.dinero.nombre}`));
  assert.match(titulos, new RegExp(`Te levanta: ${FACTORES.amigos.nombre}`));
  assert.match(titulos, /exigencia/);
  assert.doesNotMatch(titulos, /sin salida/); // «siempre» solo está en la pregunta de la app
  assert.ok(r.palabras.some((x) => x.p === 'renta' && x.n === 6));
  assert.equal(r.cuidado, false);
  const malos = Object.fromEntries([0, 1, 2, 3, 4].map((i) => [mover(K, -i), ent(1)]));
  assert.equal(perfil(malos, [], K).cuidado, true);
});

test('el recordatorio va firmado como pide Web Push y falla si el servicio lo rechaza', async () => {
  const llave = generateKeyPairSync('ec', { namedCurve: 'P-256' }).privateKey.export({ format: 'jwk' });
  let visto, estado = 201;
  const s = createServer((q, r) => { visto = q; r.writeHead(estado).end(); });
  await new Promise((ok) => s.listen(0, '127.0.0.1', ok));
  const origen = `http://127.0.0.1:${s.address().port}`;
  const enviar = (RECORDATORIO) => new Promise((ok) => execFile(process.execPath, ['.github/enviar.mjs'],
    { env: { ...process.env, RECORDATORIO } }, (e, out, err) => ok({ codigo: e?.code ?? 0, texto: out + err })));
  const secreto = JSON.stringify({ endpoint: `${origen}/abc`, llave });
  assert.equal((await enviar(secreto)).codigo, 0);
  const [, jwt, k] = visto.headers.authorization.match(/^vapid t=(\S+), k=(\S+)$/);
  const [h, c, firma] = jwt.split('.');
  const p = Buffer.from(k, 'base64url');
  const pub = createPublicKey({ format: 'jwk', key: { kty: 'EC', crv: 'P-256', x: p.subarray(1, 33).toString('base64url'), y: p.subarray(33).toString('base64url') } });
  assert.ok(verify('sha256', Buffer.from(`${h}.${c}`), { key: pub, dsaEncoding: 'ieee-p1363' }, Buffer.from(firma, 'base64url')));
  const datos = JSON.parse(Buffer.from(c, 'base64url'));
  assert.equal(datos.aud, origen);
  assert.ok(datos.exp - Date.now() / 1000 < 86400);
  assert.equal(visto.headers['content-length'], '0');
  estado = 410;
  const mal = await enviar(secreto);
  assert.equal(mal.codigo, 1);
  assert.ok(!mal.texto.includes('abc'));
  assert.equal((await enviar('')).codigo, 0);
  assert.equal((await enviar('{')).codigo, 1);
  s.close();
});
