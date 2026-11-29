# Codex interruption recovery — Peninsula wall diagnostic

READ/COMPILED (2026-11-28 EST): Codex recorded frame-level Peninsula wall exposure in distribution commit 7d874aa24e43c6bf5b5ffc6fc729f5e519229d4b; source main advanced to diagnostic-only 1647b75eebac792774d9fe5d8a1d70aa575fa3ed (tree 037c0edadca83982ca7fe5335e945ef5e8b18c10), direct child of the installed d9461489 baseline. The distribution BUILD_PLAN remains pinned to d9461489, revision 5; no diagnostic release or installation. [Manual Windows diagnostic CI 46205006298](https://github.com/Hyperbog/cx/actions/runs/46205006298), job 141165560140, completed successfully at 19:15 EST; uploaded [Peninsula-wall-diagnostic artifact 15287725210](https://github.com/Hyperbog/cx/actions/runs/46205006298/artifacts/15287725210), 14,928,168 bytes, archive SHA-256 cafe50217c625027b74b9431b54e9399b9720c5c6f436708982cead1af2d6072. CI log confirms exact checkout and CXWallCapture=true environment. Archive not independently downloaded/hashed; extracted DLL hash and runtime capture unverified.

## Last completed work

[Codex evidence](2026-11-28-M11-CX0143-world-clipping.md): Chapter One Peninsula save and released input within tile (14,4), tcn01 tile ID 16 orientation 3. Video frames 84/85 (2.790/2.824 s) show abrupt wall exposure; 62 stationary inbound XY samples after release, no same-frame correlation. Eye/near plane crossing favored by Codex, but visibility/collision attribution not established. These are Codex's recorded findings, not an independent review of the original save/video.

[Source commit](https://github.com/Hyperbog/cx/commit/1647b75eebac792774d9fe5d8a1d70aa575fa3ed): 151 additions, five files; opt-in CX_WALL_CAPTURE, PeninsulaWallTrace.cs, CameraService.cs, RenderSnapshot.cs, managed project property, manually dispatched diagnostic workflow. No intentional collision or camera behavior modification. READ limits: acquisition uses a fixed ray on tile (14,4), gated by actor XYZ proximity, not explicit area resref; it may select the wrong triangle or no part. Logs signed distances to an infinite triangle plane (not finite overlap), and pre-publish DB visibility/fade/slot state (not final draw submission); no new native sweep ownership/result trace is included. A successful compile does not establish correct near-plane convention, target identity, actual rendering or collision attribution. Evaluate actual capture before claiming any of these.

## Continuation

Exact next action: review the existing diagnostic and its artifact; do not rebuild or repeat Codex's implementation merely because the response was interrupted. Confirm artifact archive and extracted DLL identity, verify diagnostic build provenance and compatibility with the four unchanged companion DLLs, establish explicit owner-approved temporary swap and exact rollback to verified d9461489 version.dll, with game closed and prior config/saves preserved. No normal distribution pin change. Only after this gate, reproduce Peninsula save tile (14,4) within the one-shot 20-second capture window, record timestamp/video and fresh cx.log with [walltrace] begin/target/frame/end. Verify target matches actual facade and frame measurements are usable; if not, stop and refine instrumentation. No collision or camera behavior change until evidence identifies cause. Existing Group A wall exposure FAIL for this reproduction; other scenario results remain unreported. Keep issues open.

Only committed remote work and CI verified. Codex private transcript/local uncommitted changes unavailable; exact last response text unknown. No diagnostic DLL installed, no runtime tests performed, no production package published. Installed release remains six-hash-verified d9461489. Preserve existing workflow and update HANDOFF at each checkpoint.

## Artifact verification and installation checkpoint

VERIFIED (2026-11-28): fetched CI artifact 15287725210 bytes independently; 14,928,168 bytes, archive SHA-256 cafe50217c625027b74b9431b54e9399b9720c5c6f436708982cead1af2d6072 matches published digest; ZIP CRC clean, exactly one version.dll, 34,030,080 bytes, SHA-256 1fb9f936f1d0f2333153e1db60e1793c35b231d5cd22053ba991e76ad6a37e00. PE32+ x64; source commit identifier and UTF-16 walltrace strings present. Exact source comparison is one diagnostic-only commit ahead (151 additions, five files); no dependency pins or native build script changes. Existing companion DLL compatibility supported by source review but not independently byte-compared to diagnostic build companions (not uploaded), nor exercised on Windows.

Owner authorized controlled diagnostic installation. Await Windows preflight output DIAGNOSTIC_PREFLIGHT_PASS, then guarded Install output DIAGNOSTIC_INSTALLED; see [procedure](../PENINSULA_DIAGNOSTIC.md). Preserve original d9461489 DLL in script-adjacent Peninsula-rollback-d9461489, check six hashes before and after; do not launch on refusal. Script read-reviewed only, not executed or fixture-tested on Windows. No diagnostic installation or runtime test observed yet. After successful swap, require startup banner 1647b75e and a fresh 20-second Peninsula wall capture, then restore original with Restore and six matching hashes. No production pin, config, saves, companion DLL or collision behavior changes. Do not claim root cause from the diagnostic's limited measurements.

## Preflight attempt 1 / R1

OBSERVED: Windows preflight attempt 1 failed before script body at parameter line 5: Join-Path Cannot bind argument to parameter 'Path' because it is an empty string (ParameterArgumentValidationErrorEmptyStringNotAllowed). No game writes occurred on this path. READ correction R1: defer archive default to script body, derive script directory from MyInvocation.MyCommand.Path, guard empty path and reuse resolved directory for backup. Exact diagnostic archive/DLL and all swap/hash safeguards unchanged. Corrected script LF SHA-256 49e0de0533741c2d42cb69fa1fa5f669255a999cf6b065990f22d0ef7fca80f5. Windows execution remains pending; no diagnostic installation accepted.

Await the owner's R1 Verify output only (DIAGNOSTIC_PREFLIGHT_PASS); use explicit -Archive path per [procedure](../PENINSULA_DIAGNOSTIC.md). Do not install or launch until successful preflight reviewed. If this second attempt fails, stop and reassess per two-attempt rule. Existing production baseline d9461489 remains unchanged; source diagnostic 1647b75e and production BUILD_PLAN unchanged.

## R1 Windows preflight acceptance

OBSERVED (2026-11-28 EST): owner executed R1 Verify with explicit archive path; all eight SHA-256 checks matched (six existing runtime files, archive and extracted diagnostic DLL), final marker DIAGNOSTIC_PREFLIGHT_PASS. Original parameter initialization failure resolved on retry. No game writes by Verify. Production baseline d9461489 remains installed as of preflight; diagnostic 1647b75e not yet installed. Install and Restore branches not yet Windows-executed; runtime compatibility and capture remain unverified.

| File | Actual SHA-256 | Result |
| --- | --- | --- |
| nwmain.exe | 3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a | PASS |
| version.dll (baseline) | d5e7355ca919a549b58c7e587db484a5b9c4d5e092a0ccfc51af43f3abcef138 | PASS |
| cx_openal.dll | 3963b06e319180700be0bcc0d027336664bb3a4975876b4a5442f10746fab5b4 | PASS |
| phonon.dll | ca3dbc01dbc24492717011e80f6a51404ca143ae344ca660971d2c983f1e058d | PASS |
| shaderc_shared.dll | 8e13592eac48b94755e4aa4c41552b210b41ca906d0bfe35b0a6d47a97d0b7c6 | PASS |
| vma.dll | 504da73d9a8bb5acca40d8b563d8898c536329de07a1638f8cd9dbe1126d661e | PASS |
| Peninsula-wall-diagnostic.zip | cafe50217c625027b74b9431b54e9399b9720c5c6f436708982cead1af2d6072 | PASS |
| version.dll (diagnostic) | 1fb9f936f1d0f2333153e1db60e1793c35b231d5cd22053ba991e76ad6a37e00 | PASS |

Await owner R1 Install output, using same script and explicit archive path per [procedure](../PENINSULA_DIAGNOSTIC.md). Require backup of original version.dll verified against d5e7355ca919a549b58c7e587db484a5b9c4d5e092a0ccfc51af43f3abcef138, diagnostic installed hash 1fb9f936f1d0f2333153e1db60e1793c35b231d5cd22053ba991e76ad6a37e00, all other five files unchanged and DIAGNOSTIC_INSTALLED. Keep game closed until output reviewed. If failure stop and preserve backup. After acceptance, stage one-shot Peninsula capture and exact restore. No production pin, source or issue changes.

## R1 installation attempt — security block

OBSERVED: R1 Install passed six runtime hashes, exact archive and extracted diagnostic DLL hashes, then a second six-file baseline check. Get-FileHash failed on the script-adjacent Peninsula-rollback-d9461489/version.dll with FileReadError: Operation did not complete successfully because the file contains a virus or potentially unwanted software. Source review confirms backup verification precedes Swap; replacement was not reached and DIAGNOSTIC_INSTALLED absent. Backup may be blocked or quarantined; post-error live identity not yet rechecked. Security vendor, detection name and disposition unknown. Matching source/CI hashes do not establish benignity; false positive is not confirmed. No raw personal paths published.

BLOCKED — keep game closed, no retry/restore/renaming/moving flagged DLL, no exclusions or disabling security. Owner to provide Windows Security Protection history (or active antivirus event) detection name, severity, action/status, affected item and time; recheck live baseline hash read-only, stopping if access denied or detection recurs. If confirmed security detection, seek vendor analysis/false-positive review before proceeding; do not bypass. No verified rollback backup, diagnostic installation, capture, or gameplay acceptance. Production BUILD_PLAN and source unchanged. Resume controlled install only after security disposition and verified backup; preserve two-attempt rule and existing evidence.
