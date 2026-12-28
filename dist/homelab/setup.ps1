$ErrorActionPreference = "Stop"

Write-Host "CyberPath Authorized Homelab" -ForegroundColor Cyan
Write-Host "These targets bind only to 127.0.0.1 and must not be exposed to the internet." -ForegroundColor Yellow

if (Get-Command docker -ErrorAction SilentlyContinue) {
    docker compose up -d
} elseif (Get-Command wsl -ErrorAction SilentlyContinue) {
    wsl -d Ubuntu -- bash -lc "cd '/mnt/c/Users/Jayson/OneDrive/aking website/Desktop/CyberPath/homelab' && podman-compose up -d"
} else {
    throw "Neither Docker Desktop nor an available Podman/WSL environment was found."
}

Write-Host ""
Write-Host "Juice Shop: http://127.0.0.1:3000" -ForegroundColor Green
Write-Host "DVWA:       http://127.0.0.1:8083" -ForegroundColor Green
Write-Host "CyberLab:   http://127.0.0.1:8084" -ForegroundColor Green
Write-Host ""
Write-Host "Stop the lab with: docker compose down" -ForegroundColor Cyan
