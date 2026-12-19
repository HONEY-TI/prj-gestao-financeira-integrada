#!/bin/bash

set -e

# ==========================================================
# Usuário atual
# ==========================================================

USERNAME="${USERNAME:-node}"

if id "$USERNAME" >/dev/null 2>&1; then
    CURRENT_USER="$USERNAME"
else
    CURRENT_USER="$(id -un 2>/dev/null || id -u)"
fi

readonly CURRENT_USER

# ==========================================================
# Detecta o shell (bash tem prioridade)
# ==========================================================

detect_user_shell() {
    local candidate=""
    local configured_shell=""

    if command -v getent >/dev/null 2>&1; then
        configured_shell="$(getent passwd "$CURRENT_USER" 2>/dev/null | cut -d: -f7 || true)"
    fi

    for candidate in \
        "$(command -v bash 2>/dev/null || true)" \
        "$configured_shell" \
        "${SHELL:-}" \
        "$(command -v zsh 2>/dev/null || true)" \
        "$(command -v sh 2>/dev/null || true)"; do

        [ -n "$candidate" ] || continue
        [ -x "$candidate" ] || continue

        case "${candidate##*/}" in
            bash|zsh|sh|dash|ash|fish)
                printf '%s\n' "$candidate"
                return 0
                ;;
        esac
    done

    return 1
}

user_shell="$(detect_user_shell)" || {
    echo "[open-user-shell] Nenhum shell compatível encontrado para $CURRENT_USER." >&2
    exit 127
}

# ==========================================================
# Terminal
# ==========================================================

export TERM="${TERM:-xterm-256color}"
export COLORTERM="${COLORTERM:-truecolor}"

# ==========================================================
# Título do terminal
# ==========================================================

if [ -t 1 ]; then
    printf '\033]0;bash\007'
fi

# ==========================================================
# Inicia o shell
# ==========================================================

case "${user_shell##*/}" in
    bash)
        # Arquivo temporário que carrega o ambiente normal e fixa o título "bash"
        rcfile="$(mktemp 2>/dev/null || echo "/tmp/.open-user-shell-rc.$$")"
        cat > "$rcfile" <<'EOF'
[ -f /etc/profile ] && . /etc/profile
if [ -f "$HOME/.bash_profile" ]; then
    . "$HOME/.bash_profile"
elif [ -f "$HOME/.bash_login" ]; then
    . "$HOME/.bash_login"
elif [ -f "$HOME/.profile" ]; then
    . "$HOME/.profile"
elif [ -f "$HOME/.bashrc" ]; then
    . "$HOME/.bashrc"
fi

# Fixa o título como "bash" (sobrescreve o título automático do PS1)
__set_title_bash() { printf '\033]0;bash\007'; }
PROMPT_COMMAND="__set_title_bash${PROMPT_COMMAND:+;$PROMPT_COMMAND}"
rm -f "$BASH_SOURCE" 2>/dev/null
EOF
        exec "$user_shell" --rcfile "$rcfile" -i
        ;;
    zsh|fish)
        exec "$user_shell" -l
        ;;
    *)
        exec "$user_shell"
        ;;
es