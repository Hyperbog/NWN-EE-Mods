# Revision 21 · Windows desktop verification

Revision 20 is the tested rollback. The player reported no visible issue across the two sessions. Of 39 jumps, 36 recorded normal landings and three stopped local position updates at the native floor. Each of the three was a moving jump on a flat surface. The earlier logs did not distinguish the reason for unavailable local authority.

## Identities

| Item | Verified value |
| --- | --- |
| Distribution main | e3606393083f9914ea1af681dbf1cc8f5f24b9be |
| Official nwncxee/cx v0.19.1 | efe18f7a5d2a11bf99b9db765f6d7d1ed532223f |
| Applied tree | 4cb028084b28958c529f21b99a78563705438bb5 |
| EFP patch SHA-256 | c008619f374af7fbd68f8df15b11263a6aeed6dd307998deaa019d59bb815831 |
| Windows artifact SHA-256 | f512d8b32a98e1356914f30b1fd097febaf663a449957b20ea8772199cc873b4 |
| Inner package SHA-256 | 7a8fcdc0dd51076e1923a9cc229aa1411a597383a0d3f0cae66fbb8640c606b8 |
| Installed version.dll SHA-256 | e206c9ce5bbda689d4087bff0ae2342af6ecc72235534fa22b91953195c6d2c8 |
| Revision 20 rollback | 3131cd256caeb7cd52b840fc9be131f54ed3f2d7 |
| Revision 20 version.dll SHA-256 | 8c3e0fcbb8b7fb86993e886b01a02833c2cce9f116a41a019bce9a10cefe8e04 |

## Landing behavior

On a missing projection with movement beyond the existing one-centimetre support reuse limit, EFP still stops local edits. A descending return within one millimetre of the prior floor can be recorded separately when movement stays within five centimetres and the same position is corroborated by a flat, walkable face in the original scene. This check never grants authority, adopts a new floor or writes a position. Uncertain returns keep the existing rejection. Ordinary local landings, slopes, collision and launch physics are unchanged.

Normal logging skips the audit-only raycasts and sample history. Look for short [efp-jump] outcomes. For detailed timing enable Detailed EFP logging before takeoff. A confirmed native_floor_handoff is a separate outcome from land_on_ground. Check validation on unresolved cases. Scope, correction and native path conditions are distinguished when available. No speedup is claimed.

## Verification

- Clean patch reconstruction and [Windows CI](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/53010073985) on the pinned v0.19.1 source. The workflow ran 25 targeted Rust tests and built the native Windows x64 distribution.
- 224 managed gameplay checks passed. Windows managed compile had 141 warnings and zero errors. Executable checks found zero mismatches among 506 exports, 308 addresses, 13 by-value return checks and 319 function return signatures.
- A private replay of 379 logged ground samples identified the three final samples under the assumptions of a walkable material and unchanged player position and scene. The other 376 samples did not qualify. In 48 simulations with stubbed engine interfaces, the actual walk callback and extracted contact branch preserved native position across handoffs and rejections. Regular confirmed local landings retained their existing write. Live camera and terrain behavior still need a playtest.
- Simulations passed 74 clearance and turn, 76 interaction and cursor and 16 settings and picking checks. A configuration copy retained all 84 keys. All 11 packaging tests passed with and without Python optimization. Disposable installer and rollback fixtures passed.
- Verified artifact, inner package, manifest, inventory, five x64 DLLs and attribution. Checked the game was closed and verified the existing 109-file rollback before replacing version.dll. All five installed DLLs matched afterward. All 104 backed-up profile files, including 97 save files, were unchanged.
- [CX v0.19.2 assessment](EFP-CX-0192.md) found a separate port is needed. Public distribution remains on hold.

## Next action

Run the [Revision 21 desktop checklist](../CHECKLIST.md) and compare moving jumps on level ground and stairs against Revision 20. Preserve the log before restarting. If a rollback is needed, close NWN and use the verified private Revision 20 runtime while keeping current saves and settings.
