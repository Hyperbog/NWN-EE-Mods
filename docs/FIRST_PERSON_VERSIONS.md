# EFP version register

[STATUS.md](../STATUS.md) is authoritative. Milestone names identify historical source checkpoints, not independent stable releases. See [the archived register](history/FIRST_PERSON_VERSIONS.md) for original records.

| Milestone | Role | Historical record |
|---|---|---|
| J4 | OBSERVED: terrain-jump checkpoint (23/23 reported completed jumps in the earlier test session) | [J4](history/FIRST_PERSON_J4.md) |
| M1 | READ: EFP settings integration | [M1](history/M1_CX_SETTINGS_MENU.md) |
| M2 | READ: menu clarity | [M2](history/M2_SETTINGS_AUDIT.md) |
| M3 | READ: baked controls and turn correction | [M3](history/M3_BAKED_CONTROLS_AND_TURN.md) |
| M4 | READ: mandatory Action Camera | [M4](history/M4_ACTION_CAMERA.md) |
| M5 | OBSERVED: M5-rc1 NPC dialogue accepted; no global baseline | [M5](history/M5_NPC_DIALOGUE_CAMERA.md) |
| M6 | READ: retired wall release experiment | [M6](history/M6_WALL_RELEASE.md) |
| M7 | READ: retired wall near-plane experiment | [M7](history/M7_WALL_NEAR_PLANE.md) |
| M8 | READ: retired stable wall-contact experiment | [M8](history/M8_STABLE_WALL_CONTACT.md) |
| M9 | READ: retired blocked-drive recovery experiment | [M9](history/M9_BLOCKED_DRIVE_RECOVERY.md) |
| M10 | READ: retired stationary-eye/local-path experiment | [M10](history/M10_STATIONARY_EYE_AND_LOCAL_PATH.md) |
| M11 | OBSERVED: installed candidate; gameplay acceptance not met | [M11](history/M11_FIXED_EYE_NATIVE_MOVEMENT.md), [results](testing/RESULTS/2026-11-26-M11.md) |

## Current build and historical rollback

READ: M11-CX0143 (packaging revision 5), source `d9461489f66a81c785a257f689b2495e8d0ebbb3`, tree `4942236e949c7ec5066bc671c7d6adce34259b2b`, distribution build pin `a557fac341227509c4306b27a000b65f15fcf715`. Source main and distribution build pin match; documentation-only commits may advance distribution main without changing the build identity. COMPILED: [push CI 46192655491](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/46192655491), build 141126757117 and publish 141128294023 succeeded, including exact source checkout, archive integrity, installer fixtures and five-DLL verification. PACKAGED: [exact prerelease](https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-M11-CX0143-a557fac341227509c4306b27a000b65f15fcf715), ZIP 37,580,239 bytes; GitHub asset digest agrees with CI manifest: `cce92e8eea86a14d9c6c7383632e3265f385f0553a2eccd2fe3021eaba07bbbb`. No independent download/rehash or native executable ABI check established.

OBSERVED (2026-11-28): owner reports mod works, with reduced but remaining walking/running jitter against NPCs. cx.log identifies CX d9461489 and game 8193.37-17; identity was unverified at that earlier gameplay session. INSTALLED (2026-11-28): owner supplied read-only Windows command output; all six actual SHA-256 values match the expected executable allowlist and CI DLL manifest. Final marker INSTALLED_BUILD_VERIFIED. This establishes on-disk identity, not independent native ABI or gameplay acceptance. Installer output, personal backup identity and local ZIP rehash not supplied. This is a working gameplay candidate, not a globally accepted release. No other checklist result is inferred.

Historical packaged fallback:

[Designated Phase 13C.2 rollback release](https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-M11-6e9dafd9215c4a86b903ef8c1e54e39fd005fbdd) — distribution `6e9dafd9215c4a86b903ef8c1e54e39fd005fbdd`, CX `0ae674ac58cd0cf2579d8f99d832f52fa04968e7`, tree `17c95a8484b1825aa8bd8296ede84508f410581b`. NWN:EE 8193.37-17, nwmain.exe SHA-256 `3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a`; ZIP SHA-256 `73509022036694eff19fd97f9b0919daaf5417668cd100ce2683dd3ff9b2f421`; version.dll SHA-256 `24f9d257199b6673395c2f5c2b5a1e7653bee9fc42e70c071a31d1bfe73600b6`.

READ: [BUILD_PLAN.json](../src/first-person/BUILD_PLAN.json) selects the M11-CX0143 tree. The installed DLL set matched the expected hashes on 2026-11-28; see STATUS. See [STATUS.md](../STATUS.md) and [installer guide](INSTALLER.md). Phase 13C.4 is rejected; the same-tree rebuild is not the designated rollback.

## Historical build and installation records — 2026-11-26 (superseded)

READ: [BUILD_PLAN.json](../src/first-person/BUILD_PLAN.json) pins [CX M11](https://github.com/Hyperbog/cx/commit/b7895eda58cb1124e98a27109a1acc79e8544c6b) directly. M1–M5 and M11 are preserved as Git commits and annotated tags; M6–M10 are retired historical experiments. See [legacy recovery](history/LEGACY_RECONSTRUCTION.md). COMPILED: direct-source CI [45909430241](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/45909430241) passed; its preview has not been installed or gameplay-tested.

COMPILED: original M11 run [45849781085](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/45849781085); integrated main run [45895431828](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/45895431828) succeeded, including publication.

Historical INSTALLED evidence: the tested runtime was the original M11 release at source commit `7a26ce3a909f13f7c5dee2afbc022febc2616f4e`, with version.dll SHA-256 `fe81fb1b6cf5b58d920cb477000da8f4b0147cc062961af634c12be42a2cdcec`. This does not establish today's installed binary. Do not infer behavioral acceptance from compilation or publication. See [STATUS.md](../STATUS.md) for evidence and the [README](../README.md) for pinned installation/rollback.

Historical local stage commands are not current installation guidance. Preserve existing releases and source records; semantic version migration is later work.
