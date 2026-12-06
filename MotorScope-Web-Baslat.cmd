@echo off
setlocal
cd /d "%~dp0"
call scripts\run-node.cmd scripts\dev-server.mjs --open
if errorlevel 1 pause
