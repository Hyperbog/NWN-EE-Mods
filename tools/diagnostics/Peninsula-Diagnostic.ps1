[CmdletBinding()]
param(
    [ValidateSet('Verify','Install','Restore')][string]$Action = 'Verify',
    [Parameter(Mandatory=$true)][string]$GamePath,
    [string]$Archive
)
$ErrorActionPreference = 'Stop'
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
if ([string]::IsNullOrWhiteSpace($scriptDir)) { throw 'Cannot resolve script directory.' }
if ([string]::IsNullOrWhiteSpace($Archive)) {
    $Archive = Join-Path $scriptDir 'Peninsula-wall-diagnostic.zip'
}
$baseline = [ordered]@{
    'nwmain.exe' = '3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a'
    'version.dll' = 'd5e7355ca919a549b58c7e587db484a5b9c4d5e092a0ccfc51af43f3abcef138'
    'cx_openal.dll' = '3963b06e319180700be0bcc0d027336664bb3a4975876b4a5442f10746fab5b4'
    'phonon.dll' = 'ca3dbc01dbc24492717011e80f6a51404ca143ae344ca660971d2c983f1e058d'
    'shaderc_shared.dll' = '8e13592eac48b94755e4aa4c41552b210b41ca906d0bfe35b0a6d47a97d0b7c6'
    'vma.dll' = '504da73d9a8bb5acca40d8b563d8898c536329de07a1638f8cd9dbe1126d661e'
}
$zipHash = 'cafe50217c625027b74b9431b54e9399b9720c5c6f436708982cead1af2d6072'
$diagHash = '1fb9f936f1d0f2333153e1db60e1793c35b231d5cd22053ba991e76ad6a37e00'
$backupDir = Join-Path $scriptDir 'Peninsula-rollback-d9461489'
$backup = Join-Path $backupDir 'version.dll'
$live = Join-Path $GamePath 'version.dll'
function Hash([string]$Path) {
    if (-not (Test-Path -LiteralPath $Path -PathType Leaf)) { throw "Missing file: $Path" }
    (Get-FileHash -LiteralPath $Path -Algorithm SHA256).Hash.ToLowerInvariant()
}
function Check([string]$Path, [string]$Expected) {
    $actual = Hash $Path
    if ($actual -ne $Expected) { throw "Hash mismatch: $Path; actual=$actual; expected=$Expected" }
    Write-Output ('PASS {0} {1}' -f (Split-Path -Leaf $Path), $actual)
}
function Closed {
    if (Get-Process -Name 'nwmain','nwmain64' -ErrorAction SilentlyContinue) { throw 'Close Neverwinter Nights before proceeding.' }
}
function CheckRuntime([string]$VersionHash) {
    foreach ($n in $baseline.Keys) {
        $expected = $baseline[$n]
        if ($n -eq 'version.dll') { $expected = $VersionHash }
        Check (Join-Path $GamePath $n) $expected
    }
}
function Swap([string]$Source,[string]$FromHash,[string]$ToHash,[string]$Fallback) {
    Closed
    Check $live $FromHash
    Check $Source $ToHash
    Check $Fallback $FromHash
    $stage = Join-Path $GamePath ('.peninsula-' + [guid]::NewGuid().ToString('N') + '.tmp')
    try {
        Copy-Item -LiteralPath $Source -Destination $stage
        Check $stage $ToHash
        Closed
        Check $live $FromHash
        # ReplaceFile keeps the destination on the same filesystem; retain the independent backup.
        $undo = $stage + '.undo'
        try {
            [System.IO.File]::Replace($stage, $live, $undo)
            Check $live $ToHash
            CheckRuntime $ToHash
            Remove-Item -LiteralPath $undo -ErrorAction SilentlyContinue
        } catch {
            $failure = $_
            try {
                Closed
                if ((Hash $live) -ne $FromHash) {
                    $recover = $stage + '.recover'
                    Copy-Item -LiteralPath $Fallback -Destination $recover
                    [System.IO.File]::Replace($recover, $live, ($recover + '.undo'))
                    Check $live $FromHash
                }
            } catch { throw "Swap failed and automatic recovery could not be verified. Preserve backup at $backup; do not launch game. $failure / $_" }
            throw "Swap failed; previous version.dll verified/restored. $failure"
        }
    } finally {
        if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage }
    }
}
Closed
if ($Action -eq 'Restore') {
    Check $backup $baseline['version.dll']
    CheckRuntime $diagHash
    # Preserve the diagnostic binary as recovery input outside the game folder.
    $diagBackup = Join-Path $backupDir 'diagnostic-version.dll'
    if (Test-Path -LiteralPath $diagBackup) { Check $diagBackup $diagHash }
    else { Copy-Item -LiteralPath $live -Destination $diagBackup; Check $diagBackup $diagHash }
    Swap $backup $diagHash $baseline['version.dll'] $diagBackup
    Write-Output 'BASELINE_RESTORED'
    exit 0
}
CheckRuntime $baseline['version.dll']
Check $Archive $zipHash
Add-Type -AssemblyName System.IO.Compression.FileSystem
$staging = Join-Path ([System.IO.Path]::GetTempPath()) ('Peninsula-' + [guid]::NewGuid().ToString('N'))
try {
    $zip = [System.IO.Compression.ZipFile]::OpenRead($Archive)
    try {
        if ($zip.Entries.Count -ne 1 -or $zip.Entries[0].FullName -cne 'version.dll' -or $zip.Entries[0].Length -ne 34030080) { throw 'Unexpected ZIP contents.' }
        New-Item -ItemType Directory -Path $staging | Out-Null
        $candidate = Join-Path $staging 'version.dll'
        [System.IO.Compression.ZipFileExtensions]::ExtractToFile($zip.Entries[0], $candidate)
    } finally { $zip.Dispose() }
    Check $candidate $diagHash
    if ($Action -eq 'Verify') { Write-Output 'DIAGNOSTIC_PREFLIGHT_PASS'; exit 0 }
    Closed
    CheckRuntime $baseline['version.dll']
    New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
    if (Test-Path -LiteralPath $backup) { Check $backup $baseline['version.dll'] }
    else { Copy-Item -LiteralPath $live -Destination $backup; Check $backup $baseline['version.dll'] }
    Swap $candidate $baseline['version.dll'] $diagHash $backup
    Write-Output "Baseline backup: $backup"
    Write-Output 'DIAGNOSTIC_INSTALLED'
} finally {
    if (Test-Path -LiteralPath $staging) { Remove-Item -LiteralPath $staging -Recurse -Force }
}
