#!/bin/bash

echo "========================================"
echo "Blockchain Contract Manager - Frontend"
echo "========================================"
echo

echo "Instalando dependencias..."
npm install

if [ $? -ne 0 ]; then
    echo "Error al instalar dependencias"
    exit 1
fi

echo
echo "Dependencias instaladas correctamente!"
echo
echo "Iniciando la aplicación..."
echo "La aplicación estará disponible en: http://localhost:3000"
echo
echo "Presiona Ctrl+C para detener la aplicación"
echo

npm start
