# 3 Panels: Jarvis, Central or Mosaico, which one to open?

[![3 Panels: Jarvis, Central or Mosaico](guia/assets/banner-en.jpg)](https://inematds.github.io/paineis2027/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

This project brings together on one page the three INEMA panels for keeping track of AIs that work on your computer, such as Claude Code and Codex. Jarvis answers "is everything OK?". Central answers "what is in effect, and what do I want to change?". Mosaico answers "which terminal is waiting for me?". You open all three with made-up data, compare them and choose. It is for people who leave several AIs working and don't know where to look. It requires a computer running Linux. The panel screens are in Portuguese.

## 📖 User guide

Full guide, with the screens and the comparison: **https://inematds.github.io/paineis2027/guia/en/**

🎬 Video: [3 free panels so you never lose sight of your AIs](https://www.youtube.com/watch?v=yZOvIgeKnpY) (3 min 36 s, in Portuguese)

## The three panels and where each one lives

The panels are not copied here: each one stays in its original project.

| Panel | Question it answers | What you can change in it | Refreshes | Original project |
|---|---|---|---|---|
| **Jarvis** | Is everything OK? | only the list of alerts; typing into a terminal is turned off by default | 15 s | [painel-agentes](https://github.com/inematds/painel-agentes) · [guide](https://inematds.github.io/painel-agentes/guia/en/) |
| **Central** | What is in effect? | account, the AI for each step, limits and work slots | 1 min, adjustable | [openpcbotv3](https://github.com/inematds/openpcbotv3), in [`src/painel/tela/central.html`](https://github.com/inematds/openpcbotv3/blob/main/src/painel/tela/central.html) |
| **Mosaico** | Who is waiting for me? (alert for Claude Code only) | whatever you type in the terminals opened by it | 2.5 s | [mosaico-terminais](https://github.com/inematds/mosaico-terminais) · [guide](https://inematds.github.io/mosaico-terminais/guia/en/) |

- **Central is not a standalone kit.** It is a screen of openpcbotv3 and reads its configuration. Here it opens only as a demo.
- **Jarvis has two homes.** painel-agentes installs on its own. openpcbotv3 has a version with a few extra panels, such as the temperature one.

## Ask your AI

Paste this into the Claude Code or Codex running on your computer:

```
Read the repository https://github.com/inematds/paineis2027 (the whole README). Explain to me in plain language what each of the three panels is for: Jarvis, Central and Mosaico. Don't download or install anything before I say yes. Once I say yes, set up the demo, run the tests, open it and tell me the address. Then ask me what my day is like and recommend just one panel.
```

## How much it costs

Free: the guide, the kit and the panels. There is no usage charge, because the screens do not call any AI or API. Claude Code and Codex still count toward your plan's usage limit when they work, as usual.

## What's in the kit

This toolkit is for seeing, comparing and choosing the panel for your AIs. For that, you get:

- **Entry page** (`demo/entrada.html`): one card for each panel, with the question it answers.
- **The three panels in demo mode** (`paineis.sh demo`): downloaded from the original projects, with made-up data.
- **Shortcut to your own panels** (`paineis.json`, optional): the entry page shows whether each one is up and opens it.
- **Sample data** (`demo/dados-central.mjs`, `demo/dados-mosaico.mjs`): the made-up bakery.
- **Tests** (`testes/`): check that the screens open and that the demo refuses changes.
- **Guide with the comparison** (`guia/`): in Portuguese, English and Spanish.

---

## Technical installation

You need Linux, Git, Node 20 or newer and npm.

```bash
git clone https://github.com/inematds/paineis2027 && cd paineis2027
./paineis.sh preparar   # downloads the three originals into .originais/
./paineis.sh demo       # http://127.0.0.1:3296/
npm test                # with the originals already prepared
```

Ports, all on 127.0.0.1 only: entry page 3296, Jarvis 3297, Central 3298, Mosaico 3299. To change the first one: `PAINEIS_PORTA=4296 ./paineis.sh demo`.

**Your own panels on the entry page:** create `paineis.json` (kept out of git) with the ones you have:

```json
{ "jarvis": "http://127.0.0.1:3143/jarvis", "mosaico": "http://127.0.0.1:8796/" }
```

The page opens each panel in a new tab. All three refuse to be displayed inside another page, on purpose, for security.

## The process, from start to finish

1. ⚙️ `./paineis.sh preparar` downloads or updates painel-agentes, openpcbotv3 and mosaico-terminais, and builds what the screens need.
2. ⚙️ `./paineis.sh demo` opens the entry page and the three panels. Jarvis uses the project's own demo; Central and Mosaico get the data from `demo/`.
3. 🧠 You look at all three and choose based on the question you ask most during the day.
4. 🧠 The real installation follows the original project's README.
5. 🧠 Did an original screen change? Run `preparar` and `npm test` again and redo the guide images.

## Security

The demo is accessible only from your own computer and refuses changes; the browser only keeps screen preferences. To stop it, press Ctrl+C in the terminal that started it: closing the tab is not enough. With the real panels, the care required grows with the power of each one: in Jarvis, whoever gets in can see; in Central, they can change the rules; in Mosaico, they control the computer. Never leave Mosaico on the open internet.

## License

MIT.
