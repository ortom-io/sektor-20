@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
title СЕКТОР 20 — Цифровая версия (Команда «Периферия»)

cd /d "%~dp0"

echo ========================================================
echo   СЕКТОР 20 — Цифровая версия (Команда «Периферия»)
echo ========================================================
echo.

:: Ищем свободный порт 8080..8099
set PORT=8080
for /L %%P in (8080,1,8099) do (
    netstat -ano | findstr /R /C:":%%P .*LISTENING" >nul 2>&1
    if errorlevel 1 (
        set PORT=%%P
        goto :port_found
    )
)
:port_found

set URL=http://127.0.0.1:%PORT%/

:: 1. Пробуем py -3 (Windows Python Launcher)
where py >nul 2>&1
if not errorlevel 1 (
    echo Запуск через Python (py -3) на %URL%
    echo Чтобы остановить сервер, закройте это окно или нажмите Ctrl+C.
    echo.
    start "" "%URL%"
    py -3 -m http.server %PORT% --bind 127.0.0.1
    goto :end
)

:: 2. Пробуем python
where python >nul 2>&1
if not errorlevel 1 (
    python -c "import sys" >nul 2>&1
    if not errorlevel 1 (
        echo Запуск через Python на %URL%
        echo Чтобы остановить сервер, закройте это окно или нажмите Ctrl+C.
        echo.
        start "" "%URL%"
        python -m http.server %PORT% --bind 127.0.0.1
        goto :end
    )
)

:: 3. Пробуем Node.js
where node >nul 2>&1
if not errorlevel 1 (
    echo Запуск через Node.js на %URL%
    echo Чтобы остановить сервер, закройте это окно или нажмите Ctrl+C.
    echo.
    start "" "%URL%"
    node -e "const h=require('http'),f=require('fs'),p=require('path'),m={'.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp3':'audio/mpeg','.wav':'audio/wav','.ttf':'font/ttf','.json':'application/json'};h.createServer((req,res)=>{let u=decodeURIComponent(req.url.split('?')[0]);if(u==='/')u='/index.html';let fp=p.join(process.cwd(),u);if(!f.existsSync(fp)||f.statSync(fp).isDirectory()){res.writeHead(404);return res.end('Not found');}res.writeHead(200,{'Content-Type':m[p.extname(fp).toLowerCase()]||'application/octet-stream'});f.createReadStream(fp).pipe(res);}).listen(%PORT%,'127.0.0.1');"
    goto :end
)

:: 4. Фолбэк на встроенный PowerShell (работает на любой Windows 10/11 без Python и Node!)
echo Запуск через встроенный PowerShell на %URL%
echo Чтобы остановить сервер, закройте это окно или нажмите Ctrl+C.
echo.
start "" "%URL%"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port %PORT%

:end
pause
