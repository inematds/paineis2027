// Sobe a demonstração em portas próprias (4396 a 4399) e confere as telas. Precisa de ./paineis.sh preparar antes.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dadosCentral } from '../demo/dados-central.mjs';

const B = 4396, u = (n, p = '/') => `http://127.0.0.1:${B + n}${p}`;
let filho;
before(async () => {
  filho = spawn(process.execPath, ['demo/servidor.mjs'], { env: { ...process.env, PAINEIS_PORTA: String(B) }, stdio: ['ignore', 'ignore', 'inherit'] });
  for (let i = 0; i < 60; i++) {
    if (filho.exitCode !== null) throw new Error('a demonstração não subiu');
    if (await fetch(u(1, '/jarvis')).then((r) => r.ok, () => false)) return;
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('o Jarvis não respondeu em 15 s');
});
after(() => filho?.kill());

test('entrada e os três painéis respondem', async () => {
  for (const [n, p, trecho] of [[0, '/', 'Qual painel'], [1, '/jarvis', 'JARVIS'], [2, '/central', 'Central'], [3, '/', 'Mosaico']]) {
    const r = await fetch(u(n, p)); assert.equal(r.status, 200, p); assert.ok((await r.text()).includes(trecho), trecho);
  }
});
test('a entrada aponta para os três', async () => {
  const e = await (await fetch(u(0, '/estado'))).json();
  assert.deepEqual(Object.keys(e), ['jarvis', 'central', 'mosaico']);
  for (const x of Object.values(e)) assert.equal((await fetch(x.demo)).status, 200, x.demo);
});
test('Central e Mosaico recusam gravação', async () => {
  for (const [n, p] of [[2, '/api/motores/trocar'], [2, '/api/vagas'], [3, '/api/novo']]) assert.equal((await fetch(u(n, p), { method: 'POST', body: '{}' })).status, 403, p);
});
test('os dados da Central têm todo campo que a tela lê', async () => {
  const d = await (await fetch(u(2, '/api/painel/central'))).json(), html = readFileSync('.originais/openpcbotv3/src/painel/tela/central.html', 'utf8');
  const usados = [...new Set([...html.matchAll(/\bD\.([a-z_0-9]+)/g)].map((m) => m[1]))];
  assert.ok(usados.length > 20); assert.deepEqual(usados.filter((k) => !(k in d)), []);
});
test('rodadas inventadas ficam dentro do dia, a qualquer hora', () => {
  for (const h of [0, 5, 12, 23]) { const t = new Date(2026, 11, 26, h, 30).getTime() / 1000, zero = new Date(2026, 11, 26).getTime() / 1000; for (const r of dadosCentral(t).hoje) assert.ok(r.inicio >= zero && r.inicio <= t && (r.fim ?? t) <= t, `${h}h`); }
});
