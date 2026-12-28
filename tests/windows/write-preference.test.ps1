$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot '../../examples/windows/write-preference.ps1')

# Simulated registry only. No account access is needed for these cases.
function New-ExampleKey {
    $key = [pscustomobject]@{ Values = @{ Other = 'keep' }; Kinds = @{}; Writes = 0 }
    Add-Member -InputObject $key -MemberType ScriptMethod -Name GetValueNames -Value { @($this.Values.Keys) }
    Add-Member -InputObject $key -MemberType ScriptMethod -Name GetValueKind -Value { $this.Kinds[$args[0]] }
    Add-Member -InputObject $key -MemberType ScriptMethod -Name GetValue -Value { $this.Values[$args[0]] }
    Add-Member -InputObject $key -MemberType ScriptMethod -Name SetValue -Value {
        $this.Writes++
        $this.Values[$args[0]] = $args[1]
        $this.Kinds[$args[0]] = $args[2]
    }
    return $key
}

$pref = 'PreferTrueBlackInDarkMode'
$cases = 0
foreach ($enabled in @($true, $false)) {
    foreach ($case in @(@('DWord', 2), @('DWord', 0), @('String', '1'), @('QWord', 1))) {
        $key = New-ExampleKey
        $key.Values['schemaVersion'] = $case[1]
        $key.Kinds['schemaVersion'] = [Microsoft.Win32.RegistryValueKind]$case[0]
        if (!$enabled) { $key.Values[$pref] = 1 }
        try {
            Set-OpenAppearanceValue -Key $key -Enabled $enabled
            throw 'Unexpected success'
        } catch {
            if ($_.Exception.Message -notlike 'Unsupported appearance schema*') { throw }
        }
        if ($key.Writes -ne 0) { throw 'Unsupported key modified' }
        $cases++
    }
    foreach ($existing in @($true, $false)) {
        $key = New-ExampleKey
        if ($existing) {
            $key.Values['SchemaVersion'] = 1
            $key.Kinds['SchemaVersion'] = [Microsoft.Win32.RegistryValueKind]::DWord
        }
        Set-OpenAppearanceValue -Key $key -Enabled $enabled
        if ($key.Values[$pref] -ne [int]$enabled -or $key.Kinds[$pref] -ne 'DWord' -or
            $key.Values['SchemaVersion'] -ne 1 -or $key.Kinds['SchemaVersion'] -ne 'DWord' -or
            $key.Values.Other -ne 'keep' -or $key.Writes -ne (2 - [int]$existing)) {
            throw 'Unexpected supported write'
        }
        $cases++
    }
}
Write-Output "$cases isolated writer cases passed"
