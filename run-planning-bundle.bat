@echo off
setlocal
rem Builds the AI Studio planning bundle (dist\planning_bundle.txt) from tools\planning_bundle.json.
rem Double-click to select categories. The last successful interactive build is remembered.
rem Pass flags for a direct command-line build:
rem   run-planning-bundle.bat --with companions,crafting
rem   run-planning-bundle.bat --list
cd /d "%~dp0" || exit /b 1
if "%~1"=="" goto pick
node tools/build_planning_bundle.js %*
exit /b %errorlevel%

:pick
node tools/build_planning_bundle.js --interactive
set "bundle_status=%errorlevel%"
if "%bundle_status%"=="2" exit /b 0
if "%bundle_status%"=="0" if exist dist\planning_bundle.txt explorer /select,"dist\planning_bundle.txt"
pause
exit /b %bundle_status%
