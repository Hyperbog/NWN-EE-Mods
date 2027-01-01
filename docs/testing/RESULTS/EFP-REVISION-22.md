# Revision 22 · Target Self

Revision 21 is the verified rollback. The previous playtest recorded 21 normal landings, one native floor handoff and one early slope stop. The first jump after load deserves a visual check. No late unverified floor stops recurred. The camera solver, world pick exclusions and landing code remain unchanged.

## Installed Windows x64 test candidate

| Item | Verified value |
| --- | --- |
| Distribution main | 242e9ed89e0299e9b6eb6899ff629d6e12484ee2 |
| Official nwncxee/cx v0.19.1 | efe18f7a5d2a11bf99b9db765f6d7d1ed532223f |
| Applied tree | 1f67fdede8901ecd5b3566979fdb2d3c40ca04be |
| EFP patch SHA-256 | 47e7e9e34e032f802bf5da98d18d00bc1dc6c3ff483626418e64f68da269b8b2 |
| Windows artifact SHA-256 | 12f4b9333236aa8c726c8da465b16f57d835e4ad0574d59e9e6aa763159d15d7 |
| Inner package SHA-256 | dcaf39b9dc6135b77c714f8d1f27db8ba7a08b9c3d7418f2b221ecd7b5efd5cf |
| Installed version.dll SHA-256 | a169365c89790fe4705d5fc9950b009a0439085aec1ae26d318b5f0ddbdde9dc |
| Revision 21 rollback | e3606393083f9914ea1af681dbf1cc8f5f24b9be |
| Revision 21 version.dll SHA-256 | e206c9ce5bbda689d4087bff0ae2342af6ecc72235534fa22b91953195c6d2c8 |

## Behavior to verify

Hold Mouse 4 during spell, item or feat activation, or tap it when the game is waiting for a target. Each explicit selection uses the native creature target path once. Known spell flags must allow self. NWN handles the final decision for creature-target actions. Ground-only and item-only cursors remain manual. Existing Tab preview release is cancelled for the explicit pick. The lock itself is preserved. Input expires on a changed owner, changed area, lost focus or closed gameplay gate. A tap is limited to the same cursor and 250 ms.

Use Camera → Enhanced First Person → Targeting to rebind or clear Target Self and hide its hint. The optional Self label denotes the requested target. With Detailed EFP logging on, [efp-self] reports an unavailable or ineligible pick, a cursor that stayed open, or a resolved cursor. Confirm effects and charges in game. The optional CX spellbook can dispatch directly without opening the native cursor and has its own Cast on Self option.

## Verification

- Clean patch reconstruction and [native Windows CI](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/53106902223) on official CX v0.19.1. Targeted Rust checks include explicit self permissions, ownership and cursor lifetime, and the native allowed-pair table.
- Windows managed compile had 141 warnings and zero errors. All 224 release gameplay checks passed. Local ABI checks found no mismatches across 506 exports, 308 addresses, 13 by-value returns and 319 function return types.
- 83 interaction checks passed with simulated engine interfaces, including thumb buttons, keyboard rebinding, clearing, feedback and preserved world focus. Isolated diagnostics produced all four cursor outcomes. Configuration and hit-test fixtures passed. The 11 packaging tests passed normally and under Python optimization. Disposable installer and rollback fixtures passed.
- The verified private rollback preserved all five DLLs and 104 profile files including 97 save files. Checked the executable and all backup hashes before the atomic version.dll replacement. Verified all five runtime files and unchanged profile hashes after installation.

**Next action** — Play the [Revision 22 checklist](../CHECKLIST.md) with the same character. Compare normal and explicit targeting with a nearby ally, manual targeting, a kit and an invalid target. Native gameplay acceptance is pending. Keep the CX v0.19.2 port separate and publication on hold.
