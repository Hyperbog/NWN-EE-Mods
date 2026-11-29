[CmdletBinding()]
param([Parameter(Mandatory=$true)][string]$EvidencePath)
$ErrorActionPreference = 'Stop'
. (Join-Path $PSScriptRoot 'DefenderEvidence.ps1')
$log = 'Microsoft-Windows-Windows Defender/Operational'
$e = [ordered]@{schema=1; purpose='benign-runner-probe'; result='BLOCKED'
    utc=[DateTime]::UtcNow.ToString('o'); run_id=$env:GITHUB_RUN_ID; commit=$env:GITHUB_SHA}
function Read-Protection {
    $s = Get-MpComputerStatus -ErrorAction Stop
    $p = Get-MpPreference -ErrorAction Stop
    $age = ([DateTime]::UtcNow - ([DateTime]$s.AntivirusSignatureLastUpdated).ToUniversalTime()).TotalHours
    @{
        active=($s.AMRunningMode -eq 'Normal' -and $s.AMServiceEnabled -eq $true -and
            $s.AntivirusEnabled -eq $true -and $s.RealTimeProtectionEnabled -eq $true)
        fresh=($age -ge 0 -and $age -le 24 -and $s.DefenderSignaturesOutOfDate -eq $false)
        engine=[string]$s.AMEngineVersion; signature=[string]$s.AntivirusSignatureVersion
        platform=[string]$s.AMProductVersion; signature_age_hours=$age
        exclusions=@(@($p.ExclusionPath) + @($p.ExclusionProcess) + @($p.ExclusionExtension) |
            Where-Object { -not [string]::IsNullOrWhiteSpace($_) }).Count
    }
}
function Read-NewEvents([long]$Bookmark) {
    try {
        Get-WinEvent -LogName $log -FilterXPath "*[System[EventRecordID > $Bookmark]]" -ErrorAction Stop
    } catch {
        if ($_.FullyQualifiedErrorId -notlike 'NoMatchingEventsFound,*') { throw }
    }
}
function Event-Data($Event) {
    $fields = @{}
    foreach ($entry in ([xml]$Event.ToXml()).Event.EventData.Data) {
        $fields[[string]$entry.Name] = [string]$entry.'#text'
    }
    $fields
}
$dir = Join-Path ([IO.Path]::GetTempPath()) ('efp-sec1-probe-' + [guid]::NewGuid().ToString('N'))
function Find-Starts($Events) {
    $Events | Where-Object {
        $_.Id -eq 1000 -and
        ([string](Event-Data $_)['Scan Resources']).IndexOf($dir,[StringComparison]::OrdinalIgnoreCase) -ge 0
    }
}
try {
    if (-not (Get-WinEvent -ListLog $log).IsEnabled) { throw 'Defender event log disabled' }
    $e.initial = Read-Protection
    if (-not $e.initial.active -or $e.initial.exclusions -ne 0) { throw 'Runner protection unavailable or exclusions present' }
    Update-MpSignature -ErrorAction Stop
    $e.before = Read-Protection
    if (-not $e.before.active -or -not $e.before.fresh -or $e.before.exclusions -ne 0) {
        throw 'Current active protection required'
    }
    if (@(Get-MpThreat -ErrorAction Stop | Where-Object IsActive).Count) { throw 'Active threat on runner' }
    $prior = @(Get-MpThreatDetection -ErrorAction Stop | ForEach-Object { [string]$_.DetectionID })
    $e.bookmark = (Get-WinEvent -LogName $log -MaxEvents 1).RecordId
    New-Item -ItemType Directory -Path $dir | Out-Null
    $fixture = Join-Path $dir 'benign.txt'
    $bytes = [Text.Encoding]::UTF8.GetBytes('EFP SEC-1 harmless scan capability fixture')
    [IO.File]::WriteAllBytes($fixture, $bytes)
    $sha = [Security.Cryptography.SHA256]::Create()
    try { $e.expected_hash = ([BitConverter]::ToString($sha.ComputeHash($bytes))).Replace('-','').ToLowerInvariant() }
    finally { $sha.Dispose() }
    $e.pre_hash = (Get-FileHash -LiteralPath $fixture -Algorithm SHA256).Hash.ToLowerInvariant()
    if ($e.pre_hash -cne $e.expected_hash) { throw 'Fixture content mismatch' }
    Start-MpScan -ScanType CustomScan -ScanPath $dir -ErrorAction Stop
    $e.scan_invoked = $true
    $deadline = [DateTime]::UtcNow.AddSeconds(120)
    do {
        $events = @(Read-NewEvents $e.bookmark)
        $starts = @(Find-Starts $events)
        $ends = @()
        if ($starts.Count -eq 1) {
            $e.scan_id = (Event-Data $starts[0])['Scan ID']
            $ends = @($events | Where-Object { $_.Id -eq 1001 -and (Event-Data $_)['Scan ID'] -eq $e.scan_id })
        }
        if ($ends.Count -gt 0) { break }
        Start-Sleep -Seconds 2
    } while ([DateTime]::UtcNow -lt $deadline)
    Start-Sleep -Seconds 5
    $events = @(Read-NewEvents $e.bookmark)
    $starts = @(Find-Starts $events)
    $e.start_count = $starts.Count
    if ($starts.Count -eq 1) {
        $e.start_record = $starts[0].RecordId
        $e.scan_id = (Event-Data $starts[0])['Scan ID']
        $ends = @($events | Where-Object { $_.Id -eq 1001 -and (Event-Data $_)['Scan ID'] -eq $e.scan_id })
        $e.end_count = $ends.Count
        if ($ends.Count -eq 1) {
            $e.end_record = $ends[0].RecordId
            $e.completed_id = (Event-Data $ends[0])['Scan ID']
        }
    }
    $e.bad_events = @($events | Where-Object { $_.Id -in @(1002,1006,1007,1008,1116,1117,1118,1119,3002,5001,5007,5008,5012) }).Count
    $new = @(Get-MpThreatDetection -ErrorAction Stop | Where-Object { [string]$_.DetectionID -notin $prior })
    $e.detections = $new.Count + @(Get-MpThreat -ErrorAction Stop | Where-Object IsActive).Count
    $e.history_read = $true
    $oldest = (Get-WinEvent -LogName $log -Oldest -MaxEvents 1).RecordId
    $e.log_continuous = ($oldest -le $e.bookmark -and (Get-WinEvent -LogName $log -MaxEvents 1).RecordId -ge $e.bookmark)
    $e.after = Read-Protection
    $e.post_hash = (Get-FileHash -LiteralPath $fixture -Algorithm SHA256).Hash.ToLowerInvariant()
    Assert-DefenderEvidence $e
    $e.result = 'PROBE_PASS'
    Write-Output 'SEC1_BENIGN_PROBE_PASS'
} catch {
    $e.error = $_.Exception.Message
    throw
} finally {
    $e | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $EvidencePath -Encoding UTF8
    if (Test-Path -LiteralPath $dir) { Remove-Item -LiteralPath $dir -Recurse -Force }
}
