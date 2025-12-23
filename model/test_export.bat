@echo off
cd /d "d:\111\model\export"
echo Testing exported files...
echo Checking file structure:

:: List all files in export directory
dir /s /b

echo.
echo Verifying key files:

:: Check if index.html exists
if exist index.html (
    echo ✓ index.html exists
    echo   Size: %~z1index.html bytes
) else (
    echo ✗ index.html missing
)

:: Check if CSS file exists
if exist css\style.css (
    echo ✓ css/style.css exists
    echo   Size: %~z1css\style.css bytes
) else (
    echo ✗ css/style.css missing
)

:: Check if JS file exists
if exist js\main.js (
    echo ✓ js/main.js exists
    echo   Size: %~z1js\main.js bytes
) else (
    echo ✗ js/main.js missing
)

echo.
echo Export verification complete!

echo.
echo To test the website, run:
 echo powershell -ExecutionPolicy Bypass -File "d:\111\model\http_server.ps1"

echo.
pause