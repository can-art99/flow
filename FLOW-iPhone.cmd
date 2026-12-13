@echo off
setlocal
title FLOW - iPhone / Expo Go
cd /d "%~dp0mobile" || goto failed
where node.exe >nul 2>nul || goto missing
where npm.cmd >nul 2>nul || goto missing
node -e "const [major,minor]=process.versions.node.split('.').map(Number);process.exit((major===22&&minor>=13)||(major===24&&minor>=3)||major>=26?0:1)" || goto missing

echo FLOW / LUMEN - Expo Go
if exist node_modules\.bin\expo.cmd goto login
echo Ilk kurulum birkac dakika surebilir. Bu pencereyi kapatmayin.
call npm.cmd ci --no-audit --no-fund
if errorlevel 1 goto failed

:login
echo iPhone'daki Expo Go ile ayni hesapta oturum acin.
call node_modules\.bin\expo.cmd login --browser
if errorlevel 1 goto failed
echo Bilgisayar ve iPhone ayni Wi-Fi aginda olmali.
echo iPhone kamerasi ile QR kodu okutun. Test boyunca pencere acik kalsin.
call node_modules\.bin\expo.cmd start --go --lan
if errorlevel 1 goto failed
exit /b 0

:missing
echo Once https://nodejs.org/ adresinden guncel Node.js LTS surumunu kurun.
echo Ardindan bu dosyayi tekrar acin.
pause
exit /b 1

:failed
echo FLOW baslatilamadi. ZIP arsivinin tamamini bir klasore cikardiginizdan emin olun.
echo Hata ayrintilari yukarida. Yardim alirken sifre veya oturum bilgisi paylasmayin.
pause
exit /b 1
