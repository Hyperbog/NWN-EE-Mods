# Enhanced First Person (EFP) — Neverwinter Nights: Enhanced Edition

The Peninsula replay confirmed unsafe client prediction and revealed that the observer compared tagged and untagged area IDs. The new single-player review build corrects the comparison and applies the 0.51 m clearance to native drive. [Findings and verification](docs/testing/RESULTS/2026-11-30-WCS-3A-host-clearance-candidate.md) · [Windows replay](docs/testing/WCS_HOST_CLEARANCE_REVIEW.md)

The Windows game export confirmed distinct host recovery, path generation and active-leg commits. The WCS-3A review build records those paths and the local prediction for one Peninsula replay. [Embedded host audit](docs/testing/RESULTS/2026-11-30-WCS-3A-embedded-host.md) · [Windows review steps](docs/testing/WCS_EMBEDDED_HOST_REVIEW.md)

The owner approved the WCS-3A single-player host prototype. The clearance rule passed off-game tests. The Windows executable export is needed to verify the native movement and recovery paths before a runtime build. [Checkpoint](docs/testing/RESULTS/2026-11-29-WCS-3A-embedded-host-preflight.md) · [Windows steps](docs/testing/WCS_EMBEDDED_HOST_TRACE.md)

WCS-3A verified that ordinary DriveControl sends the current actor coordinates and movement intent. Client prediction and authoritative path creation have separate destinations. That finding led to the approved single-player host scope. [Native path and proposed scope](docs/testing/RESULTS/2026-11-29-WCS-3A-native-path-authority.md)

WCS-3A verified the native drive message writer. The initial export captured only the opening unwind fragments of the destination-producing routines. The revised read-only collection covers their observed branch targets. [Native export review](docs/testing/RESULTS/2026-11-29-WCS-3A-native-drive-export.md)

The WCS-3A preview blocked Forward at about 0.60 m, and an already-issued native drive then traveled another 0.49 m. The trial failed at the native path handoff. The next step is read-only examination of the drive destination. [Live results](docs/testing/RESULTS/2026-11-29-WCS-3A-clearance-live.md)

The approved WCS-3A Peninsula clearance prototype is built and independently verified. The review now measures the actual native stop, boot and view clearance, and retreat in the original save. [Prototype report](docs/testing/RESULTS/2026-11-29-WCS-3A-clearance-preview.md)

The corrected WCS-3A capture confirms boot, equipment and view overlap with the Peninsula facade while the native actor root stays on the walkable side. A grounded keyboard clearance prototype is proposed for approval. [Outcome and proposal](docs/testing/RESULTS/2026-11-29-WCS-3A-reflection-capture.md)

Experimental first-person camera, movement, jumping and combat-reticle modification integrated into [NWNCX:EE](https://github.com/nwncxee/cx). The target is responsive Oblivion/Skyrim-style first-person control: the eye follows the actor's position and mouse orientation, never retreats to avoid wall clipping. Minor wall clipping is acceptable.

## Current development state

**M11-CX0143 development preview — not a stable release.** CX v0.14.3 is integrated at source `d9461489`. [Windows CI](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/46192655491) passed and the [exact candidate](https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-M11-CX0143-a557fac341227509c4306b27a000b65f15fcf715) is published. The latest gameplay report is functional with residual NPC-contact jitter; INSTALLED: all six executable/runtime hashes matched on 2026-11-28; full gameplay acceptance is pending. OBSERVED: walking into a wall produces persistent see-through after movement stops. Separate [collision endeavor](docs/WORLD_COLLISION_SCOPE.md) is scoped; see STATUS and HANDOFF for next diagnostic. Read [STATUS.md](STATUS.md) and [HANDOFF.md](HANDOFF.md) for current evidence and next action.

**Diagnostic checkpoint:** Codex's separate Peninsula wall capture has compiled successfully at CX `1647b75e`; the installed EFP and distribution pin remain `d9461489`. [Recovery record](docs/testing/RESULTS/2026-11-28-M11-CX0143-peninsula-diagnostic.md). Do not install the diagnostic as a normal release. Artifact verified; temporary installation only through [controlled procedure](docs/testing/PENINSULA_DIAGNOSTIC.md).

**Current blocker:** baseline EFP `version.dll` is present and hash-matched again after Defender quarantine; full runtime, rollback and security clearance remain pending. [Developer release-security plan](docs/RELEASE_SECURITY.md). Diagnostic not installed. See [STATUS.md](STATUS.md) and [HANDOFF.md](HANDOFF.md); do not launch or reinstall before security review.

## Installation and rollback

Current candidate: see [STATUS.md](STATUS.md) and the exact release above. No reinstall is requested. The older rollback below is historical; restore your own verified snapshot if needed.

[Designated Phase 13C.2 rollback release](https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-M11-6e9dafd9215c4a86b903ef8c1e54e39fd005fbdd) — distribution `6e9dafd9215c4a86b903ef8c1e54e39fd005fbdd`, CX `0ae674ac58cd0cf2579d8f99d832f52fa04968e7`, tree `17c95a8484b1825aa8bd8296ede84508f410581b`. NWN:EE 8193.37-17, nwmain.exe SHA-256 `3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a`; ZIP SHA-256 `73509022036694eff19fd97f9b0919daaf5417668cd100ce2683dd3ff9b2f421`; version.dll SHA-256 `24f9d257199b6673395c2f5c2b5a1e7653bee9fc42e70c071a31d1bfe73600b6`.

Use the [portable installer guide](docs/INSTALLER.md) with your own GamePath. All five existing CX DLLs must be present; no separately verified fresh-install bootstrap is documented here. Close NWN and preserve cx.cfg, saves and the printed rollback backup. Do not unzip over an existing runtime or delete its DLLs to uninstall. Reinstalling the designated release is different from restoring your own pre-install snapshot.

### Historical procedure — 2026-11-26 (superseded; do not run)

Use the [M11 exact-commit preview release](https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-M11-7a26ce3a909f13f7c5dee2afbc022febc2616f4e). The original pinned M11 installer below is the known historical deployment procedure. Phase 1.3 portable installer passed Windows fixture CI ([45903157287](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/45903157287)); see [portable installer guide](docs/INSTALLER.md). Do not install into another game build or mix runtime versions. Close NWN before changing runtime files. For the original tester only, in ordinary CMD:

```cmd
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; $p=Join-Path $env:TEMP 'Install-EFP-M11.ps1'; Invoke-WebRequest -UseBasicParsing -Uri 'https://raw.githubusercontent.com/Hyperbog/NWN-EE-Mods/7a26ce3a909f13f7c5dee2afbc022febc2616f4e/tools/Install-EFP.ps1' -OutFile $p; & $p -Version M11 -SourceCommit 7a26ce3a909f13f7c5dee2afbc022febc2616f4e"
```

Expected: installer checks the exact release and game hashes, snapshots all five DLLs, prints ROLLBACK BACKUP and SWITCHED_AND_VERIFIED. Confirm the installed version.dll checksum against STATUS.md. Preserve cx.cfg and saves. To undo, close NWN and use the exact rollback directory printed by that installation:

```cmd
powershell -NoProfile -ExecutionPolicy Bypass -File "%TEMP%\Install-EFP-M11.ps1" -RestoreBackup "PATH_PRINTED_BY_INSTALLER"
```

Replace the placeholder with the recorded backup path. If the backup or installer is unavailable or refuses, do not bypass checks. No local compilation required.

## Development and known limits

- [Current feature reference](docs/ENHANCED_FIRST_PERSON_FEATURES.md)
- [Version register](docs/FIRST_PERSON_VERSIONS.md)
- [Cloud build guide](docs/CLOUD_RELEASES.md)
- [Upstream synchronization procedure](docs/UPSTREAM_SYNC.md)
- [Historical records](docs/history/README.md)
- [Technical references](docs/REFERENCES.md)
- [Inactive diagnostic probes](tools/diagnostics/README.md)
- [Project brief and working agreement](docs/PROJECT_BRIEF.md)
- [Camera architecture decision (ADR-002)](docs/decisions/ADR-002-animation-aware-eye.md) and [horizontal FOV (ADR-004)](docs/decisions/ADR-004-horizontal-fov.md)
- [Gameplay acceptance checklist](docs/testing/CHECKLIST.md)
- [M11 test record](docs/testing/RESULTS/2026-11-26-M11.md)
- [Changelog](CHANGELOG.md) and [open issues](https://github.com/Hyperbog/NWN-EE-Mods/issues)

READ: Phase 2.4 direct-source CI pins the equivalent M11 commit/tree in [BUILD_PLAN.json](src/first-person/BUILD_PLAN.json) from [Hyperbog/cx](https://github.com/Hyperbog/cx). COMPILED: final direct-source CI [45910684322](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/45910684322) passed after reconstruction retirement; historical overlay and patch inputs are retired from active main and preserved at the [legacy recovery checkpoint](docs/history/LEGACY_RECONSTRUCTION.md). This is historical build evidence, not current installation guidance. This is not a standalone C# plugin. The five matching runtime DLLs are distributed through Releases, not committed to Git. EFP contributions are under the [MIT license](LICENSE); the original NWNCX copyright and license are retained in [third-party notices](THIRD_PARTY_NOTICES.md). COMPILED: portable installer fixture CI passed; actual Steam/GOG discovery and installation remain unobserved. See [repository standards](docs/REPOSITORY_STANDARDS.md).

Development policy: active work is committed directly to `main`; see [repository standards](docs/REPOSITORY_STANDARDS.md). Optional PR CI remains available. The original pinned base branch is retained for historical recovery only.

[Development backlog](docs/DEVELOPMENT_BACKLOG.md) — historical issue tracking and remaining acceptance work.

WCS-1C asset checkpoint: matching BIF received, embedded AABB identified and measured.

Current WCS-3A checkpoint: [Codex recovery and verified diagnostic package](docs/testing/RESULTS/2026-11-29-WCS-3A-recovery.md); owner local capture pending.
