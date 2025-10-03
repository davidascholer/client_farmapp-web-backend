#!/usr/bin/env bash
set -e

echo "==> Building SPA"
cd frontend
# Install INCLUDING devDependencies in Heroku's production env
if [ -f package-lock.json ]; then
  npm ci --include=dev
else
  npm install --include=dev
fi
npm run build
cd ..

echo "==> Preparing Django SPA assets"
mkdir -p backend/_spa_static/assets
mkdir -p backend/templates

# Copy built SPA into Django
cp frontend/dist/index.html backend/templates/index.html
rm -rf backend/_spa_static/assets/*
cp -R frontend/dist/assets/. backend/_spa_static/assets/
