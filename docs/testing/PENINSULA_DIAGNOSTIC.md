# Peninsula diagnostic — controlled local swap

VERIFIED (2026-11-28): fetched CI artifact 15287725210 bytes independently; 14,928,168 bytes, archive SHA-256 cafe50217c625027b74b9431b54e9399b9720c5c6f436708982cead1af2d6072 matches published digest; ZIP CRC clean, exactly one version.dll, 34,030,080 bytes, SHA-256 1fb9f936f1d0f2333153e1db60e1793c35b231d5cd22053ba991e76ad6a37e00. PE32+ x64; source commit identifier and UTF-16 walltrace strings present. Exact source comparison is one diagnostic-only commit ahead (151 additions, five files); no dependency pins or native build script changes. Existing companion DLL compatibility supported by source review but not independently byte-compared to diagnostic build companions (not uploaded), nor exercised on Windows.

Owner approved temporary DLL-only swap. Preserve current production build pin and original files. Download the exact [artifact](https://github.com/Hyperbog/cx/actions/runs/46205006298/artifacts/15287725210) and [script](../../tools/diagnostics/Peninsula-Diagnostic.ps1) into the same local directory. Script reviewed but not Windows-executed; SHA-256 of LF download supplied in chat: 9eee30d8115bd340a8c59bbe844d2e1e04c4e068e9d76ee3b5d1ee6f733a8804. Close NWN. From CMD (substitute actual paths):

```cmd
powershell -NoProfile -ExecutionPolicy Bypass -File "PATH\Peninsula-Diagnostic.ps1" -Action Verify -GamePath "GAME\bin\win32"
powershell -NoProfile -ExecutionPolicy Bypass -File "PATH\Peninsula-Diagnostic.ps1" -Action Install -GamePath "GAME\bin\win32"
```

Require DIAGNOSTIC_PREFLIGHT_PASS before Install; require DIAGNOSTIC_INSTALLED after. Script verifies exact six baseline hashes and archive/DLL hashes, saves verified backup next to script, checks running process, replaces only version.dll with same-directory staging, checks resulting six hashes, attempts recovery on failure. No config/save writes. Verify action extracts to temporary directory and removes it, no game writes. Stop on any error; do not launch or bypass hash checks. Retain backup directory and report output. No runtime acceptance yet. After successful install use disposable Peninsula save, start capture/video before entering trigger region (actor near 141.72,44.1,4.2); reproduce approach, release, stationary turn and escape within one-shot 20-second window, save fresh cx.log. Check banner and walltrace target/frame/end; stop if missing/incorrect. Await analysis before permanent corrections.

## Restore

Close game. Keep script in same directory as backup. Run:

```cmd
powershell -NoProfile -ExecutionPolicy Bypass -File "PATH\Peninsula-Diagnostic.ps1" -Action Restore -GamePath "GAME\bin\win32"
```

Require BASELINE_RESTORED and six expected baseline hashes. If current DLL is unknown or missing, script refuses: preserve backup, report error, do not launch or improvise. If verification passes but runtime fails, close game and restore. Exact production release remains d9461489; no issue closure or new production package.
