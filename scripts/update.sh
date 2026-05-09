#!/usr/bin/env bash
# Atualiza o Zaplytics com as alteracoes locais ou apos um git pull.
# Uso: sudo ./scripts/update.sh
set -euo pipefail

APP_DIR=${APP_DIR:-/opt/zaplytics}
APP_USER=${APP_USER:-zaplytics}

echo "==> Sincronizando codigo para $APP_DIR"
rsync -a --delete \
  --exclude node_modules --exclude .git --exclude .env \
  --exclude apps/web/dist --exclude apps/api/dist \
  "$(pwd)/" "$APP_DIR/"
chown -R "$APP_USER:$APP_USER" "$APP_DIR"

echo "==> Reinstalando dependencias e buildando"
sudo -u "$APP_USER" bash -c "cd $APP_DIR && npm install --workspaces"
sudo -u "$APP_USER" bash -c "cd $APP_DIR && npm --workspace apps/web run build"
sudo -u "$APP_USER" bash -c "cd $APP_DIR && npm --workspace apps/api run build"

echo "==> Reiniciando servico"
systemctl restart zaplytics
sleep 1
systemctl --no-pager status zaplytics | head -10
