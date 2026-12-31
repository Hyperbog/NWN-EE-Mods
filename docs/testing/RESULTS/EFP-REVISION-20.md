# Revision 20 · Windows desktop verification

The desktop has the verified Revision 20 build. Player acceptance is pending. Revision 19 remains the stable reference.

## Identities

| Item | Verified value |
| --- | --- |
| Distribution main | 3131cd256caeb7cd52b840fc9be131f54ed3f2d7 |
| Official nwncxee/cx v0.19.1 | efe18f7a5d2a11bf99b9db765f6d7d1ed532223f |
| Applied tree | d3ba57727a1fb711178d4d18b73d45539008f9e3 |
| EFP patch SHA-256 | 446b0e7bcfec68c90951b2e176c92e9ce6efd975266402ca68d22236426c5b5f |
| Windows artifact SHA-256 | 25145abdcb6fed947b895e27c3df00c58967db0b8883c293603526a6f245e474 |
| Inner package SHA-256 | 98e5229225d2b6b830ce6521b5d3eab109dc3fe7943dfee303773b34a6522422 |
| Installed version.dll SHA-256 | 8c3e0fcbb8b7fb86993e886b01a02833c2cce9f116a41a019bce9a10cefe8e04 |
| Stable baseline | 12b3a8b6d25aef6dd7813acf20b34402d57fe73c |
| Revision 19 version.dll SHA-256 | 313881c81bc6a03b485ba634caeb75af409fa7b0bdda2073e48ddc2424eeff80 |

## Baseline evidence

The owner reported smooth play in Revision 19. The matching session recorded 42,600 camera samples with no fallback or reuse. The four reports with 817 near-vertical samples had no rejected corrections. The largest measured heading mismatch near vertical before correction was 3.60°. Entirely stationary reports recorded zero rejected turns across 5,400 samples, down from 19 in 4,500 on Revision 18. One unusually large right-hand step near combat remains unexplained. Watch for a visible snap on entering combat. Aggregates cannot establish visual smoothness on their own.

## Checks completed

- Reapplied the patch from the official base into an empty index. The resulting tree matched the plan. [Windows CI](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52963240876) independently reconstructed the build, ran 25 targeted Rust tests, ran the managed checks and built the native Windows x64 package.
- Local Release gameplay checks passed (202). The managed Windows compile check reported zero errors and 141 warnings, the same warning count as Revision 19. Local executable checks found zero mismatches across 506 exports, 308 addresses, 13 by-value return checks and 319 function return signatures.
- Simulations using stubbed dependencies passed 74 clearance and turn checks, 76 cursor and focus checks and 16 settings and picking checks. A copy of the desktop config retained all 83 keys. Quiet mode skipped pose and grip reports. The simulated grip filter remained active through logging changes. Hidden names and action-only labels skipped name lookup. Enabling names on an unchanged target resolved the name once.
- All 11 packaging tests passed in both normal and optimized Python. Disposable installer tests covered backup, hash and process guards and rollback.
- Verified artifact, archive inventory, pinned source, manifest, five x64 DLLs, packaged guide and attribution files. The upstream notices include NWNCX, OpenAL Soft, Steam Audio, shaderc and Vulkan Memory Allocator. Full redistribution review and release security clearance remain open.
- Before switching, verified the private 109-file Revision 19 backup, executable identity, installed hashes and closed game. Only version.dll changed. Reverified all five installed binaries and all 104 profile files, including 97 save files. Restore the verified Revision 19 runtime with the game closed if needed. Preserve current saves and settings.

## Next check

Run the [Revision 20 desktop checklist](../CHECKLIST.md) on the same save. Record normal play first and repeat with diagnostics enabled. No in-game performance improvement has been measured yet. Keep publication on hold pending gameplay results, security and licensing review, and owner approval.
