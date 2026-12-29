# 3 Paneles: Jarvis, Central o Mosaico, ¿cuál abrir?

[![3 Paneles: Jarvis, Central o Mosaico](guia/assets/banner-es.jpg)](https://inematds.github.io/paineis2027/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

Este proyecto reúne en una página los tres paneles de INEMA para seguir las IA que trabajan en tu computadora, como Claude Code y Codex. Jarvis responde "¿está todo bien?". Central responde "¿qué está vigente, y qué quiero cambiar?". Mosaico responde "¿qué terminal me está esperando?". Abres los tres con datos inventados, los comparas y eliges. Sirve para quien deja varias IA trabajando y no sabe dónde mirar. Necesita una computadora con Linux. Las pantallas de los paneles están en portugués.

## 📖 Guía de uso

Guía completa, con las pantallas y la comparación: **https://inematds.github.io/paineis2027/guia/es/**

🎬 Video: [3 paneles gratis para no perder de vista a tus IA](https://www.youtube.com/watch?v=yZOvIgeKnpY) (3 min 36 s, en portugués)

## Los tres paneles y dónde vive cada uno

Los paneles no se copian aquí: cada uno sigue en su proyecto original.

| Panel | Pregunta que responde | Qué cambias en él | Se actualiza | Proyecto original |
|---|---|---|---|---|
| **Jarvis** | ¿Está todo bien? | solo la lista de avisos; escribir en la terminal viene desactivado | 15 s | [painel-agentes](https://github.com/inematds/painel-agentes) · [guía](https://inematds.github.io/painel-agentes/guia/es/) |
| **Central** | ¿Qué está vigente? | cuenta, IA de cada etapa, límites y cupos de trabajo | 1 min, ajustable | [openpcbotv3](https://github.com/inematds/openpcbotv3), en [`src/painel/tela/central.html`](https://github.com/inematds/openpcbotv3/blob/main/src/painel/tela/central.html) |
| **Mosaico** | ¿Quién me está esperando? (aviso solo de Claude Code) | lo que escribas en las terminales abiertas por él | 2,5 s | [mosaico-terminais](https://github.com/inematds/mosaico-terminais) · [guía](https://inematds.github.io/mosaico-terminais/guia/es/) |

- **Central no es un kit independiente.** Es una pantalla de openpcbotv3 y lee su configuración. Aquí se abre solo en modo demostración.
- **Jarvis tiene dos casas.** painel-agentes se instala solo. openpcbotv3 tiene una versión con algunos cuadros más, como el de temperatura.

## Pídeselo a tu IA

Pega en Claude Code o en Codex, el que corra en tu computadora:

```
Lee el repositorio https://github.com/inematds/paineis2027 (el README completo). Explícame en lenguaje sencillo para qué sirve cada uno de los tres paneles: Jarvis, Central y Mosaico. No descargues ni instales nada antes de que yo diga que sí. Cuando diga que sí, prepara la demostración, ejecuta las pruebas, ábrela y dime la dirección. Después pregúntame cómo es mi día y recomiéndame un solo panel.
```

## Cuánto cuesta

Gratis: la guía, el kit y los paneles. No hay cobro por uso, porque las pantallas no llaman a ninguna IA ni API. Claude Code y Codex siguen gastando el límite de tu plan cuando trabajan, como siempre.

## Qué incluye el kit

Este kit sirve para ver, comparar y elegir el panel de tus IA. Para eso, recibes:

- **Página de entrada** (`demo/entrada.html`): una tarjeta para cada panel, con la pregunta que responde.
- **Los tres paneles en demostración** (`paineis.sh demo`): descargados de los proyectos originales, con datos inventados.
- **Acceso directo a tus paneles** (`paineis.json`, opcional): la página de entrada muestra si cada uno está en línea y lo abre.
- **Datos de ejemplo** (`demo/dados-central.mjs`, `demo/dados-mosaico.mjs`): la panadería inventada.
- **Pruebas** (`testes/`): comprueban que las pantallas abran y que la demostración rechace guardar cambios.
- **Guía con la comparación** (`guia/`): en portugués, inglés y español.

---

## Instalación técnica

Necesita Linux, Git, Node 20 o más reciente y npm.

```bash
git clone https://github.com/inematds/paineis2027 && cd paineis2027
./paineis.sh preparar   # descarga los tres originales en .originais/
./paineis.sh demo       # http://127.0.0.1:3296/
npm test                # con los originales ya preparados
```

Puertos, todos solo en 127.0.0.1: entrada 3296, Jarvis 3297, Central 3298, Mosaico 3299. Para cambiar el primero: `PAINEIS_PORTA=4296 ./paineis.sh demo`.

**Tus paneles en la página de entrada:** crea `paineis.json` (queda fuera de git) con los que tengas:

```json
{ "jarvis": "http://127.0.0.1:3143/jarvis", "mosaico": "http://127.0.0.1:8796/" }
```

La página abre cada panel en una pestaña nueva. Los tres se niegan a aparecer dentro de otra página, a propósito, por seguridad.

## El proceso, de principio a fin

1. ⚙️ `./paineis.sh preparar` descarga o actualiza painel-agentes, openpcbotv3 y mosaico-terminais, y prepara lo necesario para las pantallas.
2. ⚙️ `./paineis.sh demo` abre la página de entrada y los tres paneles. Jarvis usa la demostración de su propio proyecto; Central y Mosaico reciben los datos de `demo/`.
3. 🧠 Miras los tres y eliges según la pregunta que más haces en el día.
4. 🧠 La instalación real sigue el README del proyecto original.
5. 🧠 ¿Cambió una pantalla original? Ejecuta de nuevo `preparar` y `npm test`, y rehaz las imágenes de la guía.

## Seguridad

La demostración solo es accesible desde tu propia computadora y rechaza cambios; el navegador solo guarda preferencias de pantalla. Para detenerla, Ctrl+C en la terminal que la inició: cerrar la pestaña no basta. En los paneles reales, el cuidado aumenta con el poder de cada uno: en Jarvis, quien entra ve; en Central, cambia las reglas; en Mosaico, controla la computadora. Nunca dejes Mosaico abierto a internet.

## Licencia

MIT.
