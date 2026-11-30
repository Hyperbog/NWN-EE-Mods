# WCS-3A · collect the native destination code

**Collection complete.** The revised ZIP was analyzed alongside the official dedicated builds. Use the [native path report](RESULTS/2026-11-29-WCS-3A-native-path-authority.md) for the current decision. The commands below record how the client evidence was obtained.

The first ZIP identified the exact game build and included the movement message writer and the walk routine. Windows divides parts of the destination-producing functions into separate unwind ranges. The first collector stopped before those functions calculated the destination. This revised block collects bounded code windows which include the observed branch targets.

1. Open PowerShell on the same Windows machine. Leave the production DLL in place.
2. Paste the entire block below and press Enter. It reads the existing NWN:EE executable, checks its SHA-256 and writes small code windows to a ZIP on your Desktop.
3. Attach the printed **Peninsula-native-destination-…zip**. If PowerShell stops, paste the exact error text. There is no game launch, DLL swap or compiler step.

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
if ($sectionCount -eq 0 -or $sectionCount -gt 96 -or $optSize -lt 112) { throw 'Missing PE section table' }
$sections = for ($i = 0; $i -lt $sectionCount; $i++) {
    $at = $opt + $optSize + 40 * $i
    [pscustomobject]@{
        Rva = [long](Read-U32 ($at + 12))
        Size = [long](Read-U32 ($at + 16))
        Raw = [long](Read-U32 ($at + 20))
        Flags = Read-U32 ($at + 36)
    }
}
function Get-RawOffset([long]$Rva, [long]$Size) {
    foreach ($section in $sections) {
        $delta = $Rva - $section.Rva
        if ($delta -lt 0 -or $Size -le 0 -or $delta + $Size -gt $section.Size) { continue }
        if (($section.Flags -band 0x20000000) -eq 0) { continue }
        $fileOffset = $section.Raw + $delta
        if ($fileOffset + $Size -le $image.Length) { return [int]$fileOffset }
    }
    throw ('Unmapped PE range at RVA 0x{0:x}' -f $Rva)
}
$windows = [ordered]@{
    UpdateDriveMode = @{ Start = 0x6f1e40; Length = 0xc00 }
    DrivePlayer = @{ Start = 0x6ea9e0; Length = 0x600 }
    TurnOffKeyboardModal = @{ Start = 0x6e5d80; Length = 0x200 }
    WalkPlayerToPoint = @{ Start = 0x6f3650; Length = 0x900 }
}
$dir = Join-Path ([IO.Path]::GetTempPath()) ('wcs-destination-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $dir | Out-Null
$entries = foreach ($name in $windows.Keys) {
    $range = $windows[$name]
    $offset = Get-RawOffset $range.Start $range.Length
    $code = New-Object byte[] $range.Length
    [Array]::Copy($image, $offset, $code, 0, $range.Length)
    [IO.File]::WriteAllBytes((Join-Path $dir ($name + '.bin')), $code)
    [ordered]@{
        name = $name; beginRva = $range.Start
        endRva = $range.Start + $range.Length; bytes = $range.Length
    }
}
[ordered]@{
    schema = 2; game = '8193.37-17'; executableSha256 = $sha
    imageBase = [BitConverter]::ToUInt64($image, [int]($opt + 24))
    codeWindows = @($entries)
} | ConvertTo-Json -Depth 5 | Set-Content -Encoding UTF8 (Join-Path $dir 'manifest.json')
$desktop = [Environment]::GetFolderPath('DesktopDirectory')
$zip = Join-Path $desktop ('Peninsula-native-destination-{0}.zip' -f (Get-Date -Format 'yyyyMMdd-HHmmss'))
Compress-Archive -Path (Join-Path $dir '*') -DestinationPath $zip
Write-Output $zip
```

Each window begins at a documented RVA and is mapped to an executable PE section. Its end is a collection limit. Follow the routine's control flow and stop at its actual exits. Keep the supplied ZIP private. [Pinned native symbol anchors](https://github.com/Hyperbog/cx/blob/fce7cfe/docs/windows-symbols.md)
