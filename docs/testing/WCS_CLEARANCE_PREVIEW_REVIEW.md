# Peninsula clearance prototype · Windows review

Use the existing save **000017 - Wall Collision Test** and keep the same graphics settings. This opt-in prototype tests an earlier stop for your grounded keyboard movement at the measured wall. Its logs identify whether the wall proof and input stop activated. [Scope and acceptance](RESULTS/2026-11-29-WCS-3A-clearance-preview.md)

The capture starts automatically on the first eligible movement input in the Peninsula test area. The movement preview applies only when the live wall and native bracket validate. Verify the package and keep the original DLL available before any approved temporary swap.

## 1. Download and verify

Sign in to GitHub and download **WCS-clearance-96ace97b-review** from the exact artifact page. Save the ZIP in Downloads and extract it to a folder named `WCS-clearance-96ace97b-review`. Keep the downloaded ZIP. The four files at the archive root are `version.dll`, `manifest.json`, `SHA256SUMS.txt` and `LICENSES.txt`.

- Artifact: [GitHub Actions artifact 15334747093](https://github.com/Hyperbog/cx/actions/runs/46323045831/artifacts/15334747093)
- Archive SHA-256: 01ae2dfbe87bd898c6ac07c897fcca4f6d683add4a050b168a82c2f2594c7bc6
- Diagnostic DLL SHA-256: 24030834c9f3e5b7ee96d4019fd89bfaace909d60aa4f2c2c7a93b3469b58d67
- Expected startup build ID: `96ace97beb406b4c479f6f482101850c40283f03`

Use the same ordinary security scan as the WCS-2F review. If the DLL is flagged, quarantined or blocked, stop the test and send the detection details. Keep existing security protections enabled.

## 2. Temporarily install the verified preview DLL

Close NWN:EE. Run the following in PowerShell. It accepts the previously verified production, WCS-2F, first same-frame or reflection-enabled diagnostic DLL in the game folder and always requires a verified production backup before replacing either. Edit only the ZIP path if your browser gave the file a different name.

```powershell
$ErrorActionPreference = 'Stop'
$bin = 'D:\SteamLibrary\steamapps\common\Neverwinter Nights\bin\win32'
$downloads = Join-Path $env:USERPROFILE 'Downloads'
$zip = Join-Path $downloads 'WCS-clearance-96ace97b-review.zip'
$review = Join-Path $downloads 'WCS-clearance-96ace97b-review\version.dll'
$backupDir = Join-Path $downloads 'WCS-Baseline-Backup'
$backup = Join-Path $backupDir 'version.dll'
$live = Join-Path $bin 'version.dll'
$baseline = 'd5e7355ca919a549b58c7e587db484a5b9c4d5e092a0ccfc51af43f3abcef138'
$oldDiagnostic = '27d4032d0731dfc990233c646b33aed2e2bae7280ecce694bf6453dbae46e57c'
$previousFrame = 'db35887e6562be321cbcca1545860694bcb84dbf7b3e75d9bf200dba1bba9fdc'
$reflectionFrame = 'a28e33ba704809cc43465b997d3da3376b3919384874d34bb0e36b8626c913cb'
$newDiagnostic = '24030834c9f3e5b7ee96d4019fd89bfaace909d60aa4f2c2c7a93b3469b58d67'

function Get-Sha($path) { (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash.ToLowerInvariant() }
function Confirm-Sha($path, $expected) {
    if ((Get-Sha $path) -ne $expected) { throw "SHA-256 mismatch for $path" }
}
if (Get-Process -Name 'nwmain','nwmain64' -ErrorAction SilentlyContinue) { throw 'Close NWN:EE first' }
Confirm-Sha $zip '01ae2dfbe87bd898c6ac07c897fcca4f6d683add4a050b168a82c2f2594c7bc6'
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
if ($from -notin @($baseline, $oldDiagnostic, $previousFrame, $reflectionFrame)) { throw "Unexpected live version.dll hash $from" }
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
'WCS_CLEARANCE_PREVIEW_INSTALLED'
```

If a check stops the script, retain the error text and the baseline backup. Wait for a verified diagnostic or baseline hash before launching.

## 3. Run one trial and attach the log

1. Start NWN:EE fresh and load **000017 - Wall Collision Test**. Face the plaster beside the lit window on the same approach from the earlier clip.
2. Walk directly toward the plaster and keep pressing Forward for about one second after the character stops. Release Forward, look down and turn briefly while stationary, then face the wall and press Back for about half a second. Complete the sequence within **12 seconds of your first movement input**.
3. Wait until at least 13 seconds have passed since your first movement input so the capture can flush, then exit normally. Run the commands below before playing again. The key records are `[wcs-clearance]` (built in, verified and action=block if it activated) and `[wcs-frame]` (boot and view clearance). Send the ZIP from this attempt even if you see the wall open or the character does not stop earlier.

```powershell
$logDir = Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'Neverwinter Nights\logs'
$parts = @(Get-ChildItem -LiteralPath $logDir -File |
    Where-Object { $_.Name -match '^cx(?:\.[1-4])?\.log$' } |
    Sort-Object LastWriteTime -Descending)
if ($parts.Count -eq 0) { throw "No CX logs found in $logDir" }
$sessionParts = @()
foreach ($part in $parts) {
    $sessionParts += $part
    if (Select-String -LiteralPath $part.FullName -Pattern 'NWNCX:EE build.*96ace97b' -Quiet) { break }
}
$desktop = [Environment]::GetFolderPath('DesktopDirectory')
$out = Join-Path $desktop ("Peninsula-clearance-test-{0}.zip" -f (Get-Date -Format 'yyyyMMdd-HHmmss'))
Compress-Archive -LiteralPath $sessionParts.FullName -DestinationPath $out -CompressionLevel Optimal
Write-Output $out
```

Drag **Peninsula-clearance-test-…zip** into the chat and send it. Say whether the stop felt earlier, whether the wall opened while you turned, and whether Back responded immediately. The existing save and screenshots are already available.

## 4. Restore production

With the game closed, paste the full block into any PowerShell window. It verifies the backup and live diagnostic before replacing the DLL.

```powershell
$ErrorActionPreference = 'Stop'
$bin = 'D:\SteamLibrary\steamapps\common\Neverwinter Nights\bin\win32'
$downloads = Join-Path $env:USERPROFILE 'Downloads'
$backupDir = Join-Path $downloads 'WCS-Baseline-Backup'
$backup = Join-Path $backupDir 'version.dll'
$live = Join-Path $bin 'version.dll'
$baseline = 'd5e7355ca919a549b58c7e587db484a5b9c4d5e092a0ccfc51af43f3abcef138'
$newDiagnostic = '24030834c9f3e5b7ee96d4019fd89bfaace909d60aa4f2c2c7a93b3469b58d67'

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
