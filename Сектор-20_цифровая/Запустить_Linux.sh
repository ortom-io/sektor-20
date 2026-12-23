#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "========================================================"
echo "  СЕКТОР 20 — Цифровая версия (Команда «Периферия»)"
echo "========================================================"
echo

# Подбираем свободный порт 8080..8099
PORT=8080
for p in $(seq 8080 8099); do
  if ! (ss -ltn 2>/dev/null || netstat -ltn 2>/dev/null || true) | grep -q ":${p} "; then
    PORT=$p
    break
  fi
done

URL="http://127.0.0.1:${PORT}/"

open_browser() {
  sleep 0.7
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$URL" >/dev/null 2>&1 || true
  elif command -v open >/dev/null 2>&1; then
    open "$URL" >/dev/null 2>&1 || true
  fi
}

echo "Открываем игру в браузере: $URL"
echo "Для остановки нажмите Ctrl+C."
echo

open_browser &

if command -v python3 >/dev/null 2>&1; then
  exec python3 -m http.server "$PORT" --bind 127.0.0.1
elif command -v python >/dev/null 2>&1; then
  exec python -m http.server "$PORT" --bind 127.0.0.1
elif command -v node >/dev/null 2>&1; then
  exec node -e "const h=require('http'),f=require('fs'),p=require('path'),m={'.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp3':'audio/mpeg','.wav':'audio/wav','.ttf':'font/ttf','.json':'application/json'};h.createServer((req,res)=>{let u=decodeURIComponent(req.url.split('?')[0]);if(u==='/')u='/index.html';let fp=p.join(process.cwd(),u);if(!f.existsSync(fp)||f.statSync(fp).isDirectory()){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':m[p.extname(fp).toLowerCase()]||'application/octet-stream'});f.createReadStream(fp).pipe(res);}).listen(${PORT},'127.0.0.1');"
elif command -v php >/dev/null 2>&1; then
  exec php -S "127.0.0.1:${PORT}"
else
  echo "Ошибка: не найден python3, node или php. Установите python3 (или Node.js)."
  exit 1
fi
