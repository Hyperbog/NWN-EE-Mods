# Peninsula single-player host clearance · Windows review

This candidate applies the 0.51 m body clearance at the attested Peninsula wall. Use **000017 - Wall Collision Test** with the same character and graphics settings. The replay checks that both the client and host stop in time, the facade stays closed, and you can back away. [Scope, evidence, and acceptance](RESULTS/2026-11-30-WCS-3A-host-clearance-candidate.md)

## 1. Download and verify

Sign in to GitHub and download **WCS-host-clearance-523d405f-review** from the exact artifact page. Save the ZIP in Downloads and extract it to a folder named `WCS-host-clearance-523d405f-review`. Keep the downloaded ZIP. The ZIP contains `version.dll`, `manifest.json`, `SHA256SUMS.txt` and `LICENSES.txt`.

- Artifact: [GitHub Actions artifact](https://github.com/Hyperbog/cx/actions/runs/46361138560/artifacts/15351085558)
- Archive SHA-256: 092e751562ad666d33f6e63680580c7374a9ee4742d060ceb7289ce436faaaec
- Review DLL SHA-256: 431c22bc9a781624589e5763bc4e87aa704cb5b4b2fcf3736e0f53daad9a7e49
- Expected startup build ID: `523d405f8be807ac5571061690966cb1b3140461`

Run your ordinary security scan on the extracted DLL. If the DLL is flagged, quarantined or blocked, stop the test and send the detection details. Keep existing security protections enabled.

## 2. Temporarily install the review DLL

Close NWN:EE. Set the value of `$bin` below to the actual game folder, then paste the full block into PowerShell. Match the ZIP and extracted folder names to step 1. The script checks the exact game and DLL hashes and requires a verified production backup before the swap.

```powershell
$ErrorActionPreference = 'Stop'
$bin = 'C:\path\to\Neverwinter Nights\bin\win32'
$downloads = Join-Path $env:USERPROFILE 'Downloads'
$zip = Join-Path $downloads 'WCS-host-clearance-523d405f-review.zip'
$review = Join-Path $downloads 'WCS-host-clearance-523d405f-review\version.dll'
$backupDir = Join-Path $downloads 'WCS-Baseline-Backup'
$backup = Join-Path $backupDir 'version.dll'
$live = Join-Path $bin 'version.dll'
$baseline = 'd5e7355ca919a549b58c7e587db484a5b9c4d5e092a0ccfc51af43f3abcef138'
$oldDiagnostic = '27d4032d0731dfc990233c646b33aed2e2bae7280ecce694bf6453dbae46e57c'
$previousFrame = 'db35887e6562be321cbcca1545860694bcb84dbf7b3e75d9bf200dba1bba9fdc'
$reflectionFrame = 'a28e33ba704809cc43465b997d3da3376b3919384874d34bb0e36b8626c913cb'
$previousClearance = '24030834c9f3e5b7ee96d4019fd89bfaace909d60aa4f2c2c7a93b3469b58d67'
$previousObserver = '1b0e5f688c304dd979ebfc799ebbbf9d6cc57458c1f6df847769dff256e6ba54'
$newDiagnostic = '431c22bc9a781624589e5763bc4e87aa704cb5b4b2fcf3736e0f53daad9a7e49'

function Get-Sha($path) { (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLowerInvariant() }
function Confirm-Sha($path, $expected) {
    if ((Get-Sha $path) -ne $expected) { throw "SHA-256 mismatch for $path" }
}
if (Get-Process -Name 'nwmain','nwmain64' -ErrorAction SilentlyContinue) { throw 'Close NWN:EE first' }
Confirm-Sha $zip '092e751562ad666d33f6e63680580c7374a9ee4742d060ceb7289ce436faaaec'
Confirm-Sha $review $newDiagnostic
$expected = @{
    'nwmain.exe' = '3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a'
    'cx_openal.dll' = '3963b06e319180700be0bcc0d027336664bb3a4975876b4a5442f10746fab5b4'
    'phonon.dll' = 'ca3dbc01dbc24492717011e80f6a51404ca143ae344ca660971d2c983f1e058d'
    'shaderc_shared.dll' = '8e13592eac48b94755e4aa4c41552b210b41ca906d0bfe35b0a6d47a97d0b7c6'
    'vma.dll' = '504da73d9a8bb5acca40d8b563d8898c536329de07a1638f8cd9dbe1126d661e'
}
foreach ($name in $expected.Keys) { Confirm-Sha (Join-Path $bin $name) $expected[$name] }
$from = Get-Sha $live
if ($from -notin @($baseline, $oldDiagnostic, $previousFrame, $reflectionFrame, $previousClearance, $previousObserver)) { throw "Unexpected live version.dll hash $from" }
if (!(Test-Path -LiteralPath $backup) -and $from -eq $baseline) {
    New-Item -ItemType Directory -Path $backupDir -Force | Out-Null
    Copy-Item -LiteralPath $live -Destination $backup
}
Confirm-Sha $backup $baseline
$stage = Join-Path $bin ([guid]::NewGuid().ToString('N') + '.wcs-stage')
Copy-Item -LiteralPath $review -Destination $stage
Confirm-Sha $stage $newDiagnostic
if (Get-Process -Name 'nwmain','nwmain64' -ErrorAction SilentlyContinue) { throw 'Close NWN:EE first' }
Confirm-Sha $live $from
$undo = $stage + '.previous'
[System.IO.File]::Replace($stage, $live, $undo)
Confirm-Sha $live $newDiagnostic
Remove-Item -LiteralPath $undo
'WCS_HOST_CLEARANCE_REVIEW_INSTALLED'
```

If a check stops the script, retain the error text and the baseline backup. Wait for a verified diagnostic or baseline hash before launching.

## 3. Run one trial and attach the log

1. Launch the game, load **000017 - Wall Collision Test** and enter first person. Face the plaster beside the lit window from the same approach.
2. Hold Forward straight into the wall until the character stops. Keep holding it for about half a second. Release Forward and briefly look down at the feet and weapon, then look up or turn where you previously saw past the facade. Face the wall again and hold Back for about half a second.
3. Quit normally. Before launching again, run the block below. It collects the current CX log and relevant rotations, including the startup identity. Send the resulting ZIP even if the facade still opens or the trace reports a disabled hook.

```powershell
$logDir = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Neverwinter Nights\logs'
$parts = @(Get-ChildItem -LiteralPath $logDir -File |
    Where-Object { $_.Name -match '^cx(?:\.[1-4])?\.log$' } |
    Sort-Object LastWriteTime -Descending)
if ($parts.Count -eq 0) { throw "No CX logs found in $logDir" }
$sessionParts = @()
foreach ($part in $parts) {
    $sessionParts += $part
    if (Select-String -LiteralPath $part.FullName -Pattern 'NWNCX:EE build.*523d405f' -Quiet) { break }
}
$desktop = [Environment]::GetFolderPath('DesktopDirectory')
$out = Join-Path $desktop ("Peninsula-host-clearance-live-{0}.zip" -f (Get-Date -Format 'yyyyMMdd-HHmmss'))
Compress-Archive -LiteralPath $sessionParts.FullName -DestinationPath $out -CompressionLevel Optimal
Write-Output $out
```

Drag **Peninsula-host-clearance-live-…zip** into the chat and send it. Mention whether the wall opened, whether Back moved immediately, and whether you saw feet or equipment cross the wall. The existing save and screenshots are already available.

## 4. Restore production

With the game closed, set `$bin` to the same game folder and paste the full block into PowerShell. It verifies the backup and live diagnostic before replacing the DLL.

```powershell
$ErrorActionPreference = 'Stop'
$bin = 'C:\path\to\Neverwinter Nights\bin\win32'
$downloads = Join-Path $env:USERPROFILE 'Downloads'
$backupDir = Join-Path $downloads 'WCS-Baseline-Backup'
$backup = Join-Path $backupDir 'version.dll'
$live = Join-Path $bin 'version.dll'
$baseline = 'd5e7355ca919a549b58c7e587db484a5b9c4d5e092a0ccfc51af43f3abcef138'
$newDiagnostic = '431c22bc9a781624589e5763bc4e87aa704cb5b4b2fcf3736e0f53daad9a7e49'

function Get-Sha($path) { (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLowerInvariant() }
function Confirm-Sha($path, $expected) {
    if ((Get-Sha $path) -ne $expected) { throw "SHA-256 mismatch for $path" }
}
$expected = @{
    'nwmain.exe' = '3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a'
    'cx_openal.dll' = '3963b06e319180700be0bcc0d027336664bb3a4975876b4a5442f10746fab5b4'
    'phonon.dll' = 'ca3dbc01dbc24492717011e80f6a51404ca143ae344ca660971d2c983f1e058d'
    'shaderc_shared.dll' = '8e13592eac48b94755e4aa4c41552b210b41ca906d0bfe35b0a6d47a97d0b7c6'
    'vma.dll' = '504da73d9a8bb5acca40d8b563d8898c536329de07a1638f8cd9dbe1126d661e'
}

if (Get-Process -Name 'nwmain','nwmain64' -ErrorAction SilentlyContinue) { throw 'Close NWN:EE first' }
Confirm-Sha $backup $baseline
Confirm-Sha $live $newDiagnostic
$stage = Join-Path $bin ([guid]::NewGuid().ToString('N') + '.wcs-restore')
Copy-Item -LiteralPath $backup -Destination $stage
Confirm-Sha $stage $baseline
$undo = $stage + '.previous'
[System.IO.File]::Replace($stage, $live, $undo)
Confirm-Sha $live $baseline
foreach ($name in $expected.Keys) { Confirm-Sha (Join-Path $bin $name) $expected[$name] }
Remove-Item -LiteralPath $undo
'WCS_PRODUCTION_BASELINE_RESTORED'
```
