#!/bin/bash

set -Eeuo pipefail

log() {
    echo "[playwright] $*"
}

playwright_install() {
    if npx playwright --version >/dev/null 2>&1; then
        log "✅ Playwright já instalado: $(npx playwright --version)"
    else
        log "🚀 Instalando Playwright..."
        npm install -D @playwright/test
    fi

    log "🚀 Instalando Chromium..."

    npx playwright install --with-deps chromium

    log "✅ Playwright instalado e Chromium disponível."
}

playwright_install
