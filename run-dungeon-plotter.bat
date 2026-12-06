@echo off
rem The dungeon plotter (tools/dungeon_plotter.js): starts its server and opens the page in the browser.
rem Keep this window open while you plot; closing it stops the plotter. To restart, close it and double-click this file again.
title Dungeon plotter - close this window to stop it
cd /d "%~dp0"
node tools/dungeon_plotter.js --open
pause
