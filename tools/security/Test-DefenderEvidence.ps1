$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'DefenderEvidence.ps1')
function New-Evidence {
    $hash = 'a' * 64
    @{
        before = @{active=$true; exclusions=0; fresh=$true; engine='1.1'; signature='1.2'; platform='4.18'}
        after = @{active=$true; exclusions=0; fresh=$true; engine='1.1'; signature='1.2'; platform='4.18'}
        scan_invoked=$true; history_read=$true; log_continuous=$true
        detections=0; bad_events=0; start_count=1; end_count=1
        scan_id='fixture'; completed_id='fixture'; bookmark=10; start_record=11; end_record=12
        expected_hash=$hash; pre_hash=$hash; post_hash=$hash
    }
}
Assert-DefenderEvidence (New-Evidence)
Write-Output 'PASS complete matching evidence'
$cases = [ordered]@{
    'inactive' = { param($e) $e.before.active=$false }
    'stale' = { param($e) $e.after.fresh=$false }
    'exclusion' = { param($e) $e.before.exclusions=1 }
    'missing signature' = { param($e) $e.after.signature='' }
    'missing history' = { param($e) $e.history_read=$false }
    'log reset' = { param($e) $e.log_continuous=$false }
    'scan not invoked' = { param($e) $e.scan_invoked=$false }
    'detection' = { param($e) $e.detections=1 }
    'missing detection count' = { param($e) $e.Remove('detections') }
    'security failure' = { param($e) $e.bad_events=1 }
    'ambiguous start' = { param($e) $e.start_count=2 }
    'missing completion' = { param($e) $e.end_count=0 }
    'wrong scan' = { param($e) $e.completed_id='unrelated' }
    'old event' = { param($e) $e.start_record=9 }
    'reversed events' = { param($e) $e.end_record=10 }
    'changed bytes' = { param($e) $e.post_hash='b'*64 }
    'missing bytes' = { param($e) $e.post_hash=$null }
}
foreach ($name in $cases.Keys) {
    $e = New-Evidence
    & $cases[$name] $e
    $rejected = $false
    try { Assert-DefenderEvidence $e } catch { $rejected = $true }
    if (-not $rejected) { throw "FAIL accepted $name" }
    Write-Output "PASS rejected $name"
}
Write-Output 'SEC1_FIXTURE_TESTS_PASS'
