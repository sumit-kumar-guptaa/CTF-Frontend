# Windows Firewall Rule for React Dev Server
# Run this script as Administrator

# Check for admin privileges
$currentPrincipal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
$isAdmin = $currentPrincipal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

if (-not $isAdmin) {
    Write-Host "ERROR: This script requires Administrator privileges!" -ForegroundColor Red
    Write-Host "Please right-click the script and select 'Run as Administrator'" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Press any key to exit..."
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
    exit
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Adding Firewall Rule for Port 3000" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Remove old rules if they exist
Write-Host "Removing old rules if they exist..." -ForegroundColor Yellow
Remove-NetFirewallRule -DisplayName "React Dev Server" -ErrorAction SilentlyContinue
Remove-NetFirewallRule -DisplayName "Node.js Server" -ErrorAction SilentlyContinue

# Add inbound rule for port 3000
Write-Host "Adding new firewall rule for TCP port 3000..." -ForegroundColor Green

try {
    New-NetFirewallRule `
        -DisplayName "React Dev Server" `
        -Direction Inbound `
        -LocalPort 3000 `
        -Protocol TCP `
        -Action Allow `
        -Enabled True `
        -Profile Any `
        -ErrorAction Stop

    Write-Host ""
    Write-Host "========================================" -ForegroundColor Green
    Write-Host " SUCCESS! Firewall rule added!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Port 3000 is now open for:" -ForegroundColor Cyan
    Write-Host "  - Domain networks" -ForegroundColor White
    Write-Host "  - Private networks" -ForegroundColor White
    Write-Host "  - Public networks" -ForegroundColor White
    Write-Host ""
    Write-Host "Your app should be accessible at:" -ForegroundColor Yellow
    Write-Host "  Local:    http://localhost:3000" -ForegroundColor White
    Write-Host "  Network:  http://192.168.144.1:3000" -ForegroundColor White
    Write-Host ""
} catch {
    Write-Host ""
    Write-Host "ERROR: Failed to add firewall rule!" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
}

Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
