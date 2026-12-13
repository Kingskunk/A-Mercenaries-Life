@echo off
rem Story boards + dungeon plotter reachable from a tablet or phone on the same Wi-Fi.
rem Only use this on a trusted home network (anyone on the same Wi-Fi can edit boards).
rem Keep this window open while using it on your tablet; it prints the http://<ip>:8790/boards address to open.
rem If Windows Firewall prompts, allow Node.js on Private networks only.
title Story boards (LAN / tablet) - close this window to stop
cd /d "%~dp0"
node tools/dungeon_plotter.js --lan --open=/boards
pause
