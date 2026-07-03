@echo off
setlocal

cd /d "%~dp0"

set "NODE_EXE="
set "BUNDLED_NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"

if exist "%BUNDLED_NODE%" (
  set "NODE_EXE=%BUNDLED_NODE%"
) else (
  for /f "delims=" %%N in ('where node 2^>nul') do (
    if not defined NODE_EXE set "NODE_EXE=%%N"
  )
)

if not defined NODE_EXE (
  echo Node.js was not found.
  echo Install Node.js LTS from https://nodejs.org, then run this file again.
  pause
  exit /b 1
)

if not exist "node_modules\next\dist\bin\next" (
  echo App dependencies are missing.
  echo Install Node.js LTS from https://nodejs.org, then open Command Prompt in this folder and run:
  echo npm install
  pause
  exit /b 1
)

echo Preparing One Tap Decision...
echo This may take a minute the first time.
echo.

"%NODE_EXE%" "node_modules\next\dist\bin\next" build
if errorlevel 1 (
  echo.
  echo Build failed. Check the message above, then try again.
  pause
  exit /b 1
)

echo.
echo Starting One Tap Decision...
echo Open http://localhost:3000/dashboard in your browser.
echo Keep this window open while using the app.
echo.

"%NODE_EXE%" "local-server.cjs"
pause
