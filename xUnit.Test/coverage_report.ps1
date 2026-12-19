#Requires -Version 5.1
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Continue'

$scriptDirectory = $PSScriptRoot
$repositoryRoot  = (Resolve-Path (Join-Path $scriptDirectory '..')).Path
$testProject     = Join-Path $scriptDirectory 'xUnit.Test.csproj'
$resultsRoot     = Join-Path $scriptDirectory 'TestResults'
$runId           = (Get-Date).ToUniversalTime().ToString('yyyyMMddTHHmmssZ')
$runResults      = Join-Path $resultsRoot "coverage-$runId"
$reportDirectory = Join-Path $resultsRoot 'coveragereport'

if (-not (Get-Command reportgenerator -ErrorAction SilentlyContinue)) {
    [Console]::Error.WriteLine('Erro: reportgenerator não está instalado ou não está no PATH.')
    exit 127
}

New-Item -ItemType Directory -Path $runResults -Force | Out-Null

Write-Host 'Executando a suíte xUnit com coleta de cobertura...'
dotnet test $testProject `
    --results-directory $runResults `
    --collect:'XPlat Code Coverage' `
    --logger 'console;verbosity=minimal'
$testExitCode = $LASTEXITCODE

$coverageFile = Get-ChildItem -Path $runResults -Recurse -File -Filter 'coverage.cobertura.xml' |
    Select-Object -First 1
if (-not $coverageFile) {
    [Console]::Error.WriteLine("Erro: o dotnet test não produziu coverage.cobertura.xml em $runResults.")
    exit 1
}

New-Item -ItemType Directory -Path $reportDirectory -Force | Out-Null

$sourceDirs = @(
    'src\Application'
    'src\Domain'
    'src\Infrastructure'
    'src\Repository'
    'src\CrossCutting'
    'AppServer'
    'migrations\DataSeeders'
) | ForEach-Object { Join-Path $repositoryRoot $_ }

reportgenerator `
    "-reports:$($coverageFile.FullName)" `
    "-targetdir:$reportDirectory" `
    '-reporttypes:Html;Cobertura;lcov' `
    '-filefilters:-**/obj/**' `
    "-sourcedirs:$($sourceDirs -join ';')"

Write-Host 'Relatórios de cobertura gerados:'
Write-Host "  HTML: $(Join-Path $reportDirectory 'index.html')"
Write-Host "  Cobertura: $(Join-Path $reportDirectory 'Cobertura.xml')"
Write-Host "  LCOV: $(Join-Path $reportDirectory 'lcov.info')"

exit $testExitCode