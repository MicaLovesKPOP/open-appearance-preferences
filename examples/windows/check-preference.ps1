$Path = 'HKCU:\Software\OpenAppearance\Preferences'
$Name = 'PreferTrueBlackInDarkMode'
try {
    $Value = Get-ItemPropertyValue -Path $Path -Name $Name -ErrorAction Stop
    if ($Value -is [int] -and $Value -eq 1) {
        Write-Output 'PreferTrueBlackInDarkMode is enabled.'
        exit 0
    }
} catch {
    Write-Output 'The shared preference is missing or unreadable.'
    exit 1
}
Write-Output 'PreferTrueBlackInDarkMode is not enabled.'
exit 1
