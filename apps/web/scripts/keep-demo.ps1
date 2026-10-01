param([switch]$Check)
$ErrorActionPreference = 'Stop'
$demoRoot = (Resolve-Path (Join-Path $PSScriptRoot '../../..')).Path
Set-Location -LiteralPath $demoRoot
$stateDir = Join-Path $demoRoot '.demo'
if ($Check) {
  $url = (Get-Content "$stateDir/url.txt").Trim()
  foreach ($path in @('/', '/menu', '/admin')) {
    $r = Invoke-WebRequest -Uri ($url + $path) -SkipHttpErrorCheck -TimeoutSec 15
    $expected = if ($path -eq '/admin') { 404 } else { 200 }
    if ($r.StatusCode -ne $expected) { throw "$path returned $($r.StatusCode)" }
  }
  Write-Output "PASS: $url is reachable; admin remains private."
  exit
}
$env:PUBLIC_DEMO = 'true'
$env:SKIP_DB_MIGRATIONS = 'true'
$env:NEXT_PUBLIC_SITE_URL = (Get-Content "$stateDir/url.txt").Trim()
$env:S3_ENDPOINT = 'http://127.0.0.1:8333'
$env:INTERNAL_URL = 'http://localhost:3101'
$env:PORT = '3101'
$env:HOSTNAME = 'localhost'
$env:NODE_OPTIONS = '--no-deprecation'
Get-Content 'apps/web/.env' | ForEach-Object {
  if ($_ -match '^DATABASE_URL=(.*)$') { $env:DATABASE_URL = $matches[1].Trim('"', "'").Replace('localhost', '127.0.0.1') }
}
$serverArg = '"' + (Join-Path $demoRoot 'apps/web/.next/standalone/apps/web/server.js') + '"'
$credentialsArg = '"' + (Join-Path $stateDir 'credentials.json') + '"'

# ponytail: keep the current local build alive; hosted deployment is needed while this PC is off.
# While this loop runs the PC must not idle-sleep (process-scoped request; no power settings change).
Add-Type -Namespace Demo -Name Power -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint esFlags);'
[void][Demo.Power]::SetThreadExecutionState([uint32]'0x80000001') # ES_CONTINUOUS | ES_SYSTEM_REQUIRED
while (-not (Test-Path "$stateDir/stop")) {
  $app = Get-Process -Id ([int](Get-Content "$stateDir/app.pid")) -ErrorAction SilentlyContinue
  if (-not $app -or $app.ProcessName -ne 'node') {
    $app = Start-Process -FilePath (Get-Command node.exe).Source -ArgumentList @($serverArg) -WindowStyle Hidden -RedirectStandardOutput "$stateDir/app.stdout.log" -RedirectStandardError "$stateDir/app.stderr.log" -PassThru
    $app.Id | Set-Content "$stateDir/app.pid"
  }
  $tunnel = Get-Process -Id ([int](Get-Content "$stateDir/tunnel.pid")) -ErrorAction SilentlyContinue
  if (-not $tunnel -or $tunnel.ProcessName -ne 'cloudflared') {
    $tunnelId = (Get-Content "$stateDir/id.txt").Trim()
    $tunnel = Start-Process -FilePath 'C:\Program Files (x86)\cloudflared\cloudflared.exe' -ArgumentList @('tunnel', '--no-autoupdate', '--protocol', 'http2', '--edge-ip-version', '4', '--url', 'http://localhost:3101', 'run', '--credentials-file', $credentialsArg, $tunnelId) -WindowStyle Hidden -RedirectStandardOutput "$stateDir/tunnel.stdout.log" -RedirectStandardError "$stateDir/tunnel.stderr.log" -PassThru
    $tunnel.Id | Set-Content "$stateDir/tunnel.pid"
  }
  Start-Sleep -Seconds 5
}
