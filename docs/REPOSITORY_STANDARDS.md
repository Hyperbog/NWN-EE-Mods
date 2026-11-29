# Repository standards

**Documentation and handoff gate (owner requirement, 2026-11-28):** Every task/checkpoint, including incomplete or blocked work, must update the applicable live documentation and root [HANDOFF.md](../HANDOFF.md) before proceeding or ending the session. Maintain STATUS as the evidence record, BUILD_PLAN as the exact source pin, README as the current entry point, CHANGELOG as the change history, and the issue/checklist/results/feature/release records as applicable. Record the last completed action, exact source and distribution build identities, evidence level, outstanding checks, decisions, scope, rollback and the single next action. Do not wait for a chat limit or a final release. Never promote untested work; if writes are blocked, disclose the blocker and provide a copyable handoff. New chats and Codex must read the handoff, STATUS, BUILD_PLAN and current main refs before changing anything. A task is not done until these records are synchronized; documentation-only changes do not require a new runtime build.

[PROJECT_BRIEF.md](PROJECT_BRIEF.md) defines the working agreement; [STATUS.md](../STATUS.md) tracks current evidence. Product owner override (2026-11-26): develop and commit directly on main. No required work branches or pull requests. Use Conventional Commits, one concern per commit, issue references and CI evidence. Never force-push main. This overrides conflicting branching/merge requirements in the preserved original brief.

## Release security (owner scope correction, 2026-11-28)

Dedicated Windows VM work cancelled. Security investigations must not block source development or normal compile checks. Retain prior detection and verification evidence; no unresolved flagged public release or bypass of security controls. See live HANDOFF for active EFP work.

Antivirus compatibility is a release-quality requirement. See [RELEASE_SECURITY.md](RELEASE_SECURITY.md) for proposed implementation and acceptance; do not promote a detection-blocked artifact or require users to disable protections. SEC-0 verified the original artifact and inspected embedded signature tables; see [audit](testing/RESULTS/2026-11-28-SEC-0.md). SEC-1A synthetic evidence checks passed; actual runner capability blocked (inactive protection, two configured exclusions, stale intelligence). Publication held; exact-package gate, qualified scanner, vendor clearance and signing credentials remain outstanding. SEC-1B proposes a clean independent Windows VM, not a persistent self-hosted runner for a public repository; [readiness procedure](testing/SEC1_WINDOWS_ENVIRONMENT.md). See [SEC-1](testing/RESULTS/2026-11-28-SEC-1.md).

## Label registry

| Label | Meaning | Proposed color |
| --- | --- | --- |
| bug | Observed defect | d73a4a |
| feature | Feature request | a2eeef |
| regression | Previously accepted behavior deteriorated | b60205 |
| docs | Documentation | 0075ca |
| build/ci | Build or CI concern | 1d76db |
| needs-repro | Missing reproducible evidence | fbca04 |
| blocked | External dependency or prerequisite | 5319e7 |
| P0 | Breaks game or installation | b60205 |
| P1 | Significant release-blocking gameplay concern | d93f0b |
| P2 | Lower-priority concern | 0e8a16 |

Use the existing GitHub enhancement label as a temporary alias for feature until the requested labels exist; then switch the feature template. READ: GitHub returned bug and P1 labels for each issue #2–#6 (priorities provisional for #5–#6). P1 was created with GitHub's default color rather than the proposed color. Do not infer regression solely from a reported symptom.

## Repository owner settings (pending)

- Description: Enhanced First Person for Neverwinter Nights: Enhanced Edition, built on NWNCX:EE.
- Topics: neverwinter-nights, nwn-ee, nwncx, first-person, game-mod, csharp.
- Main is intentionally unprotected at the owner's direction. Do not enable mandatory PR rules. Review each diff, check the main head before a non-force update, and do not overwrite a baseline or publish a gameplay-approved release without evidence. Optional PR CI remains available.
- Project board columns: Backlog, Ready, In progress, In test (user), Done. Milestones are release targets, not evidence of success.
- GitHub Actions dependencies are proposed weekly by Dependabot; review SHA pins and CI before merging.
- Follow [upstream synchronization](UPSTREAM_SYNC.md) for reviewed integrations into source main; keep fork Actions disabled and preserve exact distribution pins and historical tags.
- Do not rewrite historical source or normalize files wholesale. Review source and tree diffs before changing a distribution pin; legacy reconstruction is retained only at the immutable recovery checkpoint.
- License and notice files cover EFP and NWNCX; review third-party dependency notices before a broadly distributed release.

These settings are a checklist, not a claim that branch protection, topics, labels or the project board are already configured. The available connector supports issue label application; repository-wide label creation/editing, description/topics, board and branch protection actions are not exposed. Mandatory branch protection is intentionally not part of the revised policy. Runtime/build changes still require successful CI before acceptance.
