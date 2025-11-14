@echo off
echo ╔════════════════════════════════════════════════╗
echo ║                                                ║
echo ║   Sistema de Biblioteca Digital - ABB         ║
echo ║                                                ║
echo ╚════════════════════════════════════════════════╝
echo.
echo Iniciando servidores...
echo.

REM Iniciar backend en una nueva ventana
echo [1/2] Iniciando Backend (Puerto 3000)...
start "Backend - API REST" cmd /k "cd /d %~dp0 && npm start"

REM Esperar 3 segundos
timeout /t 3 /nobreak > nul

REM Iniciar frontend en una nueva ventana
echo [2/2] Iniciando Frontend (Puerto 8080)...
start "Frontend - UI" cmd /k "cd /d %~dp0frontend && node server-frontend.js"

REM Esperar 2 segundos
timeout /t 2 /nobreak > nul

echo.
echo ✅ Servidores iniciados correctamente
echo.
echo 📡 Backend API:  http://localhost:3000
echo 🎨 Frontend UI:  http://localhost:8080
echo.
echo Abriendo navegador...
timeout /t 2 /nobreak > nul

REM Abrir el navegador
start http://localhost:8080

echo.
echo Presiona cualquier tecla para cerrar esta ventana...
pause > nul
