param(
    [Parameter(Mandatory = $true)]
    [bool]$Enabled
)

$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'write-preference.ps1')
$key = [Microsoft.Win32.Registry]::CurrentUser.CreateSubKey('Software\OpenAppearance\Preferences')
try {
    Set-OpenAppearanceValue -Key $key -Enabled $Enabled
} finally {
    if ($null -ne $key) { $key.Dispose() }
}
Write-Output "PreferTrueBlackInDarkMode = $Enabled"
