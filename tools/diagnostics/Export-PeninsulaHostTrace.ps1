[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [string]$Executable,
    [string]$OutputDirectory = [Environment]::GetFolderPath('DesktopDirectory')
)

$ErrorActionPreference = 'Stop'
$clientHash = '3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a'
$referenceHash = '98951511ae7d06a251355f12d4f3e4b96269a2414fa3058e641afd70098690f6'
$image = [IO.File]::ReadAllBytes($Executable)
$hasher = [Security.Cryptography.SHA256]::Create()
try {
    $sha = [BitConverter]::ToString($hasher.ComputeHash($image)).Replace('-', '').ToLowerInvariant()
} finally {
    $hasher.Dispose()
}
if ($sha -ne $clientHash -and $sha -ne $referenceHash) {
    throw "Unexpected NWN:EE executable SHA-256 $sha"
}
if (![IO.Directory]::Exists($OutputDirectory)) {
    throw "Output directory does not exist. Pass -OutputDirectory with an existing path."
}

function Read-U16([long]$At) {
    if ($At -lt 0 -or $At -gt $image.Length - 2) { throw "Invalid PE offset $At" }
    [BitConverter]::ToUInt16($image, [int]$At)
}

function Read-U32([long]$At) {
    if ($At -lt 0 -or $At -gt $image.Length - 4) { throw "Invalid PE offset $At" }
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
if ($sectionCount -eq 0 -or $sectionCount -gt 96 -or $optSize -lt 120) { throw 'Invalid PE section table' }
$sections = for ($i = 0; $i -lt $sectionCount; $i++) {
    $at = $opt + $optSize + 40 * $i
    $rawSize = [long](Read-U32 ($at + 16))
    $virtualSize = [long](Read-U32 ($at + 8))
    $flags = Read-U32 ($at + 36)
    [pscustomobject]@{
        Rva = [long](Read-U32 ($at + 12))
        Size = [Math]::Min($rawSize, $virtualSize)
        Raw = [long](Read-U32 ($at + 20))
        Executable = ($flags -band 0x20000000) -ne 0
    }
}

function Find-Range([long]$Rva, [long]$Size, [switch]$Code) {
    foreach ($section in $sections) {
        $delta = $Rva - $section.Rva
        if ($delta -lt 0 -or $Size -le 0 -or $delta + $Size -gt $section.Size) { continue }
        if ($Code -and !$section.Executable) { continue }
        $offset = $section.Raw + $delta
        $available = [Math]::Min($section.Size - $delta, $image.Length - $offset)
        if ($available -ge $Size) {
            return @{ Offset = [int]$offset; Available = [int]$available }
        }
    }
    return $null
}

function Get-Offset([long]$Rva, [long]$Size) {
    $range = Find-Range $Rva $Size
    if ($null -eq $range) { throw ('Unmapped PE range at RVA 0x{0:x}' -f $Rva) }
    return $range.Offset
}

# Names are matched exactly. Dedicated-server RVAs are never used in the client.
$codeNames = [ordered]@{
    DriveControl = '?HandlePlayerToServerInputDriveControl@CNWSMessage@@QEAAHPEAVCNWSPlayer@@@Z'
    AbortDriveControl = '?HandlePlayerToServerInputAbortDriveControl@CNWSMessage@@QEAAHPEAVCNWSPlayer@@@Z'
    AddDriveAction = '?AddDriveAction@CNWSCreature@@QEAAHGAEBVVector@@HHHH@Z'
    AIActionDrive = '?AIActionDrive@CNWSCreature@@QEAAIPEAVCNWSObjectActionNode@@@Z'
    DriveUpdateLocation = '?DriveUpdateLocation@CNWSCreature@@QEAAIH@Z'
    TestDirectLine = '?TestDirectLine@CNWSArea@@QEAAHMMMMMMH@Z'
    ComputeSafeLocation = '?ComputeSafeLocation@CNWSArea@@QEAAHVVector@@MPEAVCPathfindInformation@@HPEAV2@@Z'
    ComputeHeight = '?ComputeHeight@CNWSArea@@QEAAMVVector@@@Z'
    SetPosition = '?SetPosition@CNWSObject@@QEAAXVVector@@H@Z'
    TerminateClientSidePath = '?TerminateClientSidePath@CNWSCreature@@QEAAXH@Z'
    IsMultiplayer = '?GetIsMultiPlayer@CServerExoApp@@UEAAHXZ'
    IsControlledByPlayer = '?GetIsControlledByPlayer@CServerExoApp@@QEAAHI@Z'
    GetClientObjectByObjectId = '?GetClientObjectByObjectId@CServerExoApp@@QEAAPEAVCNWSPlayer@@I@Z'
    FindClientByObjectId = '?GetClientObjectByObjectId@CServerExoAppInternal@@QEAAPEAVCNWSPlayer@@I@Z'
    GetPlayerGameObject = '?GetGameObject@CNWSPlayer@@QEAAPEAVCNWSObject@@XZ'
    GetObjectArea = '?GetArea@CNWSObject@@QEAAPEAVCNWSArea@@XZ'
}
$appManager = '?g_pAppManager@@3PEAVCAppManager@@EA'
$knownNames = [Collections.Generic.HashSet[string]]::new([StringComparer]::Ordinal)
foreach ($name in $codeNames.Values) { [void]$knownNames.Add($name) }
[void]$knownNames.Add($appManager)

$exports = [Collections.Generic.Dictionary[string,uint32]]::new([StringComparer]::Ordinal)
$exportRvas = [Collections.Generic.HashSet[uint32]]::new()
$exportStart = [long](Read-U32 ($opt + 112))
$exportSize = [long](Read-U32 ($opt + 116))
$exportEnd = $exportStart + $exportSize
if ($exportStart -ne 0 -or $exportSize -ne 0) {
    if ($exportStart -eq 0 -or $exportSize -lt 40) { throw 'Invalid PE export directory' }
    $header = Get-Offset $exportStart 40
    $functions = Read-U32 ($header + 20)
    $names = Read-U32 ($header + 24)
    if ($functions -eq 0 -or $functions -gt 65536 -or $names -gt 65536) { throw 'Invalid PE export counts' }
    $addressTable = Get-Offset (Read-U32 ($header + 28)) (4L * $functions)
    for ($i = 0; $i -lt $functions; $i++) {
        $rva = [BitConverter]::ToUInt32($image, $addressTable + 4 * $i)
        if ($rva -ne 0) { [void]$exportRvas.Add($rva) }
    }

    if ($names -gt 0) {
        $nameTable = Get-Offset (Read-U32 ($header + 32)) (4L * $names)
        $ordinalTable = Get-Offset (Read-U32 ($header + 36)) (2L * $names)
        for ($i = 0; $i -lt $names; $i++) {
            $nameRva = [BitConverter]::ToUInt32($image, $nameTable + 4 * $i)
            $nameAt = Get-Offset $nameRva 1
            $end = [Array]::IndexOf($image, [byte]0, $nameAt, [Math]::Min(8192, $image.Length - $nameAt))
            if ($end -lt 0) { throw 'Unterminated PE export name' }
            $name = [Text.Encoding]::ASCII.GetString($image, $nameAt, $end - $nameAt)
            if (!$knownNames.Contains($name)) { continue }
            $ordinal = [BitConverter]::ToUInt16($image, $ordinalTable + 2 * $i)
            if ($ordinal -ge $functions) { throw "Invalid PE export ordinal for $name" }
            $exports.Add($name, [BitConverter]::ToUInt32($image, $addressTable + 4 * $ordinal))
        }
    }
}
[uint32[]]$sortedRvas = @($exportRvas | Sort-Object)

$client = $sha -eq $clientHash
$temp = Join-Path ([IO.Path]::GetTempPath()) ('wcs-host-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $temp | Out-Null

function Add-CodeWindow([string]$Label, [long]$Rva, [int]$Limit) {
    $range = Find-Range $Rva 1 -Code
    if ($null -eq $range) { throw ('Unmapped code at RVA 0x{0:x}' -f $Rva) }
    $length = [Math]::Min($Limit, $range.Available)
    $index = [Array]::BinarySearch($sortedRvas, [uint32]$Rva)
    $next = if ($index -ge 0) { $index + 1 } else { -bnot $index }
    if ($next -lt $sortedRvas.Length) { $length = [Math]::Min($length, [long]$sortedRvas[$next] - $Rva) }
    $code = New-Object byte[] $length
    [Array]::Copy($image, $range.Offset, $code, 0, $length)
    $file = $Label + '.bin'
    [IO.File]::WriteAllBytes((Join-Path $temp $file), $code)
    return [ordered]@{ file = $file; beginRva = $Rva; endRva = $Rva + $length; bytes = $length }
}

try {
    $rows = foreach ($label in $codeNames.Keys) {
        $name = $codeNames[$label]
        $row = [ordered]@{ name = $label; export = $name; status = 'missing' }
        if ($exports.ContainsKey($name)) {
            $rva = [long]$exports[$name]
            $row.rva = $rva
            if ($rva -ge $exportStart -and $rva -lt $exportEnd) {
                $row.status = 'forwarded'
            } elseif ($null -eq (Find-Range $rva 1 -Code)) {
                $row.status = 'not-code'
            } else {
                $limit = if ($label -eq 'AIActionDrive') { 0x2000 } else { 0x1000 }
                $row.status = 'captured'
                $row.window = Add-CodeWindow $label $rva $limit
            }
        }
        $row
    }
    $clientWindows = if ($client) {
        # This call target was recovered from the matching owner's DrivePlayer window.
        Add-CodeWindow 'ClientSideWalkCommand' 0x7fdeb0 0x1200
    }
    [ordered]@{
        schema = 1
        image = if ($client) { 'nwmain.exe' } else { 'nwserver.exe-reference' }
        game = '8193.37-17'
        executableSha256 = $sha
        imageBase = [BitConverter]::ToUInt64($image, [int]($opt + 24))
        exportCount = $exportRvas.Count
        appManagerExportRva = if ($exports.ContainsKey($appManager)) { $exports[$appManager] } else { $null }
        host = @($rows)
        client = @($clientWindows)
    } | ConvertTo-Json -Depth 6 | Set-Content -Encoding UTF8 (Join-Path $temp 'manifest.json')
    $prefix = if ($client) { 'Peninsula-embedded-host' } else { 'Peninsula-dedicated-reference' }
    $zip = Join-Path $OutputDirectory ('{0}-{1}.zip' -f $prefix, (Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
    Compress-Archive -Path (Join-Path $temp '*') -DestinationPath $zip
    Write-Output $zip
} finally {
    Remove-Item -LiteralPath $temp -Recurse -Force
}
