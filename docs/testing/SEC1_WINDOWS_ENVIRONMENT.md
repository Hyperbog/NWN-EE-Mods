# SEC-1B — dedicated Windows verification environment

**CANCELLED — historical procedure only.** Owner directs immediate return to mod development. Do not continue guest provisioning or purchase licensing. Host Hyper-V is enabled; no VM created. No further host changes requested.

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

## Host readiness acceptance and activation checkpoint

OBSERVED (SEC-1B): owner R1 direct PowerShell readiness command succeeded. Windows 11 Pro x64 build 26200, 31.7 GB RAM, HypervisorPresent=False, firmware virtualization=True, SLAT=True; fixed volumes C: 280.2 GB free, D: 263.4 GB, F: 47.1 GB, H: 784 GB. Hyper-V-All Disabled. Host meets measured readiness criteria; separate VM monitor mode and hardware DEP checks not reported, final activation/start still unverified. R1 command correction accepted. Proposed VM NWN-SECURITY-QA, Generation 2, 4 vCPU, 8 GB RAM, dynamic disk maximum 100 GB, C:\VMs\NWN-SECURITY-QA provisional to separate game drive. No host changes made by assistant; no VM or license provisioned.

SEC-1B next: owner may enable Hyper-V through elevated PowerShell `Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V -All -NoRestart`, save work and restart manually if requested, then report `Get-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V-All | Select-Object FeatureName,State` and `Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent` plus `Get-VMHost | Select-Object VirtualMachinePath,VirtualHardDiskPath`. Activation can affect third-party virtualization compatibility; owner chooses whether to proceed. Do not change Defender or other protections. Do not create VM until host activation verified and suitable Windows guest licensing/ISO established. No changes to production source/pin/publication hold, diagnostic or runtime. See [environment procedure](SEC1_WINDOWS_ENVIRONMENT.md).

Microsoft installation guidance: https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/get-started/install-hyper-v and hardware requirements: https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/system-requirements-for-hyper-v-on-windows. Compatibility note: https://learn.microsoft.com/en-us/troubleshoot/windows-client/application-management/virtualization-apps-not-work-with-hyper-v. Use NoRestart to avoid an unsolicited reboot; restart after saving work. Stop on failure. No game or security settings changes are part of activation.

## Hyper-V activation partial verification

OBSERVED (SEC-1B): owner post-activation output reports Microsoft-Hyper-V-All Enabled. Get-VMHost failed with CommandNotFoundException. HypervisorPresent value not visible in mixed-format output; running hypervisor and vmms status not established. Management module may be absent or not loaded; exact cause not yet known. No VM creation or runtime changes.

Run directly in elevated PowerShell:

```powershell
Get-CimInstance Win32_ComputerSystem |
    Select-Object HypervisorPresent |
    Format-List

Get-WindowsOptionalFeature -Online |
    Where-Object FeatureName -like '*Hyper-V*' |
    Select-Object FeatureName, State |
    Format-Table -AutoSize

Get-Module -ListAvailable -Name Hyper-V |
    Select-Object Name, Version, Path |
    Format-List

Get-Service -Name vmms -ErrorAction SilentlyContinue |
    Select-Object Name, Status, StartType |
    Format-List
```

Await read-only component diagnostic output from elevated PowerShell, using separately formatted queries in [environment procedure](SEC1_WINDOWS_ENVIRONMENT.md). If management PowerShell feature is disabled, review targeted Microsoft-Hyper-V-Management-PowerShell installation; if enabled but unavailable, investigate module discovery and pending restart rather than blindly reinstalling. Do not create VM or modify firmware/boot settings yet. Production publication hold, source and build pin unchanged; Peninsula suspended.

Microsoft reference: https://learn.microsoft.com/en-us/powershell/windows/module-compatibility and https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/get-started/install-hyper-v.

## Hyper-V boot evidence and restart checkpoint

OBSERVED (SEC-1B): all seven Hyper-V optional features Enabled; HypervisorPresent=False; module discovery returned no result; explicit Get-Service vmms returned NoServiceFoundForGivenName. Current BCD loader output has no explicit hypervisorlaunchtype entry; this does not establish effective inherited policy. LastBootUpTime 2026-11-25 18:38:20, predating Hyper-V enablement on 2026-11-28 using NoRestart. CBS RebootPending query produced no visible result. A full restart has not yet been verified and is the immediate next action; do not infer an installed-component defect before reboot. No VM provisioned; no changes to boot configuration, BIOS or security settings directed.

Save work and run `Restart-Computer`. After reboot, run in elevated PowerShell:

```powershell
Get-CimInstance Win32_OperatingSystem |
    Select-Object LastBootUpTime |
    Format-List

Get-CimInstance Win32_ComputerSystem |
    Select-Object HypervisorPresent |
    Format-List

Get-Service -Name vmms |
    Format-List Name, Status, StartType

Get-VMHost |
    Format-List VirtualMachinePath, VirtualHardDiskPath
```

Owner to save work and execute Restart-Computer, then run post-restart verification in elevated PowerShell. Require new boot timestamp, HypervisorPresent=True, available vmms service and successful Get-VMHost before VM creation. No BCD/registry/firmware changes or reinstall until restart verified. If still blocked, reassess host troubleshooting scope. Publication hold and source/build pin unchanged; Peninsula suspended.

Microsoft installation reference: https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/get-started/install-hyper-v.

## Hyper-V activation accepted — guest preparation

OBSERVED (SEC-1B): owner post-restart verification passed. LastBootUpTime 2026-11-28 21:30:36 EST; HypervisorPresent=True; vmms Running, Automatic; Get-VMHost returned valid default VM and virtual hard disk paths. Previous missing module/service issue resolved after restart. Hyper-V operational; no further boot, registry, firmware or component changes indicated. No VM created yet; proposed separate C:\VMs\NWN-SECURITY-QA path remains provisional. Production source and pin unchanged.

SEC-1B.2 next: obtain official x64 Windows 11 installation ISO and establish guest licensing. Microsoft Evaluation Center offers 90-day Enterprise evaluation subject to eligibility/terms, registration and account requirements; use only if eligible, otherwise use official Windows 11 installation media with separate appropriate guest license. Host activation alone does not license a separate guest. Download via https://www.microsoft.com/en-us/evalcenter/evaluate-windows-11-enterprise or https://www.microsoft.com/en-us/software-download/windows11, save in Downloads, do not mount or run setup on host. Owner to report exact ISO path, selected edition/licensing route and SHA-256 from Get-FileHash; compare to corresponding Microsoft published digest when available. No account registration/purchase by assistant. Then provision Generation 2 VM with Secure Boot/vTPM, proposed 4 vCPU, 8 GB RAM, 100 GB dynamic disk. Keep normal security protection; no host shares, persistent runner registration or mod binaries. Guest qualification and vendor review remain pending. Production publication hold unchanged.

Report downloaded ISO identity using direct PowerShell (read-only):

```powershell
Get-ChildItem -LiteralPath (Join-Path $env:USERPROFILE 'Downloads') -Filter '*.iso' -File |
    ForEach-Object { Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256 } |
    Format-List Algorithm, Hash, Path
```
