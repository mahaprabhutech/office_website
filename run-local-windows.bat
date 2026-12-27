@echo off
setlocal
cd /d "%~dp0"
pushd backend
call composer install --no-interaction --prefer-dist
if errorlevel 1 goto failed
popd
php scripts\setup-local.php
if errorlevel 1 goto failed
pushd frontend
if not exist "node_modules\vite\bin\vite.js" call npm ci --no-audit --no-fund
if errorlevel 1 goto failed
popd
start "Mahaprabhu Laravel and Blade" /D "%~dp0backend" cmd /k php artisan serve --no-reload --host=127.0.0.1 --port=8000 --tries=1
start "Mahaprabhu Website and React Admin" /D "%~dp0frontend" cmd /k npm run dev
echo Close both server windows to stop.
pause
exit /b 0
:failed
echo Setup failed. Check the messages above and docs\SETUP.md.
pause
exit /b 1
