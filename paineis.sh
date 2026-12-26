#!/usr/bin/env bash
# Os três painéis juntos: baixa os originais e abre uma demonstração com dados inventados.
#   ./paineis.sh preparar   baixa ou atualiza os três projetos originais em .originais/
#   ./paineis.sh demo       abre a página de entrada e os três painéis (só neste computador)
set -euo pipefail
cd "$(dirname "$0")"
preparar() {
  for c in git node npm; do command -v "$c" >/dev/null || { echo "Falta instalar: $c"; exit 1; }; done
  mkdir -p .originais
  for r in painel-agentes openpcbotv3 mosaico-terminais; do
    if [ -d ".originais/$r/.git" ]; then git -C ".originais/$r" pull -q --ff-only
    else git clone -q --depth 1 "https://github.com/inematds/$r" ".originais/$r"; fi
    echo "$r: $(git -C ".originais/$r" log -1 --format=%h)"
  done
  (cd .originais/painel-agentes && npm ci --omit=optional --no-audit --no-fund --silent && npm run build --silent)
  # Só os arquivos da tela: sem --ignore-scripts ele compilaria o terminal de verdade, que a demonstração não usa.
  (cd .originais/mosaico-terminais && npm ci --ignore-scripts --no-audit --no-fund --silent)
  echo "Pronto. Agora: ./paineis.sh demo"
}
case "${1:-}" in
  preparar) preparar ;;
  demo) [ -d .originais/mosaico-terminais/node_modules ] || preparar; exec node demo/servidor.mjs ;;
  *) sed -n '2,4p' "$0"; exit 1 ;;
esac
