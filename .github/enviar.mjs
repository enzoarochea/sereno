// Manda el recordatorio de la noche: un aviso push sin contenido (el texto lo pone sw.js).
import { createPrivateKey, sign } from 'node:crypto';

const secreto = process.env.RECORDATORIO;
if (!secreto) {
  console.log('Falta el secreto RECORDATORIO: no hay a quién avisar.');
  process.exit(0);
}
let endpoint, llave;
try {
  ({ endpoint, llave } = JSON.parse(secreto));
} catch {
  console.error('El secreto RECORDATORIO no es un código de Sereno. Cópialo otra vez desde la app.');
  process.exit(1);
}

const b64 = (x) => Buffer.from(x).toString('base64url');
const publica = b64(Buffer.concat([Buffer.from([4]), Buffer.from(llave.x, 'base64url'), Buffer.from(llave.y, 'base64url')]));
const datos = [{ typ: 'JWT', alg: 'ES256' }, {
  aud: new URL(endpoint).origin,
  exp: Math.floor(Date.now() / 1000) + 12 * 3600,
  sub: 'https://enzoarochea.github.io/sereno/',
}].map((x) => b64(JSON.stringify(x))).join('.');
const firma = sign('sha256', Buffer.from(datos), { key: createPrivateKey({ key: llave, format: 'jwk' }), dsaEncoding: 'ieee-p1363' });

const r = await fetch(endpoint, {
  method: 'POST',
  headers: { TTL: '14400', Authorization: `vapid t=${datos}.${b64(firma)}, k=${publica}` },
});
// El endpoint nunca se imprime: los registros de este repositorio son públicos.
if (r.ok) console.log('Recordatorio enviado.');
else {
  console.error([404, 410].includes(r.status)
    ? 'El teléfono ya no recibe avisos: desactiva y activa el recordatorio en Sereno, y cambia el secreto.'
    : `El servicio de avisos respondió ${r.status}.`);
  process.exitCode = 1;
}
