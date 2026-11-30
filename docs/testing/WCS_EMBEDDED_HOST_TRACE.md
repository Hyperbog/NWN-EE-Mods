# WCS-3A — collect the Windows single-player host code

The Windows export was received and analyzed. The [embedded host audit](RESULTS/2026-11-30-WCS-3A-embedded-host.md) records the current checkpoint.

Use this once on the Windows PC where you ran the Peninsula test. The collector checks the SHA-256 of your installed `nwmain.exe` and reads selected executable sections. It writes a small ZIP on your Desktop.

1. Open [Export-PeninsulaHostTrace.ps1](../../tools/diagnostics/Export-PeninsulaHostTrace.ps1) on GitHub and use **Download raw file** to save it to **Downloads**. Keep the filename `Export-PeninsulaHostTrace.ps1`.
2. Open PowerShell and run the following. Use the actual path to your installed NWN:EE executable. If the script downloaded elsewhere, replace the first quoted path with its full location.

   ```powershell
   & "$env:USERPROFILE\Downloads\Export-PeninsulaHostTrace.ps1" -Executable 'C:\path\to\Neverwinter Nights\bin\win32\nwmain.exe'
   ```

3. Attach the **Peninsula-embedded-host-…zip** printed by PowerShell to the current chat. If the command stops, copy the exact PowerShell error into the chat.

The collector runs without launching NWN:EE, installing a DLL, compiling the game, or repeating the wall test. Send the ZIP privately. It contains a symbol manifest and bounded machine-code windows. The script reads only the executable and takes no saves, screenshots, logs, credentials or configuration.

## Review the export

The manifest must report schema 1, image `nwmain.exe`, game `8193.37-17`, and SHA-256 `3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a`. Verify ZIP CRCs, matched filenames, sizes, ranges and statuses. Use the supplied image base for disassembly and follow actual targets and exits. The upper range limit is the next distinct exported RVA, the containing section boundary or the per-routine cap, whichever comes first. Record any targeted branch that escapes its window. Missing or forwarded exports are explicit. The script resolves the embedded host from its own PE exports and uses the previously verified game-specific RVA only for the local prediction callee.

Compare the embedded candidate checks, pre-query relocation and normal step commit against the [approved prototype checkpoint](RESULTS/2026-11-29-WCS-3A-embedded-host-preflight.md). Validate actor/action ownership, height provenance and original native responses before activating a hook. If the required exports are absent, map only independently supported references in the matching executable or document which seam is unavailable.
