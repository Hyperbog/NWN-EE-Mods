# EFP — live development handoff

Last updated: 2026-11-28. Installed build verification — awaiting tester output. Read this file at the start of every new chat/Codex session; then check both live main refs, [STATUS.md](STATUS.md), [BUILD_PLAN.json](src/first-person/BUILD_PLAN.json), [working agreement](docs/PROJECT_BRIEF.md) and [repository standards](docs/REPOSITORY_STANDARDS.md). Do not repeat completed work or trust a stale chat summary over repository evidence.

## Current checkpoint

M11-CX0143 — installed build verification (read-only). READ: M11-CX0143 (packaging revision 5), source `d9461489f66a81c785a257f689b2495e8d0ebbb3`, tree `4942236e949c7ec5066bc671c7d6adce34259b2b`, distribution build pin `a557fac341227509c4306b27a000b65f15fcf715`. Source main and distribution build pin match; documentation-only commits may advance distribution main without changing the build identity. COMPILED: [push CI 46192655491](https://github.com/Hyperbog/NWN-EE-Mods/actions/runs/46192655491), build 141126757117 and publish 141128294023 succeeded, including exact source checkout, archive integrity, installer fixtures and five-DLL verification. PACKAGED: [exact prerelease](https://github.com/Hyperbog/NWN-EE-Mods/releases/tag/efp-M11-CX0143-a557fac341227509c4306b27a000b65f15fcf715), ZIP 37,580,239 bytes; GitHub asset digest agrees with CI manifest: `cce92e8eea86a14d9c6c7383632e3265f385f0553a2eccd2fe3021eaba07bbbb`. No independent download/rehash or native executable ABI check established.

OBSERVED (2026-11-28): owner reports mod works, with reduced but remaining walking/running jitter against NPCs. cx.log identifies CX d9461489 and game 8193.37-17; full installed DLL identity remains unverified. This is a working gameplay candidate, not a globally accepted release. No other checklist result is inferred.

Last completed action: confirmed source and distribution main refs, reviewed the current build pin, existing checklist and exact installer executable allowlist; provided the read-only [six-file identity command](docs/testing/INSTALLED_VERIFICATION.md) to the owner. Awaiting actual Windows output; no new gameplay result, source change or issue closure.

## Active work and queue

- #2 angled-wall trapping; #3 diagonal escape; #4 dead NPC/remains obstruction; #6 NPC jump contact; #13 jump onset/framing and projection: recent source corrections exist, current gameplay acceptance pending. #5 combat synchronization restored in earlier scoped tests; recheck current build. #9 and #10 are closed; new ShownWhileOn self-check failure warrants menu regression triage, not automatic reopening.
- #12 death/load cursor lifecycle remains queued; #11 requested mouse-priority combat tracking follows unless owner reprioritizes. CBMS is proposed later scope: race/class/attributes only, walking/running/jumping, no encumbrance, jump checks or jogging; no implementation or issue assumed.
- Current residual symptom: NPC contact jitter. Log shows animation IDs 0/4 alternating 38 times across 39 sampled records (L11469–11518); held input and near-zero positional progress (L11474–11520). Obstruction identity and initiating call unproven. See [sanitized results](docs/testing/RESULTS/2026-11-28-M11-CX0143.md). Do not introduce another movement controller or camera smoothing as a workaround.

## Exact next action

Await the owner's complete output from [installed identity verification](docs/testing/INSTALLED_VERIFICATION.md). Require six matching hashes and INSTALLED_BUILD_VERIFIED; if any mismatch/missing/error, investigate before testing or reinstalling. Record installer output and ZIP hash if available; no assumption of installed identity or ABI acceptance. After identity acceptance, resume current-build gameplay testing, not a code edit. Preserve the installed runtime, cx.cfg, saves and rollback snapshot. Run existing [18-scenario checklist](docs/testing/CHECKLIST.md), prioritizing 04–09, 13, 17–18 and combat/menu regressions (11, 01). For NPC jitter, hold walk and run into a stationary living NPC, repeat at oblique contact, release and escape; record timestamps, input, entity identity, position/animation symptoms and counts. Use fresh cx.log and matched third-person comparison if necessary. Record PASS/FAIL/NOT TESTED by scenario before any source fix. Only then isolate the existing grounded contact/native movement/animation writer; link a new defect or existing issue after identity is established. No new feature work until owner accepts priorities.

## Standing decisions and rollback

Main-only direct commits in Hyperbog/cx (source) and Hyperbog/NWN-EE-Mods (distribution), no force push, no active patch reconstruction, no mandatory PR, one concern per commit. Preserve KISS, animated eye, mouse authority, horizontal FOV, native/server authority, synchronized combat, and no collision-driven camera retreat. Preserve historical exact releases; use reviewed installer and actual saved snapshot, not automatic downgrade. The older Phase 13C.2 rollback is a historical packaged fallback, not the current runtime. Two failed correction attempts: stop and reassess. Do not publish raw logs/private paths.

Update HANDOFF.md and applicable documentation at every checkpoint, including blocked work; record exact pending task and evidence. Owner performs in-game testing. No installation or new code authorized by this documentation checkpoint.
