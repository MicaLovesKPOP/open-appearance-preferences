param([Parameter(Mandatory)][string]$Audio, [Parameter(Mandatory)][string]$Wind)
$ErrorActionPreference = 'Stop'
$id = [guid]::NewGuid().ToString()
$test = "HKCU:\Software\OpenAppearanceTest-$id"
dotnet build $PSScriptRoot -c Release -v:q
if ($LASTEXITCODE) { throw 'Build failed' }
function Test-Pilot($assembly, $operation, $expected) {
    dotnet "$PSScriptRoot\bin\Release\net8.0-windows\Verify.dll" $id $assembly $operation $expected
    if ($LASTEXITCODE) { throw "$operation failed" }
}
try {
    Test-Pilot $Wind read false
    Test-Pilot $Audio write true
    Test-Pilot $Wind read true
    Test-Pilot $Audio write false
    Test-Pilot $Wind read false
    foreach ($bad in 2,16,'1') {
        $kind = if ($bad -is [string]) { 'String' } else { 'DWord' }
        New-ItemProperty $test -Name PreferTrueBlackInDarkMode -PropertyType $kind -Value $bad -Force | Out-Null
        Test-Pilot $Wind read false
    }
} finally {
    if (Test-Path $test) { Remove-Item $test -Force }
}
