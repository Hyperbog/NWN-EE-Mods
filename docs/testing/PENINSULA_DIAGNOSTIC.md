# Peninsula diagnostic — controlled local swap

VERIFIED (2026-11-28): fetched CI artifact 15287725210 bytes independently; 14,928,168 bytes, archive SHA-256 cafe50217c625027b74b9431b54e9399b9720c5c6f436708982cead1af2d6072 matches published digest; ZIP CRC clean, exactly one version.dll, 34,030,080 bytes, SHA-256 1fb9f936f1d0f2333153e1db60e1793c35b231d5cd22053ba991e76ad6a37e00. PE32+ x64; source commit identifier and UTF-16 walltrace strings present. Exact source comparison is one diagnostic-only commit ahead (151 additions, five files); no dependency pins or native build script changes. Existing companion DLL compatibility supported by source review but not independently byte-compared to diagnostic build companions (not uploaded), nor exercised on Windows.

Owner approved temporary DLL-only swap. Preserve current production build pin and original files. Download the exact [artifact](https://github.com/Hyperbog/cx/actions/runs/46205006298/artifacts/15287725210) and [script](../../tools/diagnostics/Peninsula-Diagnostic.ps1) into the same local directory. R1 supersedes the first script after a parameter initialization failure. OBSERVED: Windows preflight attempt 1 failed before script body at parameter line 5: Join-Path Cannot bind argument to parameter 'Path' because it is an empty string (ParameterArgumentValidationErrorEmptyStringNotAllowed). No game writes occurred on this path. READ correction R1: defer archive default to script body, derive script directory from MyInvocation.MyCommand.Path, guard empty path and reuse resolved directory for backup. Exact diagnostic archive/DLL and all swap/hash safeguards unchanged. Corrected script LF SHA-256 49e0de0533741c2d42cb69fa1fa5f669255a999cf6b065990f22d0ef7fca80f5. Windows execution remains pending; no diagnostic installation accepted. Save the corrected script as Peninsula-Diagnostic-R1.ps1. Close NWN. From CMD (substitute actual paths):

```cmd
powershell -NoProfile -ExecutionPolicy Bypass -File "PATH\Peninsula-Diagnostic-R1.ps1" -Action Verify -GamePath "GAME\bin\win32" -Archive "PATH\Peninsula-wall-diagnostic.zip"
powershell -NoProfile -ExecutionPolicy Bypass -File "PATH\Peninsula-Diagnostic-R1.ps1" -Action Install -GamePath "GAME\bin\win32" -Archive "PATH\Peninsula-wall-diagnostic.zip"
```

Current checkpoint: OBSERVED (2026-11-28 EST): owner executed R1 Verify with explicit archive path; all eight SHA-256 checks matched (six existing runtime files, archive and extracted diagnostic DLL), final marker DIAGNOSTIC_PREFLIGHT_PASS. Original parameter initialization failure resolved on retry. No game writes by Verify. Production baseline d9461489 remains installed as of preflight; diagnostic 1647b75e not yet installed. Install and Restore branches not yet Windows-executed; runtime compatibility and capture remain unverified. Run R1 Install and submit complete output before launching the game. Require DIAGNOSTIC_PREFLIGHT_PASS before Install; require DIAGNOSTIC_INSTALLED after. Script verifies exact six baseline hashes and archive/DLL hashes, saves verified backup next to script, checks running process, replaces only version.dll with same-directory staging, checks resulting six hashes, attempts recovery on failure. No config/save writes. Verify action extracts to temporary directory and removes it, no game writes. Stop on any error; do not launch or bypass hash checks. Retain backup directory and report output. No runtime acceptance yet. After successful install use disposable Peninsula save, start capture/video before entering trigger region (actor near 141.72,44.1,4.2); reproduce approach, release, stationary turn and escape within one-shot 20-second window, save fresh cx.log. Check banner and walltrace target/frame/end; stop if missing/incorrect. Await analysis before permanent corrections.

## Restore

Close game. Keep script in same directory as backup. Run:

```cmd
powershell -NoProfile -ExecutionPolicy Bypass -File "PATH\Peninsula-Diagnostic-R1.ps1" -Action Restore -GamePath "GAME\bin\win32"
```

Require BASELINE_RESTORED and six expected baseline hashes. If current DLL is unknown or missing, script refuses: preserve backup, report error, do not launch or improvise. If verification passes but runtime fails, close game and restore. Exact production release remains d9461489; no issue closure or new production package.
