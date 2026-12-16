#!/usr/bin/env bash

set -uo pipefail

script_directory="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
repository_root="$(cd -- "$script_directory/.." && pwd)"
test_project="$script_directory/xUnit.Test.csproj"
results_root="$script_directory/TestResults"
run_id="$(date -u +%Y%m%dT%H%M%SZ)"
run_results="$results_root/coverage-$run_id"
report_directory="$results_root/coveragereport"

if ! command -v reportgenerator >/dev/null 2>&1; then
    echo "Erro: reportgenerator não está instalado ou não está no PATH." >&2
    exit 127
fi

mkdir -p "$run_results"

echo "Executando a suíte xUnit com coleta de cobertura..."
set +e
dotnet test "$test_project" \
    --results-directory "$run_results" \
    --collect:"XPlat Code Coverage" \
    --logger "console;verbosity=minimal"
test_exit_code=$?
set -e

coverage_file="$(find "$run_results" -type f -name 'coverage.cobertura.xml' -print -quit)"
if [[ -z "$coverage_file" || ! -f "$coverage_file" ]]; then
    echo "Erro: o dotnet test não produziu coverage.cobertura.xml em $run_results." >&2
    exit 1
fi

mkdir -p "$report_directory"
reportgenerator \
    "-reports:$coverage_file" \
    "-targetdir:$report_directory" \
    "-reporttypes:Html;Cobertura;lcov" \
    "-filefilters:-**/obj/**" \
    "-sourcedirs:$repository_root/src/Application;$repository_root/src/Domain;$repository_root/src/Infrastructure;$repository_root/src/Repository;$repository_root/src/CrossCutting;$repository_root/AppServer;$repository_root/migrations/DataSeeders"

echo "Relatórios de cobertura gerados:"
echo "  HTML: $report_directory/index.html"
echo "  Cobertura: $report_directory/Cobertura.xml"
echo "  LCOV: $report_directory/lcov.info"

exit "$test_exit_code"
