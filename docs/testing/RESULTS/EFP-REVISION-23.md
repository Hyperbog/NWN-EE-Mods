# Revision 23 · CX quickbar self-use outlines

Revision 22 is the verified rollback. The player confirmed self-targeting with a remapped control. One jump landed normally at 755 ms. Its 21 active Driving reports contained no engine pull-ins or sudden yaw changes. That session had no explicit cursor dispatch traces.

## Installed Windows x64 test candidate

| Item | Verified value |
| --- | --- |
| Distribution main | f2ff6225390a6427c8e25ade9f094fd0a879efff |
| Official nwncxee/cx v0.19.1 | efe18f7a5d2a11bf99b9db765f6d7d1ed532223f |
| Applied tree | 0f71b189058dd92106dba87eddb2e4d5dfc201ed |
| EFP patch SHA-256 | 217fe88120b2f76ce100543bc3c0dfc841387343cbb7430eaec48c51d42f70bc |
| Windows artifact SHA-256 | 810102f87cabf78999782da7101dcebb4471b8076c584ec714da46e13e06b2a1 |
| Inner package SHA-256 | 639218bac29cd44897ee3173a7a893899c62c914335cb9f3b5ef0c36d0f609c7 |
| Installed version.dll SHA-256 | b4b8de6524603e24309320c93f9f0de8d7da49dcdefdf0b380fa34ba1e4efea9 |
| Revision 22 rollback | 242e9ed89e0299e9b6eb6899ff629d6e12484ee2 |
| Revision 22 version.dll SHA-256 | a169365c89790fe4705d5fc9950b009a0439085aec1ae26d318b5f0ddbdde9dc |

## What to test

Hold the existing Target Self key in EFP. Confirm that Mage Armor and a ready heal light up while Fireball and Magic Missile stay unmarked. Check an ally under the dot and a Tab lock. Check a potion, kit, scroll, wand and feat, including a specific sub-power when possible. Compare charges and recipients before and after a single use. Try the [desktop checklist](../CHECKLIST.md) and preserve cx.log before the next session.

Camera → Enhanced First Person → Targeting offers **Self-use outlines** with Off, Steady and Gentle pulse. Default is a steady two-pixel ice-blue border. Choose a color and width of one to three pixels. **Include depleted actions** optionally dims slots reporting zero uses. Hiding **Show Self below reticle** leaves the quickbar preview active.

The preview uses the CX-rendered bar and existing slot data. It does not alter the stock bar, assign bindings, select actions or override native validation. Unidentified items, ambiguous powers and unsupported actions may remain unmarked. A border indicates target compatibility where known. The game still checks whether use is legal. Normal logging records at most 64 explicit [efp-self] pick outcomes per session, including source=hold or source=tap. Confirm actual effects in game.

## Verification

- Clean reconstruction from the pinned official release and [native Windows CI](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/53140411539). Targeted Rust tests cover eligibility flags, item precedence, self targeting, camera, wall handling and rendering.
- Managed Windows compile had 141 warnings and zero errors. 232 managed gameplay and presentation checks passed in Release. Local ABI checks reported no mismatches across 506 exports, 308 addresses, 13 by-value returns and 319 function return types.
- 86 simulated interaction checks and 16 configuration and picking checks passed. A private test copy retained all 94 saved values. Another 24 isolated checks exercised the slot and outline code with simulated game data and a stand-in Rust bridge. These include wand choices, scrolls, feat variants, invalid items, disabled and depleted slots, and outline width.
- All 11 packaging tests passed normally and with Python optimization. Disposable installer and rollback fixtures passed. The desktop archive, package, notices, build identifiers and all five x64 DLLs were verified.
- The private rollback contains five runtime files and 104 profile files including 97 save files. Checked the executable and backup contents with the game closed, then replaced version.dll. All five DLLs matched and all backed-up profile files were unchanged after installation.

**Next action** — Playtest the installed build. Check the preview with actual items and the remapped key. The official CX v0.19.2 port remains a separate task. Publication remains on hold.
