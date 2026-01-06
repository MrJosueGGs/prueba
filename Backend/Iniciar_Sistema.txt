@echo off
echo =================================================
echo INICIANDO SISTEMA JOSE ANGEL ALAMO
echo =================================================

:: 1. Iniciar Backend en una nueva ventana
start "Backend" cmd /k "cd Backend && venv\Scripts\activate && python manage.py runserver"

:: 2. Esperar 5 segundos para que el servidor arranque
timeout /t 5

:: 3. Iniciar Frontend en una nueva ventana
start "Frontend" cmd /k "cd Frontend && npm run dev"

echo =================================================
echo SISTEMA INICIADO CORRECTAMENTE
echo Puedes cerrar esta ventana si quieres.
echo =================================================
pause