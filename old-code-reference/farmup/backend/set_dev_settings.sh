#!/usr/bin/env bash
# Toggle Django settings between dev and prod for the current backend.
# Usage: ./set_dev_settings.sh [dev|prod]
# A prompt will appear if no mode is provided.

set -euo pipefail

# --- determine mode ---
mode="${1:-}"
if [[ -z "$mode" ]]; then
  read -rp "set project to (dev) or (prod): " mode
fi

case "$mode" in
  dev)  from="config.settings.prod"; to="config.settings.dev"  ;;
  prod) from="config.settings.dev";  to="config.settings.prod" ;;
  *)
    echo "Please enter 'dev' or 'prod'"
    exit 1
    ;;
esac

project_folder="config"

# --- portable in-place sed (GNU vs BSD) ---
sedi() {
  if sed --version >/dev/null 2>&1; then
    # GNU sed
    sed -i "$@"
  else
    # BSD/macOS sed
    sed -i '' "$@"
  fi
}

update_file() {
  local f="$1"
  if [[ -f "$f" ]]; then
    if grep -qE "$(printf '%s|%s' "$from" "$to")" "$f"; then
      echo "Updating $f"
      sedi "s|$from|$to|g" "$f"
    else
      echo "Skipping $f (no settings string found)"
    fi
  else
    echo "Skipping $f (not found)"
  fi
}

# --- run from backend/ ---
cd "$(dirname "$0")"

# Files to update
update_file "./manage.py"
update_file "./pytest.ini"
update_file "./${project_folder}/wsgi.py"
update_file "./${project_folder}/asgi.py"

echo "DJANGO_SETTINGS_MODULE switched to: $to"
