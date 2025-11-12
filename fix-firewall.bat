@echo off
echo ========================================
echo  Adding Firewall Rule for Port 3000
echo ========================================
echo.

REM Check for admin privileges
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Running with Administrator privileges...
    echo.
) else (
    echo ERROR: This script requires Administrator privileges!
    echo Please right-click and select "Run as administrator"
    echo.
    pause
    exit /b 1
)

echo Removing old rule if exists...
netsh advfirewall firewall delete rule name="React Dev Server" >nul 2>&1
netsh advfirewall firewall delete rule name="Node.js Server" >nul 2>&1

echo Adding new firewall rule for TCP port 3000...
netsh advfirewall firewall add rule name="React Dev Server" dir=in action=allow protocol=TCP localport=3000 enable=yes profile=any

if %errorLevel% == 0 (
    echo.
    echo ========================================
    echo  SUCCESS! Firewall rule added!
    echo ========================================
    echo.
    echo Port 3000 is now open for:
    echo  - Domain networks
    echo  - Private networks
    echo  - Public networks
    echo.
    echo Your app should be accessible at:
    echo  Local:    http://localhost:3000
    echo  Network:  http://192.168.144.1:3000
    echo.
) else (
    echo.
    echo ERROR: Failed to add firewall rule!
    echo Please check if you are running as Administrator.
    echo.
)

echo Press any key to exit...
pause >nul
