#!/usr/bin/env bash
# Bootstrap inicial do Zaplytics em uma VPS (Ubuntu/Debian).
# Uso: sudo ./scripts/setup.sh
set -euo pipefail

APP_DIR=${APP_DIR:-/opt/zaplytics}
APP_USER=${APP_USER:-zaplytics}

echo "==> 1) Criando usuario $APP_USER"
if ! id -u "$APP_USER" >/dev/null 2>&1; then
  useradd --system --create-home --shell /usr/sbin/nologin "$APP_USER"
fi

echo "==> 2) Criando diretorio $APP_DIR"
mkdir -p "$APP_DIR"
chown -R "$APP_USER:$APP_USER" "$APP_DIR"

echo "==> 3) Copiando codigo para $APP_DIR (rsync do diretorio atual)"
rsync -a --delete \
  --exclude node_modules --exclude .git --exclude apps/web/dist --exclude apps/api/dist \
  "$(pwd)/" "$APP_DIR/"
chown -R "$APP_USER:$APP_USER" "$APP_DIR"

if [ ! -f "$APP_DIR/.env" ]; then
  echo "==> 4) Criando .env (copiando de .env.example) — EDITE em $APP_DIR/.env"
  cp "$APP_DIR/.env.example" "$APP_DIR/.env"
  chown "$APP_USER:$APP_USER" "$APP_DIR/.env"
  chmod 600 "$APP_DIR/.env"
fi

echo "==> 5) Instalando dependencias e buildando"
sudo -u "$APP_USER" bash -c "cd $APP_DIR && npm install --workspaces"
sudo -u "$APP_USER" bash -c "cd $APP_DIR && npm --workspace apps/web run build"
sudo -u "$APP_USER" bash -c "cd $APP_DIR && npm --workspace apps/api run build"

echo "==> 6) Instalando systemd unit"
install -m 0644 "$APP_DIR/deploy/systemd/zaplytics.service" /etc/systemd/system/zaplytics.service
systemctl daemon-reload
systemctl enable zaplytics

echo "==> 7) Iniciando servico"
systemctl restart zaplytics
sleep 2
systemctl --no-pager status zaplytics | head -15

echo
echo "Pronto. Configure o reverse-proxy (Traefik) apontando seu dominio para http://127.0.0.1:4000"
echo "Logs:    journalctl -u zaplytics -f"
echo "Update:  ./scripts/update.sh"
