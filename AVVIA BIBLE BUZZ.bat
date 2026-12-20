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
rem Apre il gioco in Chrome; se Chrome non c'e', usa il browser predefinito.
set "CHROME="
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not defined CHROME if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "CHROME=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not defined CHROME if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" set "CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe"
if defined CHROME (
  start "" "%CHROME%" http://localhost:8000/
) else (
  start "" http://localhost:8000/
)
"%PY%" -u server.py 8000
pause
