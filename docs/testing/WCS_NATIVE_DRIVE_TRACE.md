# WCS-3A · read the native drive code

The clearance trial blocked the requested input, and the actor still traversed the authoritative native path. To locate the earlier point where the destination is chosen, provide the small code ranges for the known drive and walk functions. This collection reads the same NWN:EE executable used for the earlier test.

1. Restore the production DLL if the clearance preview is still installed. Close the game and paste section 4 of the [preview guide](WCS_CLEARANCE_PREVIEW_REVIEW.md). The success marker is `WCS_PRODUCTION_BASELINE_RESTORED`.
2. Open regular PowerShell and paste the entire block below. It checks the installed executable's exact SHA-256, locates the five known code ranges through its PE unwind table, and writes a ZIP to your Desktop. No compiler or administrator access is needed. The executable and game files are opened for reading.
3. Attach the printed **Peninsula-native-drive-…zip**. It contains a manifest and only the function ranges found. If PowerShell stops, paste the exact error text. If an entry cannot be resolved, the manifest records it as missing so the other ranges can still be used.

```powershell
$ErrorActionPreference = 'Stop'
$exe = 'D:\SteamLibrary\steamapps\common\Neverwinter Nights\bin\win32\nwmain.exe'
$expected = '3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a'
$image = [IO.File]::ReadAllBytes($exe)
$hashProvider = [Security.Cryptography.SHA256]::Create()
try {
    $sha = [BitConverter]::ToString($hashProvider.ComputeHash($image)).Replace('-', '').ToLowerInvariant()
} finally {
    $hashProvider.Dispose()
}
if ($sha -ne $expected) { throw "Unexpected nwmain.exe SHA-256 $sha" }

function Read-U16([long]$At) {
    if ($At -lt 0 -or $At -gt $image.Length - 2) { throw 'Invalid PE offset' }
    [BitConverter]::ToUInt16($image, [int]$At)
}
function Read-U32([long]$At) {
    if ($At -lt 0 -or $At -gt $image.Length - 4) { throw 'Invalid PE offset' }
    [BitConverter]::ToUInt32($image, [int]$At)
}
$pe = Read-U32 0x3c
$opt = [long]$pe + 24
if ((Read-U16 0) -ne 0x5a4d -or (Read-U32 $pe) -ne 0x4550 -or
    (Read-U16 ($pe + 4)) -ne 0x8664 -or (Read-U16 $opt) -ne 0x20b) {
    throw 'Expected a Windows x64 PE executable'
}
$sectionCount = Read-U16 ($pe + 6)
$optSize = Read-U16 ($pe + 20)
if ($sectionCount -eq 0 -or $sectionCount -gt 96 -or $optSize -lt 144 -or
    (Read-U32 ($opt + 108)) -lt 4) { throw 'Missing PE section or exception directory' }
$sections = for ($i = 0; $i -lt $sectionCount; $i++) {
    $at = $opt + $optSize + 40 * $i
    [pscustomobject]@{
        Rva = [long](Read-U32 ($at + 12))
        Size = [long](Read-U32 ($at + 16))
        Raw = [long](Read-U32 ($at + 20))
        Flags = Read-U32 ($at + 36)
    }
}
function Get-RawOffset([long]$Rva, [long]$Size, [bool]$Code) {
    foreach ($section in $sections) {
        $delta = $Rva - $section.Rva
        if ($delta -lt 0 -or $Size -le 0 -or $delta + $Size -gt $section.Size) { continue }
        if ($Code -and (($section.Flags -band 0x20000000) -eq 0)) { continue }
        $fileOffset = $section.Raw + $delta
        if ($fileOffset + $Size -le $image.Length) { return [int]$fileOffset }
    }
    throw ('Unmapped PE range at RVA 0x{0:x}' -f $Rva)
}
$pdataLength = [long](Read-U32 ($opt + 140))
$pdata = Get-RawOffset (Read-U32 ($opt + 136)) $pdataLength $false
if (($pdataLength % 12) -ne 0) { throw 'Unexpected x64 exception table length' }
$anchors = [ordered]@{
    UpdateDriveMode = 0x6f1e40
    DrivePlayer = 0x6ea9e0
    DriveControl = 0x7bf980
    TurnOffKeyboardModal = 0x6e5d80
    WalkUpdateLocation = 0x8114d0
}
$found = @{}
for ($at = [long]$pdata; $at -lt $pdata + $pdataLength; $at += 12) {
    $begin = Read-U32 $at
    $end = Read-U32 ($at + 4)
    foreach ($name in $anchors.Keys) {
        if ($begin -le $anchors[$name] -and $end -gt $anchors[$name] -and
            (!$found.ContainsKey($name) -or $begin -ge $found[$name].Begin)) {
            $found[$name] = @{ Begin = $begin; End = $end }
        }
    }
}
$dir = Join-Path ([IO.Path]::GetTempPath()) ('wcs-native-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $dir | Out-Null
$entries = foreach ($name in $anchors.Keys) {
    $range = $found[$name]
    if (!$range -or $range.End - $range.Begin -gt 32768) {
        [ordered]@{ name = $name; anchorRva = $anchors[$name]; status = 'unresolved' }
        continue
    }
    $length = [int]($range.End - $range.Begin)
    $offset = Get-RawOffset $range.Begin $length $true
    $code = New-Object byte[] $length
    [Array]::Copy($image, $offset, $code, 0, $length)
    [IO.File]::WriteAllBytes((Join-Path $dir ($name + '.bin')), $code)
    [ordered]@{
        name = $name; anchorRva = $anchors[$name]; status = 'exported'
        beginRva = $range.Begin; endRva = $range.End; bytes = $length
    }
}
[ordered]@{
    game = '8193.37-17'; executableSha256 = $sha
    imageBase = [BitConverter]::ToUInt64($image, [int]($opt + 24))
    functions = @($entries)
} | ConvertTo-Json -Depth 5 | Set-Content -Encoding UTF8 (Join-Path $dir 'manifest.json')
$desktop = [Environment]::GetFolderPath('DesktopDirectory')
$zip = Join-Path $desktop ('Peninsula-native-drive-{0}.zip' -f (Get-Date -Format 'yyyyMMdd-HHmmss'))
Compress-Archive -Path (Join-Path $dir '*') -DestinationPath $zip
Write-Output $zip
```

The next source review pairs the bounded ranges with the pinned CX symbol map and existing camera-drive code. It checks where the destination for native DrivePlayer and the outgoing DriveControl command originates, and whether a native completion or shorter destination can preserve both client prediction and server ownership. The WalkUpdateLocation range provides the consumption side for comparison. Confirm the ABI and call ownership before proposing any new runtime hook. [Pinned native symbol anchors](https://github.com/Hyperbog/cx/blob/fce7cfe/docs/windows-symbols.md)
