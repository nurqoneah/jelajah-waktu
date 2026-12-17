@echo off
rem Menjalankan server lokal lalu membuka game di browser bawaan.
cd /d "%~dp0"
start "" http://localhost:8606
node server.js 8606
pause
