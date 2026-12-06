@echo off
setlocal
cd /d "%~dp0"
if exist ".tools\vscode\Code.exe" (
  start "" ".tools\vscode\Code.exe" --new-window "%~dp0MotorScope.code-workspace"
  exit /b
)
where code >nul 2>nul
if errorlevel 1 (
  echo Visual Studio Code bulunamadi. MotorScope.code-workspace dosyasini VS Code ile acin.
  pause
  exit /b 1
)
call code --new-window "%~dp0MotorScope.code-workspace"
