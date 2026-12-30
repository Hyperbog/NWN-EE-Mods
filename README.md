# Enhanced First Person (EFP) — Neverwinter Nights: Enhanced Edition

EFP adds an animated first-person camera, steering, strafing, jumping and wall handling to NWN:EE. The current target is Windows x64 single-player with Alloy.

Select Driving in NWN, then open **CX settings → Camera → Enhanced First Person**. Turn **Use Enhanced First Person** on to use the animated eye or off to return to the separate Driving profile. Chase and Top-down remain available. New profiles start with EFP off. Existing EFP profiles carry over their selection, horizontal field of view, entry pitch, Shift and jump settings.

The Enhanced First Person panel offers an outlined **Dot** by default, plus Cross, Ring, Corners and Cross and ring. Hold Alt to use the pointer during play. Check that dialogue and menus release it automatically during testing.

In **Mod & Asset Manager → Mod Manager**, use the **Enhanced First Person** built-in row to enable or disable the mod across profiles. Disabled hides its settings and returns control to ordinary Driving. Re-enable it to recover your settings. The separate **Use Enhanced First Person** camera switch leaves the page available.

Under **Camera → Enhanced First Person**, toggle target names, prompts, highlighting and contextual colors separately. Living hostiles use red, conversation targets cyan, and objects and loot white. Turn off contextual colors for gold. The style follows CX **Graphics → Effects & Visuals → Selection highlight**.

While aiming, place the reticle on an NPC, door, usable object or item to see its name and interaction prompt. Left-click for the normal action or right-click for NWN's context menu. The game decides which actions are available. EFP uses precise center aiming while captured. Hold Alt for free pointer use.

Develop EFP on **Hyperbog/NWN-EE-Mods main**. The [build plan](src/first-person/BUILD_PLAN.json) pins [official CX v0.19.1](https://github.com/nwncxee/cx/tree/efe18f7a5d2a11bf99b9db765f6d7d1ed532223f). The [EFP patch](src/first-person/efp.patch) carries the gameplay changes from `0f1053f8`. No other branch or fork is needed for a build.

**Windows x64 test candidate.** Gameplay acceptance is pending. Preserve the approved `5ce489f2` reference and the later `87f8f076` comparison build. Character-specific movement and embedded-host wall stops still need comparison. Public release remains on hold.

- [Status and checks](STATUS.md) · [Handoff and reference revisions](HANDOFF.md)
- [Build and package](docs/CLOUD_RELEASES.md) · [Update CX or EFP](docs/UPSTREAM_SYNC.md)
- [Installer and rollback for published releases](docs/INSTALLER.md) · [Release security](docs/RELEASE_SECURITY.md)
- [Gameplay checklist](docs/testing/CHECKLIST.md) · [Changelog](CHANGELOG.md) · [Project history](docs/history/README.md)

The [November overview](https://github.com/Hyperbog/NWN-EE-Mods/blob/0b3034d3ff83e65f382218994676b1d25a0ce54a/README.md) preserves the older Peninsula investigations and prior distribution instructions. See the [MIT license](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md).
