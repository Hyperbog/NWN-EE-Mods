# SEC-1B — dedicated Windows verification environment

READ (SEC-1B): reviewed Microsoft Hyper-V installation and Windows 11 VM requirements, Windows 11 Enterprise Evaluation Center and GitHub self-hosted runner security guidance. Proposed clean, licensed Windows 11 VM using existing Hyper-V when available; an existing properly licensed isolated VM is equally acceptable. No paid cloud infrastructure, account registration, certificate purchase, Windows feature activation or host changes. Host edition, virtualization, memory and disk availability not yet measured. Do not attach persistent self-hosted runner to public repository. Existing SEC-1A CI evidence remains authoritative; no rerun of unsuitable runner or binary scan. Do not use Windows Sandbox as accepted environment without actual Defender capability evidence.

## Readiness (first gate)

From an elevated Developer Command Prompt run only the following read-only command and review output locally before sharing. It does not enable Hyper-V, change antivirus, create a VM, install files or register a runner. CPU feature flags may report false when the hypervisor is already active; use HypervisorPresent and feature state as context. Home edition or absent feature may report error; preserve output. An existing isolated licensed Windows VM can skip host-readiness design and proceed to benign probe.

```cmd
powershell -NoProfile -Command "$os=Get-CimInstance Win32_OperatingSystem; $cs=Get-CimInstance Win32_ComputerSystem; $os | Select-Object Caption,Version,OSArchitecture; $cs | Select-Object HypervisorPresent,@{N='RAM_GB';E={[math]::Round($_.TotalPhysicalMemory/1GB,1)}}; Get-CimInstance Win32_Processor | Select-Object VirtualizationFirmwareEnabled,SecondLevelAddressTranslationExtensions; Get-Volume | Where-Object DriveType -eq Fixed | Select-Object DriveLetter,@{N='Free_GB';E={[math]::Round($_.SizeRemaining/1GB,1)}}; Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All | Select-Object FeatureName,State"
```

## R1 — direct PowerShell readiness command

OBSERVED: first host-readiness command was pasted into a PowerShell prompt instead of CMD; outer double-quoted argument expanded variables before the nested PowerShell process, causing ParserError/EmptyPipeElement and missing expressions. No readiness measurements obtained, no system changes. R1 provides direct PowerShell statements without nested shell or variable interpolation. No VM provisioning, security settings or runtime changes.

Use the following in an elevated PowerShell prompt (do not wrap in powershell -Command):

```powershell
Get-CimInstance Win32_OperatingSystem |
    Select-Object Caption, Version, OSArchitecture |
    Format-List

Get-CimInstance Win32_ComputerSystem |
    Select-Object HypervisorPresent,
        @{N='RAM_GB';E={[math]::Round($_.TotalPhysicalMemory/1GB,1)}} |
    Format-List

Get-CimInstance Win32_Processor |
    Select-Object VirtualizationFirmwareEnabled,
        SecondLevelAddressTranslationExtensions |
    Format-List

Get-Volume |
    Where-Object DriveType -eq Fixed |
    Select-Object DriveLetter,
        @{N='Free_GB';E={[math]::Round($_.SizeRemaining/1GB,1)}} |
    Format-Table

Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All |
    Select-Object FeatureName, State |
    Format-List
```

## Proposed configuration (not provisioned)

- Generation 2 x64 Windows 11 VM, Secure Boot and virtual TPM enabled. Microsoft minimum two virtual CPUs, 4 GB RAM, 64 GB disk. Proposed four vCPUs, 8 GB RAM, 100 GB dynamically expanding disk if host capacity permits.
- Use existing appropriate license or official evaluation only if eligible under terms; 90-day evaluation is time limited. Verify official ISO checksum. No purchase or registration by assistant.
- Patched OS, active Defender, normal intelligence update; keep default security protections. No game, personal data, shared writable host folders, signing keys, repo credentials or persistent public-repository runner. Do not run mod binaries in this phase. Download only the pinned benign probe scripts from GitHub; inspect before execution. Network for OS updates; minimize host integration. Never move or restore quarantined artifacts.
- Keep a clean VM checkpoint before verification; do not revert to outdated intelligence for approval. No production release authorization based on benign fixture alone.

## Qualification after VM exists

Use an elevated Windows PowerShell inside VM. Download these unchanged scripts from exact [SEC-1A source](https://github.com/Hyperbog/NWN-EE-Mods/tree/e8d60624ed9585ccef9db362a0036cc944e0f3df/tools/security): DefenderEvidence.ps1, Test-DefenderEvidence.ps1, Invoke-DefenderProbe.ps1. Place together in a new folder, review, and run from that folder using normal script execution policy:

```powershell
.\Test-DefenderEvidence.ps1
.\Invoke-DefenderProbe.ps1 -EvidencePath (Join-Path (Get-Location) 'sec1-probe.json')
```

Require SEC1_FIXTURE_TESTS_PASS and SEC1_BENIGN_PROBE_PASS with actual JSON evidence; stop on refusal. Local run_id/commit environment may be null outside CI; record source commit separately. Review the evidence for private paths before sharing. Validate event resource/id schema on actual VM; previous CI stopped before scan. No repeated variant tests or security configuration changes. A clean probe establishes capability only, not mod clearance. Exact-package acceptance is a subsequent implementation step, and vendor classification remains independently necessary.

## Sources

- https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/get-started/install-hyper-v
- https://learn.microsoft.com/en-us/windows/whats-new/windows-11-requirements
- https://www.microsoft.com/en-us/evalcenter/evaluate-windows-11-enterprise
- https://docs.github.com/en/actions/reference/security/secure-use

SEC-1B readiness gate: owner to run the single read-only host readiness command in an elevated Developer Command Prompt, or identify an existing isolated licensed Windows 11 VM. Review host edition, hypervisor present, CPU virtualization/SLAT flags, RAM/free disk and Hyper-V feature state before proposing setup. See [environment procedure](docs/testing/SEC1_WINDOWS_ENVIRONMENT.md). No activation or provisioning authorized yet. After ready VM exists, run unchanged harmless probe at e8d60624 (no mod DLLs) and inspect result; only then design exact-package release verification. Vendor review remains independently pending; production hold, source/pin and Peninsula suspension unchanged.
