@echo off
title NGO Backend System Runner
:menu
cls
echo ====================================================
echo   NGO Backend System - Management Menu
echo ====================================================
echo   [1] Start Server (Auto Build + Run)
echo   [2] Start Development Mode (Hot Reload)
echo   [3] Build Project Only
echo   [4] Run Verification Tests
echo   [5] Exit
echo ====================================================
set /p choice=Select an option (1-5): 

if "%choice%"=="1" goto start_prod
if "%choice%"=="2" goto start_dev
if "%choice%"=="3" goto build
if "%choice%"=="4" goto tests
if "%choice%"=="5" goto end
goto menu

:start_prod
echo [STATUS] Building and starting production server...
echo [STATUS] Opening http://localhost:3000 in your default browser...
cmd /c "npm run build && start http://localhost:3000 && npm start"
if errorlevel 1 (
    echo [ERROR] Failed to start server. Check logs above.
)
pause
goto menu

:start_dev
echo [STATUS] Starting development server with hot-reload...
echo [STATUS] Opening http://localhost:3000 in your default browser...
cmd /c "start http://localhost:3000 && npm run dev"
pause
goto menu

:build
echo [STATUS] Building project...
cmd /c "npm run build"
echo [STATUS] Build complete!
pause
goto menu

:tests
echo [STATUS] Running verification tests...
cmd /c "npm test"
pause
goto menu

:end
exit
