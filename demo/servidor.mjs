// Abre os três painéis com dados INVENTADOS e a página de entrada. Só 127.0.0.1. As telas vêm dos repositórios originais
// (pasta .originais, criada pelo paineis.sh); aqui ficam só os dados de exemplo e a entrada.
import http from 'node:http';
import { createReadStream, existsSync, readFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dadosCentral } from './dados-central.mjs';
import { dadosMosaico, telaTerminal } from './dados-mosaico.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..'), O = join(RAIZ, '.originais');
const BASE = Number(process.env.PAINEIS_PORTA ?? 3296), P = { entrada: BASE, jarvis: BASE + 1, central: BASE + 2, mosaico: BASE + 3 };
const HTML = 'text/html; charset=utf-8', JS = 'application/json; charset=utf-8';
const manda = (r, cod, tipo, corpo) => { r.writeHead(cod, { 'Content-Type': tipo, 'Cache-Control': 'no-store' }); r.end(corpo); };
const caminho = (q) => new URL(q.url, 'http://x').pathname;
const liga = (srv, porta) => new Promise((ok, erro) => srv.once('error', erro).listen(porta, '127.0.0.1', ok));

// Endereços dos seus painéis de verdade: opcional, em paineis.json (fora do git).
function meus() {
  const arq = join(RAIZ, 'paineis.json');
  if (!existsSync(arq)) return {};
  try {
    const j = JSON.parse(readFileSync(arq, 'utf8'));
    return Object.fromEntries(['jarvis', 'central', 'mosaico'].filter((k) => /^https?:\/\//.test(j[k] ?? '')).map((k) => [k, j[k]]));
  } catch (e) { console.error('paineis.json não é um JSON válido:', e.message); return {}; }
}
const responde = (url) => fetch(url, { signal: AbortSignal.timeout(3000), redirect: 'manual' }).then((r) => r.status < 500, () => false);

const entrada = http.createServer(async (q, r) => {
  const p = caminho(q);
  if (p === '/') return manda(r, 200, HTML, readFileSync(join(RAIZ, 'demo/entrada.html')));
  if (p === '/estado') {
    const m = meus();
    return manda(r, 200, JS, JSON.stringify(Object.fromEntries(await Promise.all(['jarvis', 'central', 'mosaico'].map(async (k) => {
      const demo = `http://127.0.0.1:${P[k]}/${k === 'mosaico' ? '' : k}`;
      return [k, { demo, meu: m[k] ?? null, noAr: m[k] ? await responde(m[k]) : null }];
    })))));
  }
  manda(r, 404, 'text/plain', 'não achei');
});

const central = http.createServer((q, r) => {
  const p = caminho(q);
  if (q.method !== 'GET') return manda(r, 403, JS, JSON.stringify({ erro: 'Demonstração: nada é gravado.' }));
  if (p === '/' || p === '/central') return manda(r, 200, HTML, readFileSync(join(O, 'openpcbotv3/src/painel/tela/central.html')));
  if (p === '/api/painel/central') return manda(r, 200, JS, JSON.stringify(dadosCentral()));
  if (p === '/jarvis') { r.writeHead(302, { Location: `http://127.0.0.1:${P.jarvis}/jarvis` }); return r.end(); }
  manda(r, 404, JS, '{}');
});

const M = join(O, 'mosaico-terminais'), nm = 'node_modules/';
const ARQ = { '/': ['publico/index.html', HTML], '/app.js': ['publico/app.js', 'text/javascript'], '/arquivos.js': ['publico/arquivos.js', 'text/javascript'], '/estilo.css': ['publico/estilo.css', 'text/css'], '/icone.svg': ['publico/icone.svg', 'image/svg+xml'], '/v/xterm.js': [nm + '@xterm/xterm/lib/xterm.js', 'text/javascript'], '/v/fit.js': [nm + '@xterm/addon-fit/lib/addon-fit.js', 'text/javascript'], '/v/xterm.css': [nm + '@xterm/xterm/css/xterm.css', 'text/css'], '/v/sora.woff2': [nm + '@fontsource-variable/sora/files/sora-latin-wght-normal.woff2', 'font/woff2'], '/v/inter.woff2': [nm + '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'font/woff2'], '/v/mono.woff2': [nm + '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2', 'font/woff2'] };
const mosaico = http.createServer((q, r) => {
  const p = caminho(q), a = ARQ[p];
  if (q.method !== 'GET') return manda(r, 403, JS, JSON.stringify({ erro: 'Demonstração: nada é gravado.' }));
  if (a && existsSync(join(M, a[0]))) { r.writeHead(200, { 'Content-Type': a[1] }); return createReadStream(join(M, a[0])).pipe(r); }
  manda(r, a ? 404 : 200, JS, JSON.stringify(p === '/api/estado' ? dadosMosaico : []));
});

for (const f of ['painel-agentes/dist/index.js', 'openpcbotv3/src/painel/tela/central.html', 'mosaico-terminais/node_modules/ws']) if (!existsSync(join(O, f))) { console.error(`Falta ${f}. Rode primeiro: ./paineis.sh preparar`); process.exit(1); }
const { WebSocketServer } = createRequire(join(M, 'package.json'))('ws');
new WebSocketServer({ server: mosaico }).on('connection', (x, q) => x.send(q.url.startsWith('/ws/mosaico') ? JSON.stringify(dadosMosaico) : telaTerminal));

try { await liga(central, P.central); await liga(mosaico, P.mosaico); await liga(entrada, P.entrada); }
catch (e) { console.error(e.code === 'EADDRINUSE' ? `A porta ${e.port} já está em uso. Troque com PAINEIS_PORTA=4296 ./paineis.sh demo` : e.message); process.exit(1); }
// O Jarvis tem demonstração própria no projeto dele; variáveis de painel desta máquina não passam para ele.
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith('PAINEL_')));
const jarvis = spawn(process.execPath, ['dist/index.js'], { cwd: join(O, 'painel-agentes'), env: { ...env, PAINEL_DEMO: '1', PAINEL_PORT: String(P.jarvis), PAINEL_BIND: '127.0.0.1' }, stdio: ['ignore', 'ignore', 'inherit'] });
jarvis.on('exit', (c) => { if (!saindo) { console.error(`O Jarvis de demonstração parou (código ${c}).`); process.exit(1); } });
let saindo = false; const sair = () => { saindo = true; jarvis.kill(); process.exit(0); };
process.on('SIGTERM', sair); process.on('SIGINT', sair);
console.log(`Os três painéis, com dados inventados: http://127.0.0.1:${P.entrada}/  (Ctrl+C encerra)`);
