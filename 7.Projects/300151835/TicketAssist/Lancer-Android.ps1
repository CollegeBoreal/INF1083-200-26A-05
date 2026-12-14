$ErrorActionPreference = 'Stop'

$sdkLocal = Join-Path $env:USERPROFILE 'AppData\Local\Android\Sdk'
$javaStudio = Join-Path $env:ProgramFiles 'Android\Android Studio\jbr'

if (-not $env:ANDROID_HOME -and (Test-Path -LiteralPath $sdkLocal)) {
    $env:ANDROID_HOME = $sdkLocal
}
if (-not $env:JAVA_HOME -and (Test-Path -LiteralPath $javaStudio)) {
    $env:JAVA_HOME = $javaStudio
}

Set-Location -LiteralPath (Join-Path $PSScriptRoot 'TicketAssistApp')
npm.cmd install --no-audit --no-fund
if ($LASTEXITCODE -ne 0) { throw 'Impossible d’installer les dépendances.' }

npm.cmd exec --yes --package=nativescript -- ns run android
if ($LASTEXITCODE -ne 0) { throw 'Le lancement Android a échoué.' }
