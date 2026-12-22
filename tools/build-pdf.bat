@echo off
setlocal
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0build-pdf.ps1"
if errorlevel 1 (
  echo.
  echo ECHEC : le PDF n'a pas ete regenere. Lisez le message ci-dessus.
) else (
  echo.
  echo PDF regenere dans assets\documents\portfolio.pdf
)
echo.
pause
endlocal
