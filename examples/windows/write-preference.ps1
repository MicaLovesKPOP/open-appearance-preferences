function Set-OpenAppearanceValue {
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)] $Key,
        [Parameter(Mandatory)] [bool] $Enabled
    )

    $ErrorActionPreference = 'Stop'
    $schema = 'SchemaVersion'
    $dword = [Microsoft.Win32.RegistryValueKind]::DWord
    if ($Key.GetValueNames() -contains $schema) {
        if ($Key.GetValueKind($schema) -ne $dword -or $Key.GetValue($schema) -ne 1) {
            throw 'Unsupported appearance schema. Leave the existing settings intact.'
        }
    } else {
        $Key.SetValue($schema, 1, $dword)
    }
    $Key.SetValue('PreferTrueBlackInDarkMode', [int]$Enabled, $dword)
}
