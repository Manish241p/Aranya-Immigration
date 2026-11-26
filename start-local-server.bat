@echo off
cd /d "%~dp0"
echo Open http://localhost:8000/ in your browser (clean URLs, no .html)
start http://localhost:8000/
python -m http.server 8000
