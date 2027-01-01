# EFP — live development handoff

Use [AGENTS.md](AGENTS.md) for the main-only workflow. Start with the latest desktop checkpoint below. The earlier 35d48a2c package remains available for isolating regressions.

Develop EFP on **Hyperbog/NWN-EE-Mods main**. The [build plan](src/first-person/BUILD_PLAN.json) pins [official CX v0.19.1](https://github.com/nwncxee/cx/tree/efe18f7a5d2a11bf99b9db765f6d7d1ed532223f). The [EFP patch](src/first-person/efp.patch) carries the gameplay changes from `0f1053f8`. No other branch or fork is needed for a build.

**Windows x64 test candidate.** Revision 23 (`f2ff6225`) is installed. Use Revision 22 (`242e9ed8`) for immediate rollback. Preserve Revision 19 (`12b3a8b6`) as the stable camera baseline. Character-specific movement and embedded-host wall stops remain open. Publication remains on hold.

### Revision 23 · self-use quickbar outlines

[Windows CI](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/53140411539) passed for f2ff6225390a6427c8e25ade9f094fd0a879efff. Installed version.dll SHA-256 b4b8de6524603e24309320c93f9f0de8d7da49dcdefdf0b380fa34ba1e4efea9. See the [verification record](docs/testing/RESULTS/EFP-REVISION-23.md) for the package, checks and rollback. All five runtime hashes matched and the profile was unchanged. Official CX stays at v0.19.1.

Hold the existing Target Self key to preview compatible actions on the CX quickbar. Adjust style, color, width and depleted slots in Camera → Enhanced First Person → Targeting. Normal [efp-self] records distinguish hold and tap. Verify recipients and costs in game.

**Next action** — Run the [Revision 23 desktop checklist](docs/testing/CHECKLIST.md) with spells and item powers, then preserve the log. Gameplay acceptance is pending.

### Revision 22 · explicit self-targeting

[Windows CI](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/53106902223) passed for 242e9ed89e0299e9b6eb6899ff629d6e12484ee2. Installed version.dll SHA-256 a169365c89790fe4705d5fc9950b009a0439085aec1ae26d318b5f0ddbdde9dc. See the [verification record](docs/testing/RESULTS/EFP-REVISION-22.md) for the package, checks and rollback. All five DLLs matched and all backed-up profile files remained unchanged. Official CX stays at v0.19.1.

Hold Mouse 4 during activation or tap it with the native target cursor open. Rebind under Camera → Enhanced First Person → Targeting. Detailed EFP logging tracks [efp-self] cursor results. Verify actual effects and item charges in game. UI paths with direct dispatch may bypass this cursor.

**Desktop result** — The player confirmed self-use with a remapped control. No individual dispatch lines with detailed logging off. One jump landed normally at 755 ms. None of the 21 active Driving camera reports showed a pull-in or sudden yaw change. Retain this build as rollback.

### Revision 21 · native jump handoff and terrain diagnostics

[Windows CI](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/53010073985) passed for e3606393083f9914ea1af681dbf1cc8f5f24b9be. Installed version.dll SHA-256 e206c9ce5bbda689d4087bff0ae2342af6ecc72235534fa22b91953195c6d2c8. See the [verification record](docs/testing/RESULTS/EFP-REVISION-21.md) for the pinned package, landing replay and backup evidence. All five runtime files matched and the profile remained unchanged.

Compare [efp-jump] outcomes in normal mode. A flat native_floor_handoff leaves NWN in control without writing an extra position. For detailed timing and terrain records enable Detailed EFP logging before jumping. Retain [official CX v0.19.1](src/first-person/BUILD_PLAN.json) until the [v0.19.2 pose port](docs/testing/RESULTS/EFP-CX-0192.md) is separately reviewed.

**Desktop result** — 23 compact records included 21 ordinary landings, a verified native path handoff and an early slope stop on the first jump at 79 ms. No late unverified contact stop recurred. No pull-ins or abrupt yaw changes in 238 active Driving reports. Retain the current tolerances.

### Revision 20 · controls and diagnostic overhead

[Windows build 52963240876](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52963240876) passed for 3131cd256caeb7cd52b840fc9be131f54ed3f2d7. The installed version.dll SHA-256 is 8c3e0fcbb8b7fb86993e886b01a02833c2cce9f116a41a019bce9a10cefe8e04. See the [verification record](docs/testing/RESULTS/EFP-REVISION-20.md) for official CX pins, package hashes, tests and rollback. All five DLLs matched and all 104 profile files were unchanged at installation.

Keep the Revision 19 camera and grip math. Hidden names skip lookup, action labels work independently and the EFP panel hides controls that do not apply. Detailed EFP logging defaults off under Advanced. Enable it before reproducing an issue to collect motion, turn, grip, pose, interaction and jump timing reports. Standard CX output and separate trace controls remain available.

**Desktop result** — The player reported smooth play. Neither session recorded camera pull-ins or sudden yaw jumps. Three of 39 jumps ended local control on a flat floor. Keep this tested build as the immediate rollback.

### Revision 19 · continuous heading at vertical pitch

The owner found Revision 18 smoother overall but reported orbiting and a snap when looking straight down. During the test, the camera reached 1° and the largest logged render mismatch reached 179.44°. The old stationary facing and eye placement paths stopped sharing camera heading within 1.812° of vertical. The turn gate also disengaged. An isolated half-turn with a fixed head reproduced a 26 cm eye jump at the default offset when pitch crossed back past the cutoff.

Revision 19 derives horizontal facing from camera right as CX drive does. Eye placement, clearance and the render and grip corrections share the heading. Combat roll keeps the sight direction. The indoor filter uses the unrolled lateral axis throughout the pitch sweep. The stationary write threshold falls from about 0.115° to 0.0115° for finer slow turns. Keep Revision 18 correction limits, settings, real collision rays and active drive ownership. The previous cutoff now only counts near-vertical turn samples.

[Windows build 52957313652](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52957313652) passed for 12b3a8b6d25aef6dd7813acf20b34402d57fe73c on official CX efe18f7a5d2a11bf99b9db765f6d7d1ed532223f. Applied tree 68c67dc4997222984484f6fdc146ea1a6341623c. Verification included 25 targeted Rust tests, 199 managed gameplay checks, executable symbol checks, both packaging modes and disposable installer checks. Simulations with stubbed dependencies covered 72 clearance and turn checks, 68 focus and cursor checks and 16 settings and picking checks. A copy of the desktop configuration retained all 83 keys.

The isolated half-turn now had no measurable eye jump across the former cutoff. In a simulated 3° slow pan over 600 frames at level pitch, the largest facing step fell from 0.115° to 0.015°. A deliberately late initial model pose produced a transient 5.8 mm grip adjustment. It did not recur with an aligned first pose. In-game movement and smoothness are unverified.

Verified artifact SHA-256 0aa2e089c2d674d164e23a6ee48ea34802e5d973b5a4764a4d82616597cc925e and inner package f62873f6dffc495c0b292de5b11eea629d6a6c7cd5a8eda3ee552c894f20dee5. The private 08761cab rollback was verified before changing version.dll, SHA-256 313881c81bc6a03b485ba634caeb75af409fa7b0bdda2073e48ddc2424eeff80. All five DLLs matched and all 104 backed-up profile files, including 97 save files, were unchanged at installation.

**Desktop result** — The owner reported smooth play. In four reports covering 817 near-vertical samples there were no rejected corrections. The camera separation did not recur in the playtest. Revision 19 is the accepted desktop baseline.

### Revision 18 · character and equipment turn synchronization

Revision 17 footage at 9.53–9.60 s shows the chest detail moving approximately 72 pixels right and back and the blade tip about 35 pixels while the floor continues rotating. The forward leg shifts only a few pixels horizontally. The log recorded 14,400 grip samples without a missing hand. These observations suggest a possible mismatch between the rendered heading and the camera. Movement within the skeleton remains a separate possibility.

Synchronize turns defaults on. At the local Alloy colour pass, compare the final horizontal camera direction with the object’s composed forward axis. Rotate the local character and attachments together about the sampled head. Correct errors through 6 degrees and taper to zero at 12. Preserve head and torso clearance and keep the grip predictor in the aligned frame. Skip invalid or stale samples, large changes of facing, wall corrections, jump flight, released aim and unsupported actions. The camera solver, input, actor orientation writes, animation data, world bounds and shadow matrices are unchanged. Switch off to compare Revision 17 behaviour with the same grip setting.

[Windows build 52952075021](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52952075021) passed for 08761cabce6f2b39a1609a38ae0e55cb6c807229 on official CX efe18f7a5d2a11bf99b9db765f6d7d1ed532223f. Applied tree 2ab6f9e7beae040284a4719374278d0f62ee6153. Verification included 25 targeted Rust tests, 173 managed gameplay checks, Windows executable symbol checks, both packaging modes and the disposable installer checks. Local checks covered 64 render layout sizes and offsets. Simulations with stubbed dependencies passed 56 clearance and turn checks, 68 focus and cursor checks and 16 settings and picking checks. A hypothetical one-frame delay based on measured floor rotation exercised the turn limits. Actual timing and visible behaviour still require gameplay verification.

Verified artifact SHA-256 3ede9966fd67dfde3fcac762bd72d851dbd4a215ac085f661cf403836323620f and inner package b8d0860f7872224b7876e9022cd85c66a1ec0faf920c7fc610db51529185f993. The private bc59d657 rollback was verified before changing version.dll, SHA-256 b9b2e9362fd2594cc17e3b435a89b599df0121f5475efe8da70aba2a8fccc306. All five DLLs matched and all 104 backed-up profile files, including 97 save files, were unchanged at installation.

**Earlier test plan** — Run the [Revision 18 desktop checklist](docs/testing/CHECKLIST.md). Compare Synchronize turns on, off and back on with the original save, both weapons and Smooth held equipment unchanged. Look down during slow and fast turns, then repeat while running. Retain the log after closing the game.

### Revision 17 · held equipment and settings cleanup

The owner reports Revision 16 working well overall. Sword jitter is easiest to see while turning in place in either direction and may persist while running. Across 34,800 motion samples there were no fallback or reused poses. The 5,400 indoor samples included no wall corrections over 1 cm. The log has no frame-by-frame weapon orientation, so the cause remains open.

Smooth held equipment defaults on. The existing managed rig and body-clearance path samples the right hand (left fallback) and filters small lateral and vertical changes relative to the eye. Move the local body and attachments together in the world colour pass by at most 12 mm. Skip wall contact, airborne jumps, non-locomotion actions and unstable samples. Preserve camera, animation, collision, selection and input. This cannot correct an independent blade rotation. Compare [efp-grip] windows with gameplay.

Removed unused walking tether controls, skipped the extra head lookup when visibility diagnostics and exclusions are off, made verbose clearance logging opt-in and grouped reticle and movement settings. Keep Revision 16 as the rollback.

[Windows build 52904110636](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52904110636) passed for bc59d657ec561cb6854f631e2af551f95bd4f1e8 on official CX efe18f7a5d2a11bf99b9db765f6d7d1ed532223f. Applied tree bb570c1ba36f2287de0c5355f53a9fa36d60ef79. Verification included 25 targeted Rust tests, 118 managed gameplay checks, Windows executable symbol checks, both packaging modes and the disposable installer checks. Local simulations with stubbed dependencies passed 36 clearance and grip checks, 68 focus and cursor checks and 16 configuration and picking checks. Configuration migration preserved all 83 keys in the final pre-installation snapshot. Simulations do not measure actual sword movement.

Verified artifact SHA-256 37c9d1753d78ecef64fcd3c6fbf74700c8712d754b99a4b4c5bcc7cb47e65eb6 and inner package 5050d1b4fe0c5418b18bb24dde98e183d7ab54a8381c20153868f31888bde43d. The private 5e700c53 rollback was verified before changing version.dll, SHA-256 2d8086a6b8b30776b1fdaf0881cc25229541c7b81edd2abe143f382f1a519743. All five DLLs matched and all 104 backed-up profile files, including 97 save files, were unchanged at installation.

**Earlier test plan** — Run the [Revision 17 desktop checklist](docs/testing/CHECKLIST.md). Toggle Smooth held equipment on, off and back on with the same save and sword. Compare the hand, blade tip and background while looking both ways at rest and running. Keep the log after exiting.

### Revision 16 · native names, Alt world interaction and indoor camera

Owner feedback on Revision 15 confirmed indoor jitter. Remove the three experimental UI styles and top display. Keep the existing overhead names, dot, gray custom outlines and camera defaults. No party portrait changes. Drop only the four retired world display keys on configuration load. Alt passes native mouse coordinates and the right button through for world feedback. Exclude the local body and attached gear from these scoped picks. Keep UI, spell dispatch, radial actions and ordinary cameras independent.

Revision 15 logged 31 indoor windows (18,600 active camera samples), no wall correction, no fallback or reused poses, and 16 gaps of 17 ms or more. The two largest indoor relative steps, 7.65 and 7.78 cm, occurred around combat. A session refusal was followed by re-entry about 9 ms later. The cause of visible jitter is unconfirmed. Only damp small lateral and vertical eye offsets indoors, by at most 10 mm before existing collision tests. Preserve actor translation and aim, bypass large changes, attacks and jumps, and allow one recent same-actor zero-time lens update. Compare [efp-motion] and [efp-pointer] against gameplay.

[Windows build 52899639158](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52899639158) passed for 5e700c534d1ce508fee64dd039624faf03a0272e on official CX efe18f7a5d2a11bf99b9db765f6d7d1ed532223f. Applied tree 53295a153f4c1c7204c8163b0bbd74b2bbc62950. Verification included 25 targeted Rust tests, 75 managed gameplay checks, Windows executable symbol checks, both packaging modes and the disposable installer checks. Local simulations with stubbed game dependencies passed 68 focus and cursor checks plus 16 configuration and picking checks. The saved configuration copy retained every key except the retired display settings. Alt world interaction and indoor smoothness still require gameplay confirmation.

Verified artifact SHA-256 33ec4e3e367bb974a02a6b38c532271153db91ca0e2b495e5adb26ae165b52aa and inner package 983d18ffd20efe083d117e2df9735e033f2fa37719a4dcddb528c0461f2b973f. The private 873719c6 rollback was verified before changing version.dll, SHA-256 1c78ca81df3671b9ee1a8ef27751e7cebcdc18df45c4c5a00d1af46672572414. All five DLLs matched and all 104 backed-up profile files, including 97 save files, were unchanged at installation.

**Earlier test plan** — Run the [Revision 16 desktop checklist](docs/testing/CHECKLIST.md) with the same indoor route. Aim at one object while holding Alt and click another, check the right-click menu, then release Alt to verify centre targeting. Keep the log after closing the game.

### Revision 15 · optional world interface and camera diagnostics

The owner confirmed the Revision 14 manager row enables and disables EFP correctly. The desktop settings are the new EFP defaults. Keep Classic with the dot and no extra prompts. Enhanced and Compact replace only the focused CX plate while aiming, with speech, overrides, interaction, native Tab priority and normal Driving retained. Use party HP where available and wound descriptions elsewhere. Party portrait replacement remains separate.

The owner noticed intermittent jitter inside buildings. Revision 14 logged 156 active camera summaries without recorded engine pull-ins or yaw jumps. CX marked the destinations interior, exterior, interior. Corresponding 900-frame windows peaked at 120.8, 62.2 and 32.9 ms. The later 100.4 ms window included a window restore and focus regain. Excluding startup, transfer and lost-focus windows, 8 of 14,400 indoor frames and 40 of 70,200 outdoor frames exceeded 16.7 ms. These mixed activity samples cannot isolate the perceived jitter. Keep camera motion and collision unchanged while comparing per-area [efp-motion] reports to [frame] on the same route.

[Windows build 52894646047](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52894646047) passed for 873719c6c7992e906eed95bb67d2fae4ce835750 on official CX efe18f7a5d2a11bf99b9db765f6d7d1ed532223f. Applied EFP tree 1b6047ad2e9a77caf72564fc61b56d801f0f3c4d. Checks included 24 Rust tests, 82 managed gameplay checks, both package modes, disposable installer tests and local executable symbol checks. With game dependencies simulated, 55 focus and UI checks and 16 settings and picking checks passed, along with nine manager interactions. Simulation cannot establish in-game appearance or smoothness.

Verified artifact SHA-256 6b73dbddfbcf5063f57c693e754e793c3addc76d2bc5da3c37e1aaa95dfe428f and inner package c4fa8e150f7a4eea1390f17152e59456e2e7b767a9ef5879f833408aca15bde7. The private 545f84bf rollback was verified before replacing only version.dll, SHA-256 8a7646fe00931ee78697b106e0408190029503b1c27fa6e6d88c74d1f29a5260. All five DLLs match the manifest. All 104 backed-up profile files, including 97 save files, were unchanged at installation. Preserve global CX graphics, audio and input settings. Keep the reviewed upstream pin until an upgrade is separately approved.

**Earlier test plan** — Run the [Revision 15 desktop checklist](docs/testing/CHECKLIST.md). Compare Classic, Enhanced and Compact, check speech, controls and restore behavior, then repeat one indoor and outdoor route with approximate timestamps. Preserve cx.log after closing NWN.

### Revision 14 · active and inactive lists, door outlines

The owner confirmed correct arrival facing in ab0121b3. Keep that camera and the movement code. The previous EFP banner and duplicated labels in the owner's screenshots prompted this revision. The built-in entry now uses the actual Active and Inactive collections, with selection, search, inspection, drag, keyboard and activation. Both tiers share one global EFP setting. Exclude it from package ranks and disk mounts. The camera switch stays independent.

Default to Doors only, white Outline, no fill with fallback glow off, and reticle labels off. The new preset replaces the former efp.highlight flag. Keep the CX style unchanged. Custom categories group containers with usable placeables and distinguish local and transition doors. Verify actual outline visibility, multiple simultaneous targets and Tab/spell priority. CX shares one fill opacity across a frame's outline mask. Preserve ab0121b3 as the immediate rollback.

[Windows build 52865171532](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52865171532) passed for 545f84bf38c349cac63f2d830a459c837de98ae1 on official CX efe18f7a5d2a11bf99b9db765f6d7d1ed532223f with EFP tree fcaf1cd32aa690729de044ecc65ab98e36dfdd87. Checks included 24 Rust tests and the managed gameplay suite. Local simulations with game dependencies stubbed passed 39 focus checks and nine manager checks including drag, keyboard, search and package order. Both packaging modes, executable symbol checks and disposable install tests passed.

Verified artifact SHA-256 a74d404373db45cd7c3425d4f5cf84897e271363e2141d90043fee3d831a4166 and inner package aff93071a36161c3cc575a90c57cb753f8a4deb609ff3806f3568450858f11f8. Refreshed and verified the private ab0121b3 rollback before installing only version.dll, SHA-256 40b17948b9c54a75b885cbede431f77161e875a6d8a31568707bae25052fd460. All five DLLs matched the manifest. All 104 backed-up profile files, including 97 save files, were unchanged.

The owner wants to keep refining the classic aesthetic as the default and explore an optional top-centre target display and left party portraits. This is a design study outside Revision 14. Keep speech, Tab, native portrait interactions and automatic fallback intact. Use visible wound descriptions where exact HP is unavailable. Avoid a generic mana meter.

**Earlier test plan** — Run the [Revision 14 desktop checklist](docs/testing/CHECKLIST.md). Verify real Active and Inactive rows, door-only outlines, hidden EFP labels, interaction with a locked chest, arrival facing and persistence. Preserve the log and settings after closing NWN.

### Revision 13 · arrivals, highlights and mod control

Built against the pinned official CX v0.19.1. Align EFP yaw once from the incoming player orientation when the same player changes areas. A nearby transition door in front of the player can reverse that heading. Initial loads and module teardown reset the comparison. Check [efp-arrival] with the observed first frame. Test angled and outdoor arrivals, scripts, holding forward and reloading. Brief stationary pose gaps can reuse a same-owner sample for at most 200 ms with fresh collision checks.

The Mod & Asset Manager has a built-in Enhanced First Person switch across profiles. Off hides the settings and routes the camera to Driving while retaining the EFP preference. The Camera page keeps its own switch. The independent name, action, highlight and color controls follow the global CX selection style. Check native targeting, visibility, menu input and persistence. Keep cace4824 for immediate rollback. Publication remains on hold.

[Windows build 52853381438](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52853381438) passed 24 targeted Rust tests and 45 managed checks for ab0121b3723878b6f2a587788ec4255d4e0044fc. Reconstructed official CX efe18f7a5d2a11bf99b9db765f6d7d1ed532223f with EFP tree 4d53bac3e1e6c3c8a1f471ab67639795bb73f64a. Local executable symbol checks, both packaging modes and disposable install and recovery tests passed. Separate simulations covered focus, input, native highlight coexistence and settings visibility across four UI sizes. Live behavior and restart persistence still require gameplay testing.

Verified the Windows artifact SHA-256 92e0b3734d2835d63719aecb8365ba3014ceb5dbba5b696767b7f076fa9a7253 and inner package f220f39a224e7a5ce0e1b0857b0da4e17fa68727f944bdad09e22b52f637ac86. Installed only version.dll, SHA-256 0041b9cb2025702a3ad454202359351ca660cef7bbbadd1c8a6d0648a899a9d2. All five DLLs matched and the 104 backed-up profile files stayed unchanged. The private cace4824 rollback includes all five previous DLLs, three logs, settings, the override and 97 save files.

**Earlier test plan** — Run the [Revision 13 desktop checklist](docs/testing/CHECKLIST.md) starting with a two-way door transition without moving the mouse. Check highlight colors, the off switch and both levels of camera control. Preserve cx.log and settings after closing the game.

### Revision 12 desktop playtest · 30 December 2026

Reviewed three closed cace4824 sessions on official CX v0.19.1 against 6950be6a and 5ce489f2. The private archive EFP-cace4824-Playtest-private.zip and EFP-Revision-12-Review.md preserve the evidence outside Git. Latest cx.log SHA-256 is 46ceb899d44e117b6225d2cf189eea98f9f97ac48fded0c5e9ddd1a851fbaa9c. No runtime changes. Keep 6950be6a for rollback.

All five traced right-clicks opened matching menus, including Open, Unlock and Bash on a locked door. Check the extra plain menu after Open, a locked chest and two Enter hover mismatches. Reserve click diagnostics beyond the 96-event focus cap. All 14 jumps landed. Four stationary samples in cx.1.log launched in 0.49–0.55 ms and reached 1 cm draw rise in 8.37–9.07 ms. Keep physics. Ten post-load area markers preceded EFP activation by 2.4–54.2 ms. Two 45° samples followed a pose wait before reload.

**Prior recommendation** — Address the owner's backwards arrival report first. Capture destination orientation before idle or movement facing writes, then align yaw once on verified transfers. Avoid universal 180° flips. Preserve clipping protection. Proposed follow-ups include independent focus highlighting with hostility and loot colors, and a built-in Mod & Asset Manager switch that hides EFP settings while disabled. Retain the existing camera toggle. Review only, pending owner direction.

### Revision 12 · reticle interaction and camera continuity

A second short 6950be6a session captured five stationary launches with no movement intent. All landed. Accepted Space to launch was 0.45–0.76 ms and draw-camera rise was 7.62–9.42 ms. Keep the jump motor. The earlier knee-bend observation remains relevant. New diagnostics add input routing, foot lift and minimum relative head, pelvis and absolute eye height changes during the first 150 ms.

Captured EFP aiming uses a center ray for the prompt, a temporary Alloy highlight and native world feedback. Local body and attachment filtering is independent of the eye collision filter. Native world picks retain engine reach, ignores, material mask and action rules. Compare [efp-focus] with [radial] on the same object. Check Alt, menus, quickbar, spells and ordinary Driving. First-person entry can precede capture in a validated new area. Settings visibility and zero-time unpause frames now participate in the camera handoff. Keep 6950be6a as the immediate private rollback.

[Windows build 52807207355](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52807207355) passed 22 targeted Rust tests and 40 managed checks on cace482444f4878d1d91c50376dfea8583d8b87a. Official CX v0.19.1 efe18f7a5d2a11bf99b9db765f6d7d1ed532223f reconstructed EFP tree c1528bba61336149148540d58be2c2ce6062aefa. The local executable symbol checks, both package test modes and installer fixtures passed. Separate simulations tested player exclusion, equipment, NPCs, occluders, prompts, input scope, menu release and target lifetime. No live gameplay verdict yet.

The verified desktop artifact SHA-256 is 378ee4c89d093009735c27b45e21f2db67bcd6fa91ea8cf050b8db8040f1497f and the inner package is 1fab5ebce5baa5f7543e1a85c514ca39b3e69f7c30da2cf3cf60654ff4282c06. Installed only version.dll, SHA-256 360eca3b1523746edd6342bc7759e426dab1b0f5eb383dcfe894921d60dfecb2. Checked all five runtime files and all backed-up profile hashes. The private 6950be6a rollback includes two logs and 97 save files.

**Prior test plan** — Owner playtest using the [revision 12 checklist](docs/testing/CHECKLIST.md), starting with a known locked chest. Compare the prompt, left-click and right-click actions with Alt targeting. Check new area entry without moving the mouse and the CX gear transition. Preserve the resulting log before relaunching.

### Revision 11 playtest review · 2026-12-30

Desktop 6950be6a and all companions matched the manifest. Preserved the closed session and profile privately. Five moving jumps landed. Accepted Space to launch took 0.40–1.02 ms and first 1 cm of draw-camera rise took 7.32–9.78 ms. The owner clarified that the knees appear to bend before standing takeoff. No stationary launch was separately identifiable in the timing log. There is no deliberate crouch timer in the EFP jump motor. A visible dip and input latency remain distinguishable only with further measurements. The five near-stationary e8f640ae flights lack key timing. The one detailed 5ce489f2 jump was moving. Keep the motor unchanged. All 240 selected wall corrections were zero before the area transfer.

The new area took 759 ms from UI release to animated eye activation. Separate initial eye acquisition from pointer capture after new scene validation. CX resumes NWN on gear release. Six holds ended within 5–11 ms of that release, with 45° / 20.2 units sampled during one fallback. Preserve the same-area view until a fresh solve succeeds. Two centered radial opens returned plain ground menus. A 5ce489f2 example returned a placeable with Use, Examine and Bash. No radial samples in e8f640ae. Trace center hit, hovered ID, cursor and radial target together before changing picking. Aim for a name and action prompt sharing a visible target with primary and secondary actions. This review changed no runtime files. Keep e8f640ae as rollback.

**Review recommendation** — Prioritize consistent center targeting for visible objects, hover prompts and object-specific radial actions. Then address CX panel and area camera continuity. Preserve collision behavior and jump physics. Trace Space before input checks, rejected presses, pelvis, ankles and head relative to the player and minimum eye height during takeoff.

### Menu, cursor and jump timing candidate · 2026-12-30

Revision 11 preserves the e8f640ae eye probes, collision filter and motion. Options and pause may hold the completed local view for the same installation, actor and area. Dialogue visibility, native dialogue, UI capture, pause and CX's creature death signal can release the pointer. Check the death screen in game. Captured aiming bypasses HUD pointer events and quickbar hover and drag. The default EFP mark is an outlined dot.

Jump timing starts at an accepted Space edge. Each [efp-jtime] summary compares input consumption, launch, first write and the first 1 cm rise of the actor, scene object, rig, published eye and world draw camera. Missing observations read -1. The draw sample measures the camera sent to the world pass, not monitor presentation. Additional presses during flight count as extra. Ballistics are unchanged. Local checks passed for symbols, 37 managed assertions, both packaging modes and installer fixtures.

[Windows CI 52798083526](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52798083526) passed 21 targeted Rust tests and 37 managed checks for 6950be6a441f791cda9d257b221bafa8af3735b3. The official CX v0.19.1 commit was efe18f7a5d2a11bf99b9db765f6d7d1ed532223f and the applied tree was a7e1cfefaa013aa5009bc86c77bd1196f3ae9713. Verified archive SHA-256 9537ea15a588ca312bd72ad9637b6f4c7578061f1622d3ea07c5060af1fefcc4, inner package 4a3439b675b0e4041e3edd119bed1b86419cbe72c2ebcec4c9cf310b4eb593ba and all five x64 DLLs. Only version.dll was replaced, with installed SHA-256 b4a492b2193ece7bce2c29c54ee9593f35f8246bf9a4c7678f191a44ef4de8be. The private e8f640ae archive covers the previous five DLLs, configuration, override, two logs and 97 save files. All backed-up profile hashes matched after installation.

**Original test plan** — Owner playtest using the [revision 11 checklist](docs/testing/CHECKLIST.md). Preserve the matching log before restarting. Verify menu hold, dialogue and death choices, quickbar, reticle, three standing and three moving jumps, then compare walking and wall behavior with e8f640ae. No gameplay acceptance yet.

### Camera playtest review · 2026-12-30

The owner reported no walking pulse on `e8f640ae`. Both gameplay logs are preserved privately with the two byte-matched references. The latest session had zero eye corrections in 240 selected samples. The preceding run had 32 of 240, all in two short clusters with static hits. Around the common start all 52 new samples were clear, compared with six of six displaced on `5219e1e3` and zero of eight displaced on `5ce489f2`. Keep the filter. Visual clipping across all situations remains unverified.

Eight transitions from the animated eye to waiting followed Options entry within 3–6 ms. The rendered field of view changed from 61° to 45° with focus depth near 20 units. The previous close-up pin had masked the fallback. Dialogue still requires manual cursor release. The saved clean-reticle flag controls neither the missing style selector nor dot rendering in this port. The reference dot used style 1.

All 14 jumps in the earlier play session landed. Five ended within 0.01 units horizontally of takeoff. Only the first moving jump has a detailed key trace. Stationary hesitation remains unmeasured. The migration saved EFP enabled, 93° horizontal FOV, jump and Shift enabled. Keep both rollback packages. No runtime changes during review.

**Review recommendation** — Keep the local eye and lens stable on Options entry while releasing the pointer. Preserve ordinary Driving, photo mode, teardown and the new collision behavior. Handle dialogue visibility and death choices independently. Restore the EFP dot and measure each stationary Space press in subsequent work.

### Camera and profile candidate · 2026-12-30

The new EFP profile shares the NWN Driving mode ID and selects independent settings under Camera → Enhanced First Person. Changing profiles resets contact and movement history. The eye query now excludes creatures and player attachments during object selection, so solids behind them still participate. Use the per-object creature flag because solid placeables can use character models. The first CI build 8dffa5a was superseded before installation. All 14 probes, the 0.06 m margin and the body clearance solver remain in place. Check the periodic raw and applied fractions and cumulative eye exclusion counters against the prior log. The desktop symbol checks passed. An isolated test of the admission code with simulated objects kept a solid behind equipment and preserved normal picks. Migration on a copy of the desktop profile retained the 93° horizontal field of view and Shift and jump selections.

[Windows CI 52722525206](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52722525206) passed 20 targeted Rust tests and 34 managed checks on `e8f640ae0cdb8ee385259630758c95dbf35e0822`. The verified official CX v0.19.1 build produced EFP tree `ea2c71d07142ca82ec87fe0cd522e65c75ec1c5d`. The artifact, inner ZIP and all five DLLs matched their expected hashes. Only version.dll changed on desktop. The backup includes the previous runtime, configuration, override, log and saves. The live profile was unchanged at install. See the subsequent playtest above.

- Inner ZIP SHA-256 — `0031c0df19030a8ccce21109c0829ceefb32c5d108cb2b0643d757977aa1a5c4`
- Installed version.dll SHA-256 — `b4e389565f8b2b3093bd1011320c4a12031a64a7f96a48f135ccbe3eda7dc3fd`

Keep the 5219e1e3 desktop backup and approved 5ce489f2 reference. The [camera checklist](docs/testing/CHECKLIST.md) covers remaining checks. When rolling back after migration, preserve the new profile before restoring the matching cx.cfg. Reticle, dialogue, death screen, cursor hover, jump timing and angled movement remain separate follow-ups.

### Earlier Shift gameplay review · 2026-12-30

The owner tested EFP `5219e1e3` on official CX v0.19.1. The camera pulsed when walking, the old reticle returned, the hidden pointer highlighted the hotbar, and dialogue required Alt. Standing jumps hesitated and some wall angles still stopped movement. The owner saw no clipping. Verify automatic cursor release in dialogue and on the death screen. Shift timing remains unverified.

The closed log and the verified `5ce489f2` session are preserved privately. Eye displacement was nonzero in 237 of 240 selected camera records versus zero of 240 in the reference. The difference also appeared near the starting position. These samples cover different routes and omit hit identities. One moving jump ended with unverified ground contact among 17 launches. The trace did not time Space input for a stationary jump. The clean-reticle setting was still enabled, but the port lacks the reference customization.

**Next action** — Trace the limiting camera probe, hit ownership and retained correction on the same route before changing collision margins. Check creature and attachment filtering against the reference. Keep the verified `5ce489f2` rollback available. No runtime files changed during review.

### Earlier Shift candidate · 2026-12-30

[Windows CI 52715319718](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52715319718) passed for `5219e1e3d502f96c4527fb9015ae0f14cfbd4b19`. The run passed 18 targeted Rust tests and 28 managed checks. The desktop symbol check found no mismatches among 506 named exports, 308 addresses, 13 by-value returns and 319 return signatures.

The downloaded package matched its manifest and the official CX v0.19.1 pin. Only version.dll changed on desktop. A fresh startup log identified `v0.19.1-dirty+efe18f7a`, Alloy and a live CameraDrive hook. The staged patch accounts for the dirty suffix. Match the installed DLL digest to distinguish builds. See the gameplay review above.

- Inner ZIP SHA-256 — `c86ff70e678ea00105a6d28263fbe44c482bbad2a5a58705737fdec32893d54b`
- Previous version.dll SHA-256 — `2b55a31d12d6193fd570a619a5bb1a8a619acbb84cbe39956f13573aabc73311`
- Rollback 5ce489f2 version.dll SHA-256 — `17f28d73e54a9e9956f36bf1a5147c6a9cfc740fc9d6d89d065f39018040bdae`

### Desktop comparison and Shift response

The owner reported a good session on the approved 5ce489f2 reference with a small Shift-run delay. The fresh client log confirms that revision. The earlier laptop issues were camera exits at obstacles and in dialogue, combat clipping and disrupted attack animation. Retest those on the new client before drawing conclusions.

[Windows migration build 093e3e5a](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52677774971) passed and its archive, source identities and five DLLs were verified. The follow-up requests a native update on a forward walk/run change even at constant heading. It leaves key assignments alone. Test Shift press and release on a straight path, then compare walls, dialogue and combat on the same save. Keep the verified 5ce489f2 package as rollback.

### Official CX v0.19.1 migration

The player reported that ARCH5 was generally good. Diagonal slides jittered slightly, Shift-run had a small delay and changed the hotbar, and some geometry still clipped. Keep hotbar reassignment deferred. The owner reports a previous laptop regression. The exact failing build and cause remain unverified.

The v0.19.1 candidate retains the v0.19.0 gameplay changes. Alloy now refreshes fading shadow casters using the original world transform, while the EFP offset stays in the local colour pass. Managed and Rust stage layouts both describe 223 entries. Preserve ARCH5 as rollback. No gameplay acceptance yet.

### Source consolidation · 2026-12-29

The 65 changed files under managed, rust, tools and docs reproduce the corresponding Git trees from `0f1053f89a188ccd707d98f3b67667b9fa0a639f`. The retired branch workflow was excluded. Its Windows checks now run in this repository. See [upstream synchronization](docs/UPSTREAM_SYNC.md) for the build procedure.

| Reference | Role |
| --- | --- |
| `2470f0d27be0a29c152456aa60222f1f4fc25c34` | Historical cx-build-base checkpoint, ancestor of ARCH5. Never merge its source tree into the distribution root. |
| `4d29841f19d3c484587643540ee84204aea1eb7d` | ARCH5 comparison point. |
| `5ce489f21530b460e36a857e0a11e04be6689ea9` | Player-approved wall approach. Some sliding jitter remained. |
| `87f8f076e48c9c47d4621d16522a438b163c9c35` | Adds slide smoothing and Alt release. Retain for reference to CbmsProfile, EmbeddedHostDriveTrace and movement policies. |
| `9d64d6c9a88eeea3f6adf5dc4db8f2981e7f3582` | Earlier preview superseded by the integrated candidate. |

The original Git histories are archived separately. Prior compatibility and Gate B/C experiments are historical. Use the approved reference to check race, class and effect scaling and local host stop behavior before changing movement. The current jump impulse is fixed. Preserve rollback files and keep game data, configs and logs outside Git.

### Previous Windows build evidence on v0.19.0

[Windows CI 52673728605](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52673728605) passed for `35d48a2c7684ea24bd8d0af7f74d06010904ab87`. It verified the official checkout and staged tree, passed 17 targeted Rust tests and 28 managed checks, built the native x64 package and checked all five DLLs. The CI manifest matches the plan. The [separate Defender probe](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/52673728561) stopped before scanning because the runner lacked active protection or had exclusions. Public release and gameplay acceptance remain pending.

## Historical record through November 2026

Earlier branch, build, installation and next-step instructions below are superseded.

The Peninsula replay confirmed unsafe client prediction and revealed that the observer compared tagged and untagged area IDs. The new single-player review build corrects the comparison and applies the 0.51 m clearance to native drive. [Findings and verification](docs/testing/RESULTS/2026-11-30-WCS-3A-host-clearance-candidate.md) · [Windows replay](docs/testing/WCS_HOST_CLEARANCE_REVIEW.md)

The Windows game export confirmed distinct host recovery, path generation and active-leg commits. The WCS-3A review build records those paths and the local prediction for one Peninsula replay. [Embedded host audit](docs/testing/RESULTS/2026-11-30-WCS-3A-embedded-host.md) · [Windows review steps](docs/testing/WCS_EMBEDDED_HOST_REVIEW.md)

The owner approved the WCS-3A single-player host prototype. The clearance rule passed off-game tests. The Windows executable export is needed to verify the native movement and recovery paths before a runtime build. [Checkpoint](docs/testing/RESULTS/2026-11-29-WCS-3A-embedded-host-preflight.md) · [Windows steps](docs/testing/WCS_EMBEDDED_HOST_TRACE.md)

WCS-3A Codex recovery: same-frame diagnostic archive independently verified; local preflight and capture pending. [Observer and verification](docs/testing/RESULTS/2026-11-29-WCS-3A-frame-observer.md).

For a fresh chat, start with the [WCS-3A continuation handoff](docs/testing/WCS_3A_CONTINUATION.md). It covers the Windows capture, log interpretation and the decision before a behavior patch.

The first same-frame capture confirms near-plane and eye penetration with the actor root on the walkable side. Body measurement missed the reflection-enabled draw path. [Live results](docs/testing/RESULTS/2026-11-29-WCS-3A-first-frame-capture.md)

The corrected diagnostic is packaged and independently verified. Use the [reflection-enabled capture guide](docs/testing/WCS_FRAME_REFLECTION_REVIEW.md) for the remaining body measurements.

The corrected WCS-3A capture confirms boot, equipment and view overlap with the Peninsula facade while the native actor root stays on the walkable side. A grounded keyboard clearance prototype is proposed for approval. [Outcome and proposal](docs/testing/RESULTS/2026-11-29-WCS-3A-reflection-capture.md)

The approved WCS-3A Peninsula clearance prototype is built and independently verified. The review now measures the actual native stop, boot and view clearance, and retreat in the original save. [Prototype report](docs/testing/RESULTS/2026-11-29-WCS-3A-clearance-preview.md)

The WCS-3A preview blocked Forward at about 0.60 m, and an already-issued native drive then traveled another 0.49 m. The trial failed at the native path handoff. The next step is read-only examination of the drive destination. [Live results](docs/testing/RESULTS/2026-11-29-WCS-3A-clearance-live.md)

WCS-3A verified the native drive message writer. The initial export captured only the opening unwind fragments of the destination-producing routines. The revised read-only collection covers their observed branch targets. [Native export review](docs/testing/RESULTS/2026-11-29-WCS-3A-native-drive-export.md)

WCS-3A verified that ordinary DriveControl sends the current actor coordinates and movement intent. Client prediction and authoritative path creation have separate destinations. That finding led to the approved single-player host scope. [Native path and proposed scope](docs/testing/RESULTS/2026-11-29-WCS-3A-native-path-authority.md)

## Current checkpoint

M11-CX0143 — historical six-file identity PASS; live version.dll now reverified; full runtime and security acceptance pending. READ: M11-CX0143 (packaging revision 5), source `d9461489f66a81c785a257f689b2495e8d0ebbb3`, tree `4942236e949c7ec5066bc671c7d6adce34259b2b`, distribution build pin `a557fac341227509c4306b27a000b65f15fcf715`. Previously verified installed source and distribution build pin matched; source main now contains an opt-in diagnostic commit, not the selected EFP release. COMPILED: [push CI 46192655491](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/46192655491), build 141126757117 and publish 141128294023 succeeded, including exact source checkout, archive integrity, installer fixtures and five-DLL verification. PACKAGED: [exact prerelease](https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-M11-CX0143-a557fac341227509c4306b27a000b65f15fcf715), ZIP 37,580,239 bytes; GitHub asset digest agrees with CI manifest: `cce92e8eea86a14d9c6c7383632e3265f385f0553a2eccd2fe3021eaba07bbbb`. Production artifact and published ZIP bytes independently rehashed in SEC-0; native executable ABI check still not established.

OBSERVED (2026-11-28): owner reports mod works, with reduced but remaining walking/running jitter against NPCs. cx.log identifies CX d9461489 and game 8193.37-17; identity was unverified at that earlier gameplay session. INSTALLED (2026-11-28): owner supplied read-only Windows command output; all six actual SHA-256 values match the expected executable allowlist and CI DLL manifest. Final marker INSTALLED_BUILD_VERIFIED. This establishes on-disk identity, not independent native ABI or gameplay acceptance. Installer output, personal backup identity and local ZIP rehash not supplied. This is a working gameplay candidate, not a globally accepted release. No other checklist result is inferred.

Last completed action: recovered Codex's remote commits and confirmed successful diagnostic CI. READ/COMPILED (2026-11-28 EST): Codex recorded frame-level Peninsula wall exposure in distribution commit 7d874aa24e43c6bf5b5ffc6fc729f5e519229d4b; source main advanced to diagnostic-only 1647b75eebac792774d9fe5d8a1d70aa575fa3ed (tree 037c0edadca83982ca7fe5335e945ef5e8b18c10), direct child of the installed d9461489 baseline. The distribution BUILD_PLAN remains pinned to d9461489, revision 5; no diagnostic release or installation. [Manual Windows diagnostic CI 46205006298](https://github.com/Hyperbog/cx/actions/runs/46205006298), job 141165560140, completed successfully at 19:15 EST; uploaded [Peninsula-wall-diagnostic artifact 15287725210](https://github.com/Hyperbog/cx/actions/runs/46205006298/artifacts/15287725210), 14,928,168 bytes, archive SHA-256 cafe50217c625027b74b9431b54e9399b9720c5c6f436708982cead1af2d6072. CI log confirms exact checkout and CXWallCapture=true environment. Artifact bytes subsequently verified; see current checkpoint below. See [recovery record](docs/testing/RESULTS/2026-11-28-M11-CX0143-peninsula-diagnostic.md). READ limits: acquisition uses a fixed ray on tile (14,4), gated by actor XYZ proximity, not explicit area resref; it may select the wrong triangle or no part. Logs signed distances to an infinite triangle plane (not finite overlap), and pre-publish DB visibility/fade/slot state (not final draw submission); no new native sweep ownership/result trace is included. A successful compile does not establish correct near-plane convention, target identity, actual rendering or collision attribution. Evaluate actual capture before claiming any of these.

## Active work and queue

- #2 angled-wall trapping; #3 diagonal escape; #4 dead NPC/remains obstruction; #6 NPC jump contact; #13 jump onset/framing and projection: recent source corrections exist, current gameplay acceptance pending. #5 combat synchronization restored in earlier scoped tests; recheck current build. #9 and #10 are closed; new ShownWhileOn self-check failure warrants menu regression triage, not automatic reopening.
- #12 death/load cursor lifecycle remains queued; #11 requested mouse-priority combat tracking follows unless owner reprioritizes. CBMS is proposed later scope: race/class/attributes only, walking/running/jumping, no encumbrance, jump checks or jogging; no implementation or issue assumed.
- Current residual symptom: NPC contact jitter. Log shows animation IDs 0/4 alternating 38 times across 39 sampled records (L11469–11518); held input and near-zero positional progress (L11474–11520). Obstruction identity and initiating call unproven. See [sanitized results](docs/testing/RESULTS/2026-11-28-M11-CX0143.md). Do not introduce another movement controller or camera smoothing as a workaround.

## Exact next action

Codex recovery review, 2026-11-29: CX main 04fd8b7f8c973edf1a9334ad745d6abbf11da58c tree c7160dc8ee556d377e9724e8bd4e3b8ab10102ab; distribution pre-review main 17e63f1dd9c3a05abf73607e8eb82aecc04ccf48 tree d26e50adcb0f0ea44ef482ba29b3c5d3d8bcb0bd. Verified three new CX and five distribution commits since handoff. Codex's design, rotated-log replay, complete-scope recorder and frame observer reports preserved. Reopened actual first-launch log SHA eb8fcdb070ac33b003a97d08771003a5f7642068be9a877d95ea020d8209cf12: L5778–5790 confirm mask4 and positive Y movement 44.110 to 44.386 over ~138ms; L10692/10698 show solved eye Y43.99 and release root Y44.120 5.8045ms apart. Second launch measurements attributed to Codex's replay report (private second raw log not locally reopened). Candidate plane is not independently measured effective facade. No universal escape pass or actual body intersection established. Source review confirms diagnostic flag, bounded selected scope recorder, finite Line131 facade, same-frame scene/camera/follow checks, posed draw sampling and direct/indirect issue distinction; not exhaustive runtime review. Render samples classify recognized stock foot/torso/attachment nodes; unsupported/skipped/budget-limited data cannot establish full body clearance. Draw issue is not final pixel visibility.

PACKAGED / independently verified: retrieved exact successful job 141267366523 run 46237730245; actual CI log lines 223–224 contact and finite wall self-check PASS, L389 NativeAOT, L511–516 four companion matches and DLL digest/size, L587–590 upload. Downloaded artifact 15300499389 successfully (Codex HTTP403 blocker resolved), 15,022,907 bytes SHA-256 bda2d2bb0de7dba31dd147f68895415201edfe72fc8278ad95b4b2d61eb1c84e. ZIP CRC pass, exact four root entries LICENSES.txt, SHA256SUMS.txt, manifest.json, version.dll. Manifest source 83a03a11cafff6affd2a691c089193c1ff40e1c4 tree 320d7bb9b6e45842c948ed66003e72b1a784c302, CXContactCapture=true, correct run/attempt and production source. DLL 34,109,952 bytes SHA-256 db35887e6562be321cbcca1545860694bcb84dbf7b3e75d9bf200dba1bba9fdc matches manifest, checksum and CI; MZ/PE signature, machine8664, magic20b, all three marker strings present. No antivirus or native ABI/gameplay test performed; current local live DLL hash and restoration unknown. No runtime or production pin changes.

Current next action: one owner-approved same-frame Peninsula capture using the exact verified WCS-frame-83a03a11-review artifact and existing [test procedure](docs/testing/WCS_FRAME_REVIEW.md). Normal local scan and hash/backup preflight required; stop if flagged or blocked. Procedure accepts either verified production DLL or previous WCS-2F diagnostic and requires verified production backup. Reproduce exposure, release, look down briefly and reverse within 12s, collect session log parts with wcs-contact-window, wcs-facade, wcs-frame markers and restore baseline. No further new build or game asset request required. Analyze matched frame measurements and selected complete scopes before physical correction approval. No global radius increase, weapon reach collider, server ownership expansion, camera/keyhole changes or security infrastructure detour.

[Recovery report](docs/testing/RESULTS/2026-11-29-WCS-3A-recovery.md). Prior WCS-2F observations remain in their original report; later Codex replay supersedes missing reverse for first session.

## Standing decisions and rollback

Owner direction (2026-11-28): no unintended clipping through solid world geometry, including closed doors. Treat collision/hitbox changes as a separate mod endeavor from EFP camera development. Preserve native intended nonblocking geometry, open door traversal and server/module authority. Do not add camera retreat or globally change surface flags. Earlier acceptance of minor visual wall clipping is superseded as a product target; historical test results are unchanged. See the collision scope. [Scope](docs/WORLD_COLLISION_SCOPE.md).

Main-only direct commits in Hyperbog/cx (source) and Hyperbog/NWN-EE-Mods (distribution), no force push, no active patch reconstruction, no mandatory PR, one concern per commit. Preserve KISS, animated eye, mouse authority, horizontal FOV, native/server authority, synchronized combat, and no collision-driven camera retreat. Preserve historical exact releases; use reviewed installer and actual saved snapshot, not automatic downgrade. The older Phase 13C.2 rollback is a historical packaged fallback, not the current runtime. Two failed correction attempts: stop and reassess. Do not publish raw logs/private paths.

Update HANDOFF.md and applicable documentation at every checkpoint, including blocked work; record exact pending task and evidence. Owner performs in-game testing. Only owner-approved temporary diagnostic swap is authorized; no production behavior change.
