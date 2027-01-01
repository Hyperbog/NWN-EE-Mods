# Enhanced First Person (EFP) — Neverwinter Nights: Enhanced Edition

EFP adds an animated first-person camera, steering, strafing, jumping and wall handling to NWN:EE. The current target is Windows x64 single-player with Alloy.

Select Driving in NWN, then open **CX settings → Camera → Enhanced First Person**. Turn **Use Enhanced First Person** on to use the animated eye or off to return to the separate Driving profile. Chase and Top-down remain available. New profiles use EFP in Driving with a 93° horizontal view, 90° entry pitch, Shift to run, Space to jump and aim assist disabled. Explicit saved settings take precedence.

Under **First-person view**, **Synchronize turns** defaults on. It aligns the visible character and equipment with small camera turns when the model falls behind. Switch it off to compare the visual correction. Turning while looking straight down or up keeps the same horizontal controls with either setting.

Under **First-person view**, **Smooth held equipment** is on by default. It reduces small hand movements by shifting the visible body and gear together by up to 12 mm. It requires body clearance and a mapped hand. Turn it off to compare the original motion. Find Shift and Space under **Movement**.

The Enhanced First Person panel offers an outlined **Dot** by default, plus Cross, Ring, Corners and Cross and ring. Hold Alt to use the pointer during play. Check that dialogue and menus release it automatically during testing.

Open **Mod & Asset Manager → Mod Manager** and search for **EFP** under **All** in either Override or Dev. Double-click **Enhanced First Person** or drag it between Active and Inactive. Both views control the same built-in mod across profiles. Disabling the mod hides its settings and restores ordinary Driving. It has no asset load-order rank. The **Use Enhanced First Person** camera switch leaves the settings page available.

Use the centre dot to interact. Hold **Alt** to point at a different target with the mouse, left-click to interact or right-click for the native menu. Release Alt to resume aiming. Original overhead names and speech stay in place. The experimental top display has been removed.

The default **Custom** preset uses gray **Outline, no fill** for local and transition doors, containers and other usable placeables, ground items and loot. Living creatures remain unlit by EFP. **Doors only** remains available. Choose individual categories and colors, enable fallback glow or follow the global CX selection style. Additional reticle labels are off by default. Select a scope and enable name or prompt to bring them back. Left-click for the normal action, right-click for the context menu or hold Alt for pointer use, even with labels and highlights off.

For troubleshooting, show advanced settings on the EFP page and enable **Troubleshooting → Detailed EFP logging**. Start with a new session for a full set of samples. Reproduce the issue, exit the game and save a private copy of the profile’s logs/cx.log before restarting. Turn logging off after testing. This option defaults off. Normal CX messages and separate tracing controls still work. A short jump outcome remains available with detailed logging off. Enable it before takeoff for jump timing and detailed terrain evidence on selected failures.

Develop EFP on **Hyperbog/NWN-EE-Mods main**. The [build plan](src/first-person/BUILD_PLAN.json) pins [official CX v0.19.1](https://github.com/nwncxee/cx/tree/efe18f7a5d2a11bf99b9db765f6d7d1ed532223f). The [EFP patch](src/first-person/efp.patch) carries the gameplay changes from `0f1053f8`. No other branch or fork is needed for a build.

**Windows x64 test candidate.** Revision 22 (242e9ed8) is the desktop rollback. Revision 23 needs in-game verification. Hold Mouse 4 while using a spell, feat or item, or tap it at an open target cursor. Rebind **Target Self** or turn off **Show Self below reticle** in the EFP Targeting section. Hold the same control to preview self-use actions on the CX quickbar. **Self-use outlines** offers Off, Steady and Gentle pulse. Configure color and width separately. Depleted actions with a zero count can display a dim border. The game determines which actions accept self. Unknown powers may remain unmarked. The [CX v0.19.2 review](docs/testing/RESULTS/EFP-CX-0192.md) covers the outstanding port. Preserve the approved `5ce489f2` reference and the later `87f8f076` comparison build. Character-specific movement and embedded-host wall stops still need comparison. Public release remains on hold.

- [Status and checks](STATUS.md) · [Handoff and reference revisions](HANDOFF.md)
- [Build and package](docs/CLOUD_RELEASES.md) · [Update CX or EFP](docs/UPSTREAM_SYNC.md)
- [Installer and rollback for published releases](docs/INSTALLER.md) · [Release security](docs/RELEASE_SECURITY.md)
- [Gameplay checklist](docs/testing/CHECKLIST.md) · [Changelog](CHANGELOG.md) · [Project history](docs/history/README.md)

The [November overview](https://github.com/Hyperbog/NWN-EE-Mods/blob/0b3034d3ff83e65f382218994676b1d25a0ce54a/README.md) preserves the older Peninsula investigations and prior distribution instructions. See the [MIT license](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md).
