@echo off
title BIBLE BUZZ
cd /d "%~dp0"
set "PY=python\python.exe"
if not exist "%PY%" set "PY=python"
"%PY%" --version >nul 2>nul
if errorlevel 1 (
  echo Non trovo Python: manca la cartella "python" accanto a questo file.
  echo Puoi comunque giocare senza telefoni aprendo index.html con un doppio clic.
  pause
  exit /b
)
start "" http://localhost:8000/
"%PY%" -u server.py 8000
pause
