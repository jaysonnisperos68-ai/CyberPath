$ErrorActionPreference = "Stop"
$EvidenceDir = Join-Path $PSScriptRoot "evidence"
New-Item -ItemType Directory -Force -Path $EvidenceDir | Out-Null
$Timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$ReportPath = Join-Path $EvidenceDir "healthcheck-$Timestamp.json"

$Targets = @(
    @{ Name = "OWASP Juice Shop"; Url = "http://127.0.0.1:3000"; Container = "cyberpath-juice-shop" },
    @{ Name = "DVWA"; Url = "http://127.0.0.1:8083"; Container = "cyberpath-dvwa" }
)

$Results = foreach ($Target in $Targets) {
    $Http = $null
    $ErrorText = $null
    try {
        $Response = Invoke-WebRequest -Uri $Target.Url -Method Head -TimeoutSec 10 -UseBasicParsing
        $Http = [int]$Response.StatusCode
    } catch {
        $Http = 0
        $ErrorText = $_.Exception.Message
    }

    $Container = docker inspect --format "{{.State.Status}} {{.State.Health.Status}}" $Target.Container 2>$null

    [PSCustomObject]@{
        Name = $Target.Name
        Url = $Target.Url
        HttpStatus = $Http
        ContainerStatus = ($Container -join " ")
        Error = $ErrorText
        CheckedAt = (Get-Date).ToString("o")
    }
}

$Results | ConvertTo-Json -Depth 4 | Set-Content -Encoding UTF8 $ReportPath
$Results | Format-Table -AutoSize
Write-Host "Evidence saved to $ReportPath" -ForegroundColor Green
