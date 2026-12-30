# Enhanced First Person (EFP) — Neverwinter Nights: Enhanced Edition

EFP adds an animated first-person camera, steering, strafing, jumping and wall handling to NWN:EE. The current target is Windows x64 single-player with Alloy.

Select Driving in NWN, then open **CX settings → Camera → Enhanced First Person**. Turn **Use Enhanced First Person** on to use the animated eye or off to return to the separate Driving profile. Chase and Top-down remain available. New profiles start with EFP off. Existing EFP profiles carry over their selection, horizontal field of view, entry pitch, Shift and jump settings.

The Enhanced First Person panel offers an outlined **Dot** by default, plus Cross, Ring, Corners and Cross and ring. Hold Alt to use the pointer during play. Check that dialogue and menus release it automatically during testing.

Open **Mod & Asset Manager → Mod Manager** and search for **EFP** under **All** in either Override or Dev. Double-click **Enhanced First Person** or drag it between Active and Inactive. Both views control the same built-in mod across profiles. Disabling the mod hides its settings and restores ordinary Driving. It has no asset load-order rank. The **Use Enhanced First Person** camera switch leaves the settings page available.

Under **Camera → Enhanced First Person**, the default is **Doors only** with a white **Outline, no fill**. The highlight preset replaces the older on/off setting. Choose **Custom** to filter categories independently, including local doors and area transition doors. Containers and other usable placeables share one filter. Change colors with the swatches. Enable fallback glow if a model cannot be outlined, or choose **Follow CX** to inherit the global style.

**Show labels for** defaults to **Off** to avoid duplicating existing nameplates. Turn it on for doors, selected categories or all interactables. Target name, action and background have separate switches. Aim at a usable object, left-click for its normal action or right-click for its context menu, even when labels and highlights are off. Hold Alt for free pointer use.

Develop EFP on **Hyperbog/NWN-EE-Mods main**. The [build plan](src/first-person/BUILD_PLAN.json) pins [official CX v0.19.1](https://github.com/nwncxee/cx/tree/efe18f7a5d2a11bf99b9db765f6d7d1ed532223f). The [EFP patch](src/first-person/efp.patch) carries the gameplay changes from `0f1053f8`. No other branch or fork is needed for a build.

**Windows x64 test candidate.** Gameplay acceptance is pending. Preserve the approved `5ce489f2` reference and the later `87f8f076` comparison build. Character-specific movement and embedded-host wall stops still need comparison. Public release remains on hold.

- [Status and checks](STATUS.md) · [Handoff and reference revisions](HANDOFF.md)
- [Build and package](docs/CLOUD_RELEASES.md) · [Update CX or EFP](docs/UPSTREAM_SYNC.md)
- [Installer and rollback for published releases](docs/INSTALLER.md) · [Release security](docs/RELEASE_SECURITY.md)
- [Gameplay checklist](docs/testing/CHECKLIST.md) · [Changelog](CHANGELOG.md) · [Project history](docs/history/README.md)

The [November overview](https://github.com/Hyperbog/NWN-EE-Mods/blob/0b3034d3ff83e65f382218994676b1d25a0ce54a/README.md) preserves the older Peninsula investigations and prior distribution instructions. See the [MIT license](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md).
