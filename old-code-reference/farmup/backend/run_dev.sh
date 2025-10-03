#!/usr/bin/env bash
# Run the Django app locally in dev or prod mode without editing files.
# Usage: ./run_dev.sh [dev|prod]
# If no mode is provided, you’ll be prompted.

set -euo pipefail

# Always run from backend/
cd "$(dirname "$0")"

# Optionally activate your local virtualenv (supports Unix or Windows Git Bash layouts)
if [ -f "../testtt-venv/bin/activate" ]; then
  # macOS/Linux layout
  source ../testtt-venv/bin/activate
elif [ -f "../testtt-venv/Scripts/activate" ]; then
  # Windows (Git Bash) layout
  source ../testtt-venv/Scripts/activate
fi

mode="${1:-}"
if [[ -z "$mode" ]]; then
  read -rp "set project to (dev) or (prod): " mode
fi

case "$mode" in
  dev)  export DJANGO_SETTINGS_MODULE="config.settings.dev"  ;;
  prod) export DJANGO_SETTINGS_MODULE="config.settings.prod" ;;
  *)    echo "Please enter 'dev' or 'prod'"; exit 1 ;;
esac

echo "Using DJANGO_SETTINGS_MODULE=${DJANGO_SETTINGS_MODULE}"

python manage.py makemigrations
python manage.py migrate
python manage.py runserver 0.0.0.0:8000
