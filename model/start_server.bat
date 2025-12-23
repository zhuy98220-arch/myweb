@echo off
cd /d "%~dp0"
echo Starting HTTP server on port 8000...
echo Open your browser and navigate to http://localhost:8000/
echo Press Ctrl+C to stop the server

:: Use Python built-in HTTP server (more reliable on Windows)
python -m http.server 8000

pause