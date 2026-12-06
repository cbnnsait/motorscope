@echo off
setlocal
if exist "%~dp0..\.tools\node\node.exe" (
  "%~dp0..\.tools\node\node.exe" %*
  exit /b
)
node %*
