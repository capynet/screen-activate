#!/usr/bin/env bash
# Instala el script, la extensión de GNOME y el lanzador para el usuario actual.
set -euo pipefail
cd "$(dirname "$0")"

for cmd in gdctl ddcutil notify-send; do
    command -v "$cmd" >/dev/null || { echo "Falta '$cmd'" >&2; exit 1; }
done

uuid=monitor2-toggle@capy.net

install -Dm755 bin/toggle-monitor2 "$HOME/.local/bin/toggle-monitor2"
install -Dm644 -t "$HOME/.local/share/gnome-shell/extensions/$uuid" \
    extension/extension.js extension/metadata.json
mkdir -p "$HOME/.local/share/applications"
sed "s#@HOME@#$HOME#" desktop/toggle-monitor2.desktop \
    > "$HOME/.local/share/applications/toggle-monitor2.desktop"

# Activar la extensión sin tocar el resto de la lista
current=$(gsettings get org.gnome.shell enabled-extensions)
case "$current" in
    *"'$uuid'"*) ;;
    "@as []" | "[]") gsettings set org.gnome.shell enabled-extensions "['$uuid']" ;;
    *) gsettings set org.gnome.shell enabled-extensions "${current%]}, '$uuid']" ;;
esac

echo "Instalado. Cierra sesión y vuelve a entrar para que aparezca el botón."
