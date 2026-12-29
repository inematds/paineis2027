# 3 Painéis: Jarvis, Central ou Mosaico, qual abrir?

[![3 Painéis: Jarvis, Central ou Mosaico](guia/assets/banner.jpg)](https://inematds.github.io/paineis2027/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

Este projeto junta numa página os três painéis do INEMA para acompanhar IAs que trabalham no seu computador, como o Claude Code e o Codex. O Jarvis responde "está tudo bem?". A Central responde "o que está valendo, e o que eu quero mudar?". O Mosaico responde "qual terminal espera por mim?". Você abre os três com dados inventados, compara e escolhe. Serve para quem deixa várias IAs trabalhando e não sabe onde olhar. Precisa de um computador com Linux.

## 📖 Guia de uso

Guia completo, com as telas e a comparação: **https://inematds.github.io/paineis2027/guia/**

🎬 Vídeo: [3 Painéis grátis para você não perder as suas IAs de vista](https://www.youtube.com/watch?v=yZOvIgeKnpY) (3 min 36 s)

## Os três painéis e onde cada um mora

Os painéis não são copiados para cá: cada um continua no projeto original.

| Painel | Pergunta que responde | O que você muda nele | Atualiza | Projeto original |
|---|---|---|---|---|
| **Jarvis** | Está tudo bem? | só a lista de avisos; digitar em terminal vem desligado | 15 s | [painel-agentes](https://github.com/inematds/painel-agentes) · [guia](https://inematds.github.io/painel-agentes/guia/) |
| **Central** | O que está valendo? | conta, IA de cada etapa, limites e vagas de trabalho | 1 min, ajustável | [openpcbotv3](https://github.com/inematds/openpcbotv3), em [`src/painel/tela/central.html`](https://github.com/inematds/openpcbotv3/blob/main/src/painel/tela/central.html) |
| **Mosaico** | Quem espera por mim? (aviso só do Claude Code) | o que você digitar nos terminais abertos por ele | 2,5 s | [mosaico-terminais](https://github.com/inematds/mosaico-terminais) · [guia](https://inematds.github.io/mosaico-terminais/guia/) |

- **A Central não é um kit avulso.** Ela é uma tela do openpcbotv3 e lê a configuração dele. Aqui ela abre só em demonstração.
- **O Jarvis tem duas casas.** O painel-agentes se instala sozinho. O openpcbotv3 tem uma versão com alguns quadros a mais, como o de temperatura.

## Peça para a sua IA

Cole no Claude Code ou no Codex que roda no seu computador:

```
Leia o repositório https://github.com/inematds/paineis2027 (o README inteiro). Me explique em linguagem simples para que serve cada um dos três painéis: Jarvis, Central e Mosaico. Não baixe nem instale nada antes do meu sim. Com o meu sim, prepare a demonstração, rode os testes, abra e me diga o endereço. Depois me pergunte como é o meu dia e recomende um painel só.
```

## Quanto custa

Grátis: o guia, o kit e os painéis. Não há cobrança por uso, porque as telas não chamam IA nem API. O Claude Code e o Codex continuam gastando o limite do seu plano quando trabalham, como sempre.

## O que vem no kit

Este kit serve para ver, comparar e escolher o painel das suas IAs. Para isso, você recebe:

- **Página de entrada** (`demo/entrada.html`): um cartão para cada painel, com a pergunta que ele responde.
- **Os três painéis em demonstração** (`paineis.sh demo`): baixados dos projetos originais, com dados inventados.
- **Atalho para os seus painéis** (`paineis.json`, opcional): a página de entrada mostra se cada um está no ar e abre.
- **Dados de exemplo** (`demo/dados-central.mjs`, `demo/dados-mosaico.mjs`): a padaria inventada.
- **Testes** (`testes/`): conferem se as telas abrem e se a demonstração recusa trocas.
- **Guia com a comparação** (`guia/`): em português, inglês e espanhol.

---

## Instalação técnica

Precisa de Linux, Git, Node 20 ou mais novo e npm.

```bash
git clone https://github.com/inematds/paineis2027 && cd paineis2027
./paineis.sh preparar   # baixa os três originais em .originais/
./paineis.sh demo       # http://127.0.0.1:3296/
npm test                # com os originais já preparados
```

Portas, todas só em 127.0.0.1: entrada 3296, Jarvis 3297, Central 3298, Mosaico 3299. Para mudar a primeira: `PAINEIS_PORTA=4296 ./paineis.sh demo`.

**Os seus painéis na página de entrada:** crie `paineis.json` (fica fora do git) com os que você tiver:

```json
{ "jarvis": "http://127.0.0.1:3143/jarvis", "mosaico": "http://127.0.0.1:8796/" }
```

A página abre cada painel numa aba nova. Os três recusam aparecer dentro de outra página, de propósito, por segurança.

## O processo, do início ao fim

1. ⚙️ `./paineis.sh preparar` baixa ou atualiza painel-agentes, openpcbotv3 e mosaico-terminais, e monta o necessário para as telas.
2. ⚙️ `./paineis.sh demo` abre a página de entrada e os três painéis. O Jarvis usa a demonstração do próprio projeto; a Central e o Mosaico recebem os dados de `demo/`.
3. 🧠 Você olha os três e escolhe pela pergunta que mais faz no dia.
4. 🧠 A instalação de verdade segue o README do projeto original.
5. 🧠 Mudou uma tela original? Rode de novo `preparar`, `npm test` e refaça as imagens do guia.

## Segurança

A demonstração atende só no próprio computador e recusa trocas; o navegador guarda apenas preferências de tela. Para encerrar, Ctrl+C no terminal que a iniciou: fechar a aba não basta. Nos painéis de verdade, o cuidado cresce com o poder de cada um: no Jarvis, quem entra vê; na Central, muda as regras; no Mosaico, comanda o computador. Nunca deixe o Mosaico na internet aberta.

## Licença

MIT.
