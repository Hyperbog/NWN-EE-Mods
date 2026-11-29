# A capability probe is not a production release authorization.
function Assert-DefenderEvidence {
    param([Parameter(Mandatory=$true)]$Evidence)
    $e = $Evidence
    foreach ($s in @($e.before, $e.after)) {
        if ($null -eq $s -or $s.active -ne $true -or $s.exclusions -ne 0 -or
            $s.fresh -ne $true -or [string]::IsNullOrWhiteSpace($s.engine) -or
            [string]::IsNullOrWhiteSpace($s.signature) -or
            [string]::IsNullOrWhiteSpace($s.platform)) { throw 'Protection evidence missing or unacceptable' }
    }
    if ($e.scan_invoked -ne $true -or $e.history_read -ne $true -or
        $e.log_continuous -ne $true) { throw 'Scan/history evidence incomplete' }
    if ($null -eq $e.detections -or $e.detections -ne 0 -or
        $null -eq $e.bad_events -or $e.bad_events -ne 0) { throw 'Detection or security failure' }
    if ($e.start_count -ne 1 -or $e.end_count -ne 1 -or
        [string]::IsNullOrWhiteSpace($e.scan_id) -or
        $e.scan_id -ne $e.completed_id -or $e.start_record -le $e.bookmark -or
        $e.end_record -le $e.start_record) { throw 'No uniquely matched completed scan' }
    if ($e.expected_hash -cnotmatch '^[a-f0-9]{64}$' -or
        $e.pre_hash -cne $e.expected_hash -or $e.post_hash -cne $e.expected_hash) {
        throw 'Missing or changed fixture'
    }
}
