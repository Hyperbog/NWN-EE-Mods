# Enhanced First Person for NWN:EE

## Start every session here

- Work at the root of Hyperbog/NWN-EE-Mods on main. Check git status -sb, git remote -v, git branch --show-current and git log -1. Fetch origin main when available and compare HEAD with origin/main. Fast-forward a clean checkout only. Preserve local edits and investigate divergence before writing.
- Read the current sections of HANDOFF.md and STATUS.md, src/first-person/BUILD_PLAN.json and docs/REPOSITORY_STANDARDS.md. Read .git/EFP-local.md when available for machine paths. Treat archived instructions and earlier handoffs as history. Follow the owner's current request.
- Distinguish the latest documentation commit, the tested build commit, the installed DLL and the player-approved reference. Verify actual files before claiming an installation or diagnosis.

## Source and Git

- Use main only. No feature branches, parallel worktrees, fork development or routine dependency branches. Never force-push, rewrite published history, delete refs or sync the retired fork. Leave branch removal to the owner.
- Make focused Conventional Commits. Review staged files, run git diff --cached --check and recheck remote main before a normal fast-forward push to Hyperbog/NWN-EE-Mods only. Never push to official CX.
- Build from https://github.com/nwncxee/cx.git only. Use the reviewed tag, commit, tree and recursive dependency pins. Never silently follow moving upstream HEAD. Review upstream upgrades separately with the owner.
- EFP source lives in src/first-person/efp.patch with BUILD_PLAN.json. Follow docs/UPSTREAM_SYNC.md. Run python tools/cloud_build.py checkout in a fresh checkout. cx-build is a detached, generated tree with EFP already staged. Inspect existing changes before replacing any generated folder. Never discard unexported edits.
- For runtime edits, read CX architecture, build, coding and testing guidance. Stage intended changes in cx-build and review the full staged diff. Regenerate the patch using Git's --output option, update its SHA-256 and applied tree in the plan, then verify a clean reconstruction. Never commit the full CX checkout.

## Gameplay and engineering

- Target native Windows x64 NWN:EE local single-player, Alloy and Driving camera. Preserve normal CX with EFP disabled or ineligible. Keep dedicated servers and multiplayer outside the gameplay scope.
- Preserve animated eye height across races, equipment and combat. Prevent head or torso intrusion, wall penetration, forced camera retreat, jitter and double jump lift. Check slopes, stairs, corners and transitions.
- Preserve mouse and touchpad steering, Alt cursor release without running, Shift run without quickbar changes, A/D strafe and one Space jump per press with momentum and landing. Respect chat, dialogue, menus, pause and focus changes.
- Prefer Rust for new logic. Limit managed changes to necessary bridges, existing managed systems and checks. Use typed views and approved hook chains. Verify engine layouts and ABI against the target executable for relevant changes. Respect ownership, callback lifetimes, teardown and hot-path allocation constraints.
- Compare regressions against the approved source. Change one subsystem at a time. Preserve character-specific movement and embedded-host wall contact as open comparisons until evidence establishes parity. Never transplant old offsets blindly.

## Verification and release

- Follow docs/CLOUD_RELEASES.md and .github/workflows/efp-windows.yml. For build or packaging changes run python tools/tests/test_cloud_package.py normally and with python -O, plus tools/tests/Test-Install-EFP.ps1 against disposable fixtures.
- For gameplay changes run relevant Rust and managed checks, release-mode checks and native Windows CI. Follow the run through completion and inspect failures. Documentation-only changes need no runtime rebuild.
- Verify the distribution commit, official source and applied tree, archive inventory, x64 DLLs, manifest and SHA-256 values before delivery. Preserve matching rollback packages. Report any untested steps. A green build does not establish gameplay acceptance.
- Never install, launch a test, replace settings or restore a save without owner direction. Close NWN before changing runtime files. Verify the executable and installed DLLs, preserve all five DLLs, configuration, affected overrides and relevant saves privately, and verify backup hashes before any switch. Restore selectively and rehash.
- Keep personal paths, credentials, configs, saves, private logs, binaries, audit material and decompiled code outside Git. Never bypass security controls. Keep publication on hold pending security clearance and explicit owner approval.
- Compare builds on the same save, character, equipment, route and settings. Capture the matching cx.log and configuration privately. Record expected and actual behavior, input sequence, frame rate and build identity.

## End each checkpoint

Update HANDOFF.md and applicable live records, including STATUS.md, README.md, CHANGELOG.md and testing records as appropriate. Record the last completed action, exact build identity, evidence, blockers, rollback and one next action. Explain results plainly. Separate source inspection, compilation, installation and observed gameplay. Keep evolving status in the handoff rather than duplicating it here.
