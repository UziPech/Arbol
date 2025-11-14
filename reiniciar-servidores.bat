@echo off
echo ╔════════════════════════════════════════════════╗
echo ║   REINICIANDO SERVIDORES                       ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Matar procesos de Node.js en los puertos 3000 y 8080
echo [1/4] Deteniendo servidores existentes...

REM Buscar y matar proceso en puerto 3000
for /f "tokens=5" %%a in ('netstat -aon ^| find ":3000" ^| find "LISTENING"') do (
    echo    - Deteniendo backend (Puerto 3000, PID: %%a)
    taskkill /F /PID %%a >nul 2>&1
)

REM Buscar y matar proceso en puerto 8080
for /f "tokens=5" %%a in ('netstat -aon ^| find ":8080" ^| find "LISTENING"') do (
    echo    - Deteniendo frontend (Puerto 8080, PID: %%a)
    taskkill /F /PID %%a >nul 2>&1
)

timeout /t 2 /nobreak > nul

echo.
echo [2/4] Recompilando TypeScript...
call npm run build
if %errorlevel% neq 0 (
    echo ERROR: Falló la compilación
    pause
    exit /b 1
)

echo.
echo [3/4] Iniciando Backend (Puerto 3000)...
start "Backend - API REST" cmd /k "cd /d %~dp0 && npm start"

timeout /t 3 /nobreak > nul

echo.
echo [4/4] Iniciando Frontend (Puerto 8080)...
start "Frontend - UI" cmd /k "cd /d %~dp0frontend && node server-frontend.js"

timeout /t 2 /nobreak > nul

echo.
echo ╔════════════════════════════════════════════════╗
echo ║   ✅ SERVIDORES REINICIADOS                    ║
echo ╚════════════════════════════════════════════════╝
echo.
echo 📡 Backend:  http://localhost:3000
echo 🎨 Frontend: http://localhost:8080
echo.
echo Abriendo navegador...
timeout /t 2 /nobreak > nul

start http://localhost:8080

echo.
echo Presiona cualquier tecla para cerrar...
pause > nul
