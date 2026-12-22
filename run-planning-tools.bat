@echo off
rem THE PLANNING TOOLS, all of them: Story boards, Dungeon plotter, Overworld map and draft preview. One server (tools/dungeon_plotter.js); the tabs along the top switch between them.
rem It opens the boards in the browser, and prints the address to open on a tablet or phone on the same Wi-Fi.
rem Anyone on the same Wi-Fi can open and edit these pages while this runs, so use it on a trusted home network only. For this PC alone, take --lan out of the node line below.
rem If Windows Firewall asks, allow Node.js on Private networks only.
rem Keep this window open while you work; closing it stops the tools. To restart, close it and double-click this file again.
title Planning tools - close this window to stop them
cd /d "%~dp0"
node tools/dungeon_plotter.js --lan --open=/boards
pause
