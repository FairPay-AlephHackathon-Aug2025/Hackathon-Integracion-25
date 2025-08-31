@echo off
echo ========================================
echo Blockchain Contract Manager - Frontend
echo ========================================
echo.

echo Instalando dependencias...
npm install

if %errorlevel% neq 0 (
    echo Error al instalar dependencias
    pause
    exit /b 1
)

echo.
echo Dependencias instaladas correctamente!
echo.
echo Iniciando la aplicacion...
echo La aplicacion estara disponible en: http://localhost:3000
echo.
echo Presiona Ctrl+C para detener la aplicacion
echo.

npm start

pause
