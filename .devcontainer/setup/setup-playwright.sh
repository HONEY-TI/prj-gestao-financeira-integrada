#!/bin/bash

set -Eeuo pipefail

log() {
    echo "[playwright] $*"
}


readonly WORKSPACE="${WORKSPACE:-/workspace}"

playwright_install() {
    SCRIPT_DIR="$(cd "$(dirname "${WORKSPACE}")" && pwd)"
    APP_FRONTEND="$SCRIPT_DIR/AppFrontend"

    if [[ ! -d "$APP_FRONTEND" ]]; then
        log "❌ Diretório AppFrontend não encontrado: $APP_FRONTEND"
        return 1
    fi

    cd "$APP_FRONTEND"

    log "📂 Diretório: $(pwd)"

    if npx playwright --version >/dev/null 2>&1; then
        log "✅ Playwright já instalado: $(npx playwright --version)"
    else
        log "🚀 Instalando Playwright dentro de AppFrontend..."
        npm install -D @playwright/test
    fi

    log "🚀 Instalando Chromium..."

    npx playwright install --with-deps chromium

    log "✅ Playwright instalado e Chromium disponível em AppFrontend."
}

playwright_install
