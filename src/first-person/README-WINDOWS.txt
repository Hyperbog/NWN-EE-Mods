Enhanced First Person (EFP) @VERSION@ -- Windows x64 development preview
Distribution commit: @SOURCE_COMMIT@
Based on NWNCX:EE by Michał Piasecki and contributors: https://github.com/nwncxee/cx

Revision 23 test build based on official CX v0.19.1
Windows x64, NWN:EE 8193.37-17, single-player, Alloy and Driving camera.
This preview requires an existing compatible CX installation. CI artifacts
are unpublished. The release installer only works for published packages.

PLAY
Select Driving in NWN. Open CX settings > Camera > Enhanced First Person.
Use Enhanced First Person defaults on. Switch it off for your Driving profile.
To hide the settings too, deactivate EFP in Mod & Asset Manager > Mod Manager.
Existing settings take priority. New profiles use a 93-degree horizontal view,
a dot reticle and both turn synchronization and equipment smoothing.

Aim and left-click to interact. Right-click for the context menu. Hold Alt
to point freely. Hold Shift to run forward. Press Space to jump.
Hold Mouse 4 while using an action to target yourself, or tap it with a
target cursor open. NWN checks whether you are eligible. Under Targeting,
rebind Target Self to a free key or thumb button or hide the Self hint.
Press Backspace in the binding control to unbind it.
Hold your Target Self key to outline known self-use actions on the CX
quickbar. Under Targeting choose Off, Steady or Gentle pulse, set the
color and thickness, or include depleted actions with a dim border.
The game checks actual use. Unknown powers may remain unmarked.
Custom outlines cover doors, usable objects, items and loot by default.
Choose Doors only for fewer highlights or Off to hide them. Reticle labels
are optional. Select a scope and enable the name, action or both.

INSTALL OR SWITCH A PUBLISHED VERSION
This is a replacement package for an existing compatible CX installation.
All five existing CX DLLs must be present: version.dll, cx_openal.dll,
phonon.dll, shaderc_shared.dll and vma.dll. No verified fresh-install
bootstrap is documented. Stop if these prerequisites are not met.
Close Neverwinter Nights. Do not extract this ZIP into the game directory.
Preserve cx.cfg, saves and the rollback backup. Review the pinned installer:
https://github.com/Hyperbog/NWN-EE-Mods/blob/@SOURCE_COMMIT@/tools/Install-EFP.ps1
Save that script locally. In CMD, replace the two path placeholders:
  powershell -NoProfile -File "PATH_TO_REVIEWED_INSTALLER.ps1" -SourceCommit @SOURCE_COMMIT@ -GamePath "PATH_TO_GAME_ROOT_OR_BIN_WIN32"
The installer checks the exact release, executable and five DLL hashes,
backs up the prior runtime and prints ROLLBACK BACKUP and SWITCHED_AND_VERIFIED.
Record the backup path and verify all five installed hashes against the release manifest.
Known executable: NWN:EE 8193.37-17. Do not bypass an executable or hash refusal.
Exact release: https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-@VERSION@-@SOURCE_COMMIT@

UNDO / RESTORE YOUR OWN PRE-INSTALL SNAPSHOT
Close NWN. Do not delete DLLs. Use the same installer and printed backup path:
  powershell -NoProfile -File "PATH_TO_REVIEWED_INSTALLER.ps1" -RestoreBackup "PRINTED_BACKUP_DIRECTORY"
Supply the original -WorkDir and -ExpectedExeSha256 if customized.
If the backup or installer is unavailable or refuses, stop and seek EFP support.
Installer guide: https://github.com/Hyperbog/NWN-EE-Mods/blob/@SOURCE_COMMIT@/docs/INSTALLER.md

TROUBLESHOOTING
In the EFP panel, show advanced settings. Under Troubleshooting, enable
Detailed EFP logging before reproducing the problem. Close the game and
save logs/cx.log from your NWN profile before the next launch. Turn logging
off again after testing. A new session resets the diagnostic limits.
Normal logging keeps short jump outcomes. Enable detailed logging before
takeoff to collect jump timing and bounded terrain traces for failures.

SUPPORT / LICENSES
EFP issues: https://github.com/Hyperbog/NWN-EE-Mods/issues
Report exact release identity, all five DLL hashes, game build, reproduction steps
and relevant cx.log excerpts. Review logs for private information before sharing.
Do not disable antivirus or bypass verification to install a rejected package.
LICENSES.txt preserves the upstream and dependency notices verbatim.
LICENSE-EFP.txt and THIRD_PARTY_NOTICES.md describe EFP contributions and attribution.
