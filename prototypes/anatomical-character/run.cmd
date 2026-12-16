@echo off
cd /d "%~dp0dist\0.1.0"
py -3 -m http.server 5178 --bind 127.0.0.1
