@echo off
rem Builds the AI Studio planning bundle (dist\planning_bundle.txt) from tools\planning_bundle.json.
rem Double-click for the default groups, or run from a terminal with the tool's options, for example:
rem   run-planning-bundle.bat --with companions
rem   run-planning-bundle.bat --list
cd /d "%~dp0"
node tools/build_planning_bundle.js %*
if not errorlevel 1 if exist dist\planning_bundle.txt explorer /select,"dist\planning_bundle.txt"
pause
