import test from 'node:test';
import assert from 'node:assert/strict';
import { hoy, mover, racha, respiro, luna, validar, mezclar } from './logic.js';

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
