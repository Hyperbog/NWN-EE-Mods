# Enhanced First Person gameplay acceptance checklist

## Revision 23 · self-use quickbar outlines

- [ ] Use the CX quickbar. Hold the existing Target Self binding with Mage Armor, a heal, Fireball and Magic Missile visible. Expect borders only on the first two. Look at a locked ally and verify the chosen recipient with and without the modifier. Release and cancel to check cleanup.
- [ ] Check potion, healer's kit, scroll, wand, feat and spell-like ability slots. Try different powers of the same item. Check unassigned, disabled and empty slots. Watch for inappropriate outlines on custom powers.
- [ ] Try Off, Steady and Gentle pulse. Change color and width, hide the Self reticle hint, then enable depleted outlines. Check zero-count dimming, equipment borders, label visibility, loose rows, bar switching, drag and key assignment.
- [ ] Tap the binding on a live targeting cursor. Confirm one use and no lingering outline. Compare [efp-self] source=hold and source=tap lines in normal logging. Check Tab lock, area targeting, Alt, dialogue, pause, focus loss, area changes and ordinary Driving with EFP off.
- [ ] Recheck jumps immediately after load, on flat ground and on stairs. Check downward turns and held gear. Preserve cx.log after exit.

## Revision 22 · Target Self

- [ ] With an ally under the dot and then locked, hold Mouse 4 and activate Mage Armor from the quickbar. Check one use and your own effects. Repeat without the button to check normal ally selection.
- [ ] With Cast at crosshair off and manual targeting, start a heal and tap Mouse 4 at the open cursor. Check the recipient, cost and next normal cast. Also test a deferred Tab preview and release.
- [ ] Repeat from inventory and radial menus with a healer's kit, scroll, wand and eligible feat. Verify actions that already target self still execute only once. Record which paths actually open the game's target cursor.
- [ ] Check enemy-only, inventory-only and ground-only actions near an ally. Expect no automatic pick. Cancel with Escape. Check Alt, chat, settings, pause, dialogue, area change, lost focus and switching back to native Driving.
- [ ] Rebind to a free keyboard key, hide the Self hint and clear the binding. With detailed logging on, compare [efp-self] results against actual effects. Restore preferences afterward.
- [ ] Recheck straight-down turns and gear, door transitions, wall contact and the first jump after loading. Capture the log before another session.

## Revision 21 · moving jumps and logging

- [ ] Keep the same save, equipment and movement settings. Start with detailed logging off. Alternate several standing, walking and running jumps on level ground. Jump again just after landing. Watch for a height snap, movement interruption or missed press.
- [ ] Repeat across the previous flat route and upstairs and downstairs, including near walls. Check combat, area changes, turning straight down and Alt interactions against Revision 20.
- [ ] Expect short [efp-jump] outcomes in normal mode. Turn Detailed EFP logging on before the next jump and repeat. Compare launch, landing and native_floor_handoff times. Investigate any unverified_ground_contact_abort with its validation reason. Detailed terrain dumps are bounded and only occur for selected failures.
- [ ] After testing restore the logging preference and preserve the log before restarting.

## Revision 20 · release preparation

- [ ] Use the Revision 19 character, equipment and route. Start with detailed EFP logging off. Compare stationary turns at full downward pitch, slow reversals, indoor running, wall contact, combat, jumps and transitions.
- [ ] Switch the reticle off and on. Check that the shape control and the saved Dot choice return. Compare Off, Doors only, Custom, Follow CX and both outlines. Check that fallback glow only appears for outlines.
- [ ] Aim at a locked chest with labels off. Enable action alone, name alone, then both. Try a door and an NPC. Check the optional background and Match highlights. Verify Alt, right-click, dialogue and menus. Restore saved preferences.
- [ ] Return to Driving and switch back. Disable and reactivate EFP in Mod Manager. Check visibility and persistence after restart.
- [ ] In a second session turn on Detailed EFP logging in advanced settings. Repeat turns and jumps. Check motion, turn, grip, pose, interaction and jump summaries when eligible. Turn it off and verify new detailed reports stop after any pending jump. Preserve both logs privately.

## Revision 19 · desktop acceptance

- [ ] On the same save with the same equipment and settings, stand on the patterned floor and look all the way down. Turn 180°, hold, then raise the view slowly. Repeat in reverse, spin twice and cross the old cutoff repeatedly. Watch for orbiting, delayed body rotation, helmet intrusion or snapping.
- [ ] Compare slow sweeps, fast reversals and stops at ordinary pitch and looking up. Watch both weapons, chest, boots and background. Repeat indoors and outside, standing and running.
- [ ] Check attacks, walls, jumps, dialogue, Alt interactions, doors, menus and regular Driving. Keep Synchronize turns and Smooth held equipment unchanged for the initial comparison.
- [ ] Preserve matching log and settings. Compare [efp-turn] vertical (eligible samples within 1.812° of vertical), vertical_deg (peak absolute rendered heading difference before correction for those samples), adjusted and rejected against [efp-motion], [efp-pose] and [efp-grip]. Timings are aggregate windows.

## Revision 18 · desktop acceptance

- [ ] Use the same room, character and two weapons from the Revision 17 video. Keep Smooth held equipment unchanged. Look down far enough to see the chest detail, blades and boots against the floor tiles.
- [ ] Turn slowly and rapidly in both directions, reverse and stop. Compare Synchronize turns on, off and on for at least ten seconds each. Record any twitch, sliding foot, delayed stop or change to the background. Repeat at normal pitch and while running.
- [ ] Check attacks, jumps, stairs, wall contact, clipping, area changes, Alt interactions, dialogue, ordinary Driving and disabling the mod. Compare full and empty hands.
- [ ] Retain matching log and settings privately. Check [efp-turn] for peak absolute camera differences at actor, solve and render time and actual correction. Compare [efp-pose] peak local torso and hand steps, [efp-grip] and [efp-motion]. Windows are aggregated independently. Do not infer frame correspondence or visual acceptance from counts.

## Revision 17 · desktop acceptance

- [ ] Load the Revision 16 save with the same sword. In Camera → Enhanced First Person → First-person view, compare Smooth held equipment on, off and on again. Keep field of view and sensitivity fixed. Record frame rate and approximate times.
- [ ] Face a fixed edge indoors and outdoors. Turn slowly and quickly in both directions, then tilt up and down. Repeat while running. Compare grip, blade tip and background separately. Check stops for drift or overshoot.
- [ ] Swap to empty hands and a shield or second weapon. Check attack swings, spell use, standing and running jumps, wall approaches, doors and area changes. Check Alt interactions, menus, reticle and ordinary Driving.
- [ ] Save the matching log and settings privately. Compare [efp-grip] missing, adjusted and peak_mm with [efp-motion]. A window counts 600 eligible samples with smoothing enabled. These counters cannot prove perceived smoothness.

## Revision 16 · desktop acceptance

- [ ] Verify normal nameplates and speech, custom gray outlines, FOV and movement defaults. No world style menu or top display.
- [ ] Aim at one object and hold Alt. Hover another door, item, chest or character off centre. Check left-click and right-click actions, inventory, quickbar, dialogue and spells. Release Alt and verify that the dot and centre clicks return. Repeat in ordinary Driving.
- [ ] Compare camera movement on the same save outdoors and inside the same building. Turn in place, walk straight and strafe alongside a wall. Test combat, standing and running jumps, stairs, doors, menus and clipping. Record approximate times for any jitter.
- [ ] Retain the matching log and settings. Check [efp-pointer] button and hit records plus [efp-motion] damped, max_filter_mm, zero_dt, gap17 and max_wall_cm per area.

## Revision 15 · desktop acceptance

- [ ] Verify Classic on launch. Compare the dot, gray outlines and existing CX nameplates with 545f84bf. Check mod activation and ordinary Driving.
- [ ] Switch to Enhanced, then Compact. Aim at a party member, enemy, NPC, door, locked chest, ground item, remains and empty ground. Check HP or condition, color, action and single focused label. Try size, top distance and opacity.
- [ ] Check speech, Alt, Tab, spells, right-click actions, dialogue, menus, death, native nameplates with CX plates disabled, area changes and relaunch persistence.
- [ ] Use the same save and route outdoors and in two interiors. Spend 15 seconds turning in place and 15 walking along a wall in each. Record locations and approximate times. Compare [efp-motion] peak_ms, gap17, reuse, fallback, max_wall_cm and max_relative_cm with [frame]. Preserve the log before another launch.

## Revision 14 · desktop acceptance

- [ ] Open Mod Manager. Search for EFP in All on both tiers. Inspect the row and try double-click, drag and Space. Confirm activation state, normal package order and EFP settings visibility. Re-enable EFP for gameplay.
- [ ] With default settings compare a local door, a transition door, a chest, a corpse, a hostile and a friendly NPC. Expect only white door outlines, a dot and no extra EFP labels. Confirm native plates remain.
- [ ] Change the preset, style, category swatches, fallback glow and label scope. Try a locked chest with visuals off. Compare the native radial menu, Alt, Tab, spells and ordinary Driving.
- [ ] Repeat the two-way arrival test, dialogue, combat, wall sliding and standing jumps. Check persistence after relaunch and preserve each log.

## Revision 13 · desktop acceptance

- [ ] Enter and leave the same building without touching the mouse. Repeat at an angled door and an outdoor boundary. Hold forward on one pass. Verify facing, no immediate return, stable FOV, and free mouse control. Save and reload with an intentional heading. Compare [efp-arrival] with actual direction.
- [ ] Test one hostile, a conversation NPC, a corpse, a locked chest and a door. Expect red, cyan and white as appropriate. Compare CX Glow and Outline on the same object, then disable focused highlights. Check prompts, Unlock, Bash, Alt, Tab and spell selection.
- [ ] Turn off EFP in Mod & Asset Manager. Verify normal Driving, pointer, keyboard, settings search and a hidden EFP panel. Restart disabled, restore from the same row and verify preferences. The Camera switch alone should leave the panel visible.
- [ ] Check Options, CX gear, dialogue, death, walking, combat near walls and stationary and moving jumps. Close and save the logs before relaunching.

## Revision 12 · reticle targeting and camera transitions

- [ ] Aim at a known locked chest. Confirm name, highlight and locked status. Right-click without Alt and compare available object actions with free cursor selection. Repeat with an unlocked container, door, NPC, hostile and ground item.
- [ ] Move the dot between adjacent objects and off onto empty ground. Test an intervening wall, a doorway and a weapon near the eye. Verify prompts clear and no through-wall actions occur.
- [ ] Compare primary actions, spell targeting and the right-click menu with the visible target. Verify normal UI control during Alt, dialogue, inventory and menus.
- [ ] Enter a new area without touching the mouse. Open Options and CX settings several times. Check camera continuity, cursor use, walking, combat, clipping and ordinary Driving.
- [ ] Jump three times from rest, then while moving. Compare [efp-jtime] pose minima with visible movement. Close the game and preserve cx.log before relaunching.

## Menu, cursor and standing jumps · revision 11

- [ ] Repeat the e8f640ae route with the same character. Check open walking, walls, doors and combat for pulse and clipping.
- [ ] Open and close Options several times, including against a wall. Check lens, eye height, cursor and return to steering.
- [ ] Confirm the outlined dot. Sweep down across the quickbar while aiming. Check for highlights, tips or drags. Hold Alt and verify deliberate hover works.
- [ ] Select dialogue replies without Alt and verify normal capture afterward. Check death choices on a disposable save if available.
- [ ] On flat ground make three separated jumps from rest and three in motion. Compare the matching [efp-jtime] summaries. Record the first visible hesitation and preserve the log before restarting.

## CX v0.19.1 camera test · e8f640ae

Use the same save, equipment and route as the previous desktop test. Record any visible pulse or clipping, the action that triggered it and the approximate time.

- [ ] Select Driving in NWN. Open CX settings → Camera → Enhanced First Person. Confirm the migrated selection and field of view. Switch off and check ordinary Driving zoom, then switch back on. Check Chase and Top-down independently.
- [ ] Stand still, look around, then walk and run straight in open space. Compare with the smoothness of 5ce489f2.
- [ ] Approach a wall, slide diagonally in both directions, back away, turn a corner and pass a door frame. Verify the camera stays clear of geometry and recovers smoothly.
- [ ] Pass a creature and a solid placeable, then attack while wearing the same gear. Check the view for body, helmet and wall intrusion.
- [ ] Restart with EFP off and confirm Driving stays selected. Re-enable EFP, close the game and compare the matching log with 5219e1e3 and 5ce489f2. Preserve the first log before further launches.

## Historical acceptance records

Earlier M11-CX0143 candidate: source d9461489, exact [release](https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-M11-CX0143-a557fac341227509c4306b27a000b65f15fcf715). OBSERVED (2026-11-28): owner reports mod works, with reduced but remaining walking/running jitter against NPCs. cx.log identifies CX d9461489 and game 8193.37-17; identity was unverified at that earlier gameplay session. INSTALLED (2026-11-28): owner supplied read-only Windows command output; all six actual SHA-256 values match the expected executable allowlist and CI DLL manifest. Final marker INSTALLED_BUILD_VERIFIED. This establishes on-disk identity, not independent native ABI or gameplay acceptance. Installer output, personal backup identity and local ZIP rehash not supplied. This is a working gameplay candidate, not a globally accepted release. No other checklist result is inferred. Do not reinstall automatically; verify the installed identity using [STATUS.md](../../STATUS.md) and record results against this checklist.

Revision 3 — Phase 4.1E (READ); owner clarification 2026-11-28 tightens solid-surface clipping acceptance without changing scenario IDs. Historical results retain their original criteria; [revision 2](https://github.com/Hyperbog/NWN-EE-Mods/blob/335be4376fd8cc15774c0a9e0f3a29a23da02294/docs/testing/CHECKLIST.md) remains the historical test contract. IDs 01–16 retain their original scope; 17–18 isolate previously reported defects. [Original checklist](https://github.com/Hyperbog/NWN-EE-Mods/blob/6d297703d1b69beb0c78371cb8b1cd04f0e6e214/docs/testing/CHECKLIST.md) and [M11 results](RESULTS/2026-11-26-M11.md) remain historical evidence, not results under this revision.

## Before testing

M11-CX0143 identity gate PASS on 2026-11-28; see [actual hashes](RESULTS/2026-11-28-M11-CX0143-installed.md). Repeat [installed identity verification](INSTALLED_VERIFICATION.md) if runtime changes or identity is uncertain. Current test group A: 03–09.

- Use the explicitly selected exact-commit release only. Record date/time zone, release tag, distribution commit, CX commit/tree if available, game build, executable and all five installed DLL SHA-256 hashes against the release manifest. See [status](../../STATUS.md) and [installer](../INSTALLER.md).
- Preserve cx.cfg, saves and rollback backup. Close NWN before installation or restore. Use a disposable save in a repeatable location. Record module/area, race/model, equipment, controls and relevant settings.
- Historical packaged rollback: [Designated Phase 13C.2 rollback release](https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-M11-6e9dafd9215c4a86b903ef8c1e54e39fd005fbdd) — distribution `6e9dafd9215c4a86b903ef8c1e54e39fd005fbdd`, CX `0ae674ac58cd0cf2579d8f99d832f52fa04968e7`, tree `17c95a8484b1825aa8bd8296ede84508f410581b`. NWN:EE 8193.37-17, nwmain.exe SHA-256 `3b7cb1252e0edb2ce22d7971f333aade027039ae30a45b4bc64732c3e6bec73a`; ZIP SHA-256 `73509022036694eff19fd97f9b0919daaf5417668cd100ce2683dd3ff9b2f421`; version.dll SHA-256 `24f9d257199b6673395c2f5c2b5a1e7653bee9fc42e70c071a31d1bfe73600b6`. Current candidate identity is recorded separately above. Record actual installed hashes, ZIP hash and manifest comparison for every run; a historical installed result is not evidence of the current DLL set.
- Install only after the selected candidate is PACKAGED and explicitly authorized. [ADR-002](../decisions/ADR-002-animation-aware-eye.md) governs the new combat candidate; original M11 results retain revision 2 criteria.

## Numbered scenarios

| ID | Procedure | Observable PASS criterion |
| --- | --- | --- |
| 01 | Open settings; change one noncritical setting, restart, verify and restore. | Menu accessible; chosen value persists; mandatory Action Camera preserved. |
| 02 | Idle; rotate mouse horizontally and vertically. | Believable animated eye alignment; responsive mouse orientation; no unwanted jitter or drift. |
| 03 | Clear space: walk/run, strafe left/right, reverse, all available diagonals. | Correct camera-relative travel and locomotion animation; no unexpected turn. |
| 04 | Release each movement input alone and in combinations. | Travel and walk/run animation stop normally; no sustained gait or displacement. |
| 05 | Straight wall: hold forward 10 s, release, observe 5 s; turn away and move. | Inward motion stops; gait stops after release; clear escape works; no unintended see-through or penetration (including while stationary and looking around), camera pushback or sustained jitter. |
| 06 | Oblique wall: approach from both sides where possible; hold briefly, rotate while blocked; release, turn completely away, press forward. | Stable eye and prompt escape without unintended see-through, penetration, teleport or stuck gait. |
| 07 | Inside corner: contact, release all keys, turn fully away, press forward into clear space. | Prompt escape without camera pushback, teleport, penetration or persistent gait. |
| 08 | Diagonal into wall; release blocked axis, keep/request clear axis; release all; escape. | Explicit clear direction works; stable eye; no trapping/penetration. Automatic continuous wall sliding not required. |
| 09 | Living stationary NPC: approach, hold 10 s, release, turn away and move. | Intended collision prevents penetration; stable eye; stopping and escape work. |
| 10 | Open/close NPC dialogue twice; select reply and resume aiming. | First-person orientation held, cursor usable, normal aiming restored. |
| 11 | Matched melee attacks in first/third person, three cycles each where safe; open space first, near obstacle after acceptable open-space result; second rig/equipment and ranged if available. Record actual action, visible hand/weapon, eye/aim/recovery and reticle separately. | Executed attacks show synchronized body/weapon motion, believable animation-aware eye and readable target, mouse aim retained, no severe self-obstruction or excessive drift; feedback evaluated separately. A native miss is not animation failure. |
| 12 | Equip/unequip helmet idle and following wall contact. | No unexpected gait, displacement or trapping; acceptable body/head visibility. |
| 13 | Jump flat, uphill and downhill; three attempts each. | Intended jump, coherent trajectory and landing; regain control without trapping, double elevation or abrupt eye handoff. |
| 14 | Z cursor release/recapture; settings and chat entry. | Cursor works; mandatory Action Camera resumes; text entry does not drive movement. |
| 15 | Save to disposable slot and load it. | No crash; camera/controls resume; original saves unaffected. |
| 16 | Area transition and resume movement. | Camera follows new actor location; no lingering offset, drive or loss of controls. |
| 17 | Identify dead NPC versus remains and intended collision behavior; walk/run across intended nonblocking entity; attempt escape after contact. | Confirmed nonblocking entity permits traversal; no trapping; preserve living NPC/solid-object collision. Unknown entity class or intended solidity is NOT TESTED, with symptom recorded. |
| 18 | In safe disposable area, attempt jump onto stationary NPC; observe descent, landing, actor/eye height and escape. | Coherent eye/actor motion, no severe vertical clipping, unintended eye handoff or trapping; clear ground movement resumes. Standing on NPC is not required. |

## Execution and evidence

For scenario 11 record resolution, FOV, sensitivity, DPI, motion/clearance settings, equipment and renderer. Keep mouse still during a matched stationary swing; compare first attack after load vs after idle. Check forward travel while attacking at level and downward pitch, and first frame on landing/dialogue transitions. See [review disposition](ENGINEERING_REVIEW.md).

For 04–09 and 17–18 use three attempts per relevant variant where safe; for 13 use three per surface. Record successful/attempted counts per variant. Stop an unsafe or blocking reproduction; do not force further attempts. Record unattempted variants separately. For other scenarios record tested actions and any unavailable variant (e.g. ranged weapon).

Use PASS (all required applicable variants observed and met), FAIL (any observed criterion violated), or NOT TESTED (insufficient evidence/blocked/unavailable). A failed variant remains FAIL even if later attempts succeed. Record subresults for partial coverage; never silently count untested variants as passing. Explain nonapplicability; release approval requires explicit review of omissions.

For each failure record ID, time/time zone, input order, location/geometry or entity identity, expected/actual behavior, counts and whether recovery worked. Preserve relevant sanitized cx.log excerpts and screenshots when available. Do not infer collision shape, native actor position or root cause from camera motion alone. Owner direction (2026-11-28) supersedes the minor visual wall-edge clipping allowance in [ADR-001](../decisions/ADR-001-fixed-actor-root-eye.md): unintended see-through/penetration of solid geometry, including persistent stationary clipping, is a failure; trapping and independent eye retreat remain failures. Record geometry class and observed actor/camera behavior separately. See [collision scope](../WORLD_COLLISION_SCOPE.md).

Stop for crashes, unusable controls or unsafe save behavior. Preserve evidence, exit NWN, and restore only if needed via the reviewed installer and exact recorded previous-runtime backup (including original WorkDir if customized). Do not bypass refusal checks. See [installer guide](../INSTALLER.md).

Link failures to issues: 05–07 [#2](https://github.com/Hyperbog/NWN-EE-Mods/issues/2), 08 [#3](https://github.com/Hyperbog/NWN-EE-Mods/issues/3), 17 [#4](https://github.com/Hyperbog/NWN-EE-Mods/issues/4), 11 [#5](https://github.com/Hyperbog/NWN-EE-Mods/issues/5), 18 [#6](https://github.com/Hyperbog/NWN-EE-Mods/issues/6). Preserve original observations; triage new failures without assuming regression or cause. Report results using the [standardized results template](RESULTS/TEMPLATE.md) and [subsystem log map](LOG_MAP.md). Compilation does not establish gameplay acceptance.

## Issue tracker consolidation

Administrative issue closure does not change scenario criteria or existing PASS/FAIL/NOT TESTED results. See [development backlog](../DEVELOPMENT_BACKLOG.md).
