@echo off
setlocal EnableExtensions
rem ============================================================
rem  SPArK - spusti hlavni web (slozku demo) pro celou sit
rem  Osetreno: chybici Python (auto-stahnuti + ticha instalace),
rem  Microsoft Store stub pythonu, 32/64 bit, firewall, porty
rem ============================================================
cd /d "%~dp0"

echo.
echo  === SPArK - lokalni server ===
echo.

rem ---------- 1) Najdi pouzitelny Python ----------
set "PYEXE="
set "PYOPT="

where py >nul 2>nul
if not errorlevel 1 (
    py -3 -c "import sys" >nul 2>nul
    if not errorlevel 1 (
        set "PYEXE=py"
        set "PYOPT=-3"
    )
)

rem python v PATH, ale preskocime stub z WindowsApps (ten spusti obchod)
if not defined PYEXE (
    for /f "delims=" %%i in ('where python 2^>nul') do (
        if not defined PYEXE (
            echo %%~i | findstr /i "WindowsApps" >nul
            if errorlevel 1 (
                "%%~i" -c "import sys" >nul 2>nul
                if not errorlevel 1 set "PYEXE=%%~i"
            )
        )
    )
)

rem Python nainstalovany, ale chybi v PATH - znamele instalacni cesty
if not defined PYEXE (
    for /d %%d in ("%LOCALAPPDATA%\Programs\Python\Python3*") do (
        if not defined PYEXE if exist "%%d\python.exe" set "PYEXE=%%d\python.exe"
    )
)
if not defined PYEXE (
    for /d %%d in ("C:\Python3*") do (
        if not defined PYEXE if exist "%%d\python.exe" set "PYEXE=%%d\python.exe"
    )
)
if not defined PYEXE if exist "%SYSTEMROOT%\python.exe" set "PYEXE=%SYSTEMROOT%\python.exe"

if defined PYEXE (
    echo  [1/3] Python nalezen: %PYEXE%
    goto firewall
)

rem ---------- 2) Python chybi - stahneme a nainstalujeme ----------
echo  [1/3] Python nenalezen - stahuji a ticho instaluji ...
echo        Stahovani cca 25 MB, trva to chvili.
set "PYVER=3.12.7"
set "ARCH=amd64"
if /i "%PROCESSOR_ARCHITECTURE%"=="x86" set "ARCH="
set "PYSETUP=%TEMP%\python-%PYVER%.exe"
if not "%ARCH%"=="" (
    set "PYURL=https://www.python.org/ftp/python/%PYVER%/python-%PYVER%-%ARCH%.exe"
) else (
    set "PYURL=https://www.python.org/ftp/python/%PYVER%/python-%PYVER%.exe"
)

set "OK_DL="
set "ZKUS=0"
:dl
set /a ZKUS+=1
powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -Uri '%PYURL%' -OutFile '%PYSETUP%'" >nul 2>nul
if exist "%PYSETUP%" (
    for %%F in ("%PYSETUP%") do if %%~zF GEQ 20000000 set "OK_DL=1"
)
if defined OK_DL goto instalace
if %ZKUS% LSS 2 (
    echo        Stahovani selhalo, zkousim znovu ...
    del "%PYSETUP%" >nul 2>nul
    goto dl
)
echo.
echo  CHYBA: Nepodarilo se stahnout Python. Zkontroluj pripojeni k internetu.
echo  Rucni zpusob: stahni a nainstaluj z
echo      %PYURL%
echo  (pri instalaci zaskrtni Add Python to PATH) a spust tento soubor znovu.
pause
exit /b 1

:instalace
echo        Instaluji Python ...
start /wait "" "%PYSETUP%" /quiet InstallAllUsers=0 PrependPath=1 Include_launcher=1 Include_test=0 Include_doc=0 Include_tcltk=0
del "%PYSETUP%" >nul 2>nul

set "PYEXE="
for /d %%d in ("%LOCALAPPDATA%\Programs\Python\Python3*") do (
    if not defined PYEXE if exist "%%d\python.exe" set "PYEXE=%%d\python.exe"
)
if not defined PYEXE (
    for /d %%d in ("C:\Python3*") do (
        if not defined PYEXE if exist "%%d\python.exe" set "PYEXE=%%d\python.exe"
    )
)
if not defined PYEXE (
    echo.
    echo  CHYBA: Ticha instalace Pythonu se nepodarila.
    echo  Nainstaluj rucne z https://www.python.org/downloads/
    echo  (zaskrtni Add Python to PATH) a spust tento soubor znovu.
    pause
    exit /b 1
)
echo        Python nainstalovan: %PYEXE%

:firewall
rem ---------- 3) Firewall pravidlo pro sit ----------
netsh advfirewall firewall show rule name=SPArK-Web | findstr /i "SPArK-Web" >nul
if not errorlevel 1 goto server

echo  [2/3] Pridavam pravidlo do Windows firewallu ...
echo        (moze se zobrit okno o opravnici - potvr)
powershell -NoProfile -Command "Start-Process -FilePath netsh.exe -ArgumentList 'advfirewall firewall add rule name=SPArK-Web dir=in action=allow protocol=TCP localport=8000-8099 profile=private,domain' -Verb RunAs -Wait" >nul 2>&1
netsh advfirewall firewall show rule name=SPArK-Web | findstr /i "SPArK-Web" >nul
if not errorlevel 1 (
    echo        Firewall pravidlo pridano.
) else (
    echo        Pozor: pravidlo se nepodarilo pridat, UAC bylo zamitnuto.
    echo        Pokud se ostatni nedostanou, povol Python rucne ve firewallu.
)

:server
rem ---------- 4) Spust server ----------
echo  [3/3] Spoustim web ...
echo.
"%PYEXE%" %PYOPT% serve.py
echo.
echo  Server skoncil.
pause
exit /b 0
