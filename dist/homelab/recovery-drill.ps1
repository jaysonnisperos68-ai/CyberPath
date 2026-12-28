$ErrorActionPreference = "Stop"

Write-Host "CyberPath Recovery Drill" -ForegroundColor Cyan
Write-Host "This restores the authorized local lab from container definitions." -ForegroundColor Yellow

if (Get-Command docker -ErrorAction SilentlyContinue) {
    docker compose down
    docker compose pull
    docker compose up -d
} elseif (Get-Command wsl -ErrorAction SilentlyContinue) {
    wsl -d Ubuntu -- bash -lc "cd '/mnt/c/Users/Jayson/OneDrive/aking website/Desktop/CyberPath/homelab' && podman-compose down && podman-compose pull && podman-compose up -d"
} else {
    throw "Neither Docker Desktop nor an available Podman/WSL environment was found."
}

$Targets = @(
    "http://127.0.0.1:3000",
    "http://127.0.0.1:8083",
    "http://127.0.0.1:8084"
)

foreach ($Target in $Targets) {
    for ($Attempt = 1; $Attempt -le 30; $Attempt++) {
        try {
            $Response = Invoke-WebRequest -Uri $Target -Method Head -TimeoutSec 5 -UseBasicParsing
            Write-Host "Recovered $Target (HTTP $([int]$Response.StatusCode))" -ForegroundColor Green
            break
        } catch {
            Start-Sleep -Seconds 2
            if ($Attempt -eq 30) { throw "Recovery verification failed for $Target" }
        }
    }
}
