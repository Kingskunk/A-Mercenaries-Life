@echo off
rem The story boards (tools/story_boards.html), served by the dungeon plotter's server (tools/dungeon_plotter.js): starts it and opens the boards in the browser.
rem If the plotter is already running, this only opens the boards page and the window can be closed.
rem Keep this window open while you work; closing it stops the boards and the plotter. To restart, close it and double-click this file again.
title Story boards and dungeon plotter - close this window to stop them
cd /d "%~dp0"
node tools/dungeon_plotter.js --open=/boards
pause
