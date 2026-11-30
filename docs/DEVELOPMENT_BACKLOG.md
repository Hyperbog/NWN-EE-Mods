# Development backlog — issue consolidation

Owner requested a clean issue tracker before continuing WCS. Historical tickets retain their original discussion and evidence. Administrative closure is not a claim of resolution; reopen or create a narrowly scoped issue if needed. Current production candidate M11-CX0143, source d9461489; diagnostic source main 1647b75e. WCS first-person only; no camera/keyhole changes.

| Historical issue | Subject | Workstream | Outstanding acceptance |
| --- | --- | --- | --- |
| [#2](https://github.com/Hyperbog/NWN-EE-Mods/issues/2) | Angled-wall trapping | WCS | Scenarios 06–07; repeated contact, release, turn away, immediate escape without penetration or camera retreat. No accepted fix. |
| [#3](https://github.com/Hyperbog/NWN-EE-Mods/issues/3) | Diagonal obstacle movement | WCS | Scenario 08; request unobstructed axis after blocked diagonal; preserve native movement. Automatic sliding not required. No accepted fix. |
| [#4](https://github.com/Hyperbog/NWN-EE-Mods/issues/4) | Dead NPC/remains obstruction | WCS | Scenario 17; identify actual blocker and intended nonblocking entity, preserve living NPC collision. Unresolved. |
| [#6](https://github.com/Hyperbog/NWN-EE-Mods/issues/6) | NPC landing/vertical trapping | WCS | Scenario 18; distinguish native ground proxy, creature contact and presentation; no arbitrary NPC support. Unresolved. |
| [#5](https://github.com/Hyperbog/NWN-EE-Mods/issues/5) | R3 combat synchronization | Regression acceptance | Scoped melee restoration observed previously; broader scenario 11 variants and current candidate acceptance remain pending. No universal PASS. |
| [#13](https://github.com/Hyperbog/NWN-EE-Mods/issues/13) | Wide FOV/jump framing | Jump regression acceptance | Horizontal FOV conversion accepted in scoped testing, sampled lens stable; residual jump onset/landing motion remains unaccepted. No new camera compensation; review native movement/presentation evidence if reprioritized. |
| [#12](https://github.com/Hyperbog/NWN-EE-Mods/issues/12) | Death/load cursor lifecycle | Deferred | Native death UI clickable; safe load recapture, no stale input; preserve manual release and modal ownership. Not implemented. |
| [#11](https://github.com/Hyperbog/NWN-EE-Mods/issues/11) | Mouse-priority combat target tracking | Deferred feature | Only confirmed native target; immediate manual override, deliberate reacquire and lifecycle safeguards. Not implemented; after #12 if reprioritized. |

## Current priority

The Peninsula replay confirmed unsafe client prediction and revealed that the observer compared tagged and untagged area IDs. The new single-player review build corrects the comparison and applies the 0.51 m clearance to native drive. [Findings and verification](testing/RESULTS/2026-11-30-WCS-3A-host-clearance-candidate.md) · [Windows replay](testing/WCS_HOST_CLEARANCE_REVIEW.md)

The Windows game export confirmed distinct host recovery, path generation and active-leg commits. The WCS-3A review build records those paths and the local prediction for one Peninsula replay. [Embedded host audit](testing/RESULTS/2026-11-30-WCS-3A-embedded-host.md) · [Windows review steps](testing/WCS_EMBEDDED_HOST_REVIEW.md)

The owner approved the WCS-3A single-player host prototype. The clearance rule passed off-game tests. The Windows executable export is needed to verify the native movement and recovery paths before a runtime build. [Checkpoint](testing/RESULTS/2026-11-29-WCS-3A-embedded-host-preflight.md) · [Windows steps](testing/WCS_EMBEDDED_HOST_TRACE.md)

WCS-3A verified that ordinary DriveControl sends the current actor coordinates and movement intent. Client prediction and authoritative path creation have separate destinations. That finding led to the approved single-player host scope. [Native path and proposed scope](testing/RESULTS/2026-11-29-WCS-3A-native-path-authority.md)

WCS-3A verified the native drive message writer. The initial export captured only the opening unwind fragments of the destination-producing routines. The revised read-only collection covers their observed branch targets. [Native export review](testing/RESULTS/2026-11-29-WCS-3A-native-drive-export.md)

The WCS-3A preview blocked Forward at about 0.60 m, and an already-issued native drive then traveled another 0.49 m. The trial failed at the native path handoff. The next step is read-only examination of the drive destination. [Live results](testing/RESULTS/2026-11-29-WCS-3A-clearance-live.md)

The approved WCS-3A Peninsula clearance prototype is built and independently verified. The review now measures the actual native stop, boot and view clearance, and retreat in the original save. [Prototype report](testing/RESULTS/2026-11-29-WCS-3A-clearance-preview.md)

The corrected WCS-3A capture confirms boot, equipment and view overlap with the Peninsula facade while the native actor root stays on the walkable side. A grounded keyboard clearance prototype is proposed for approval. [Outcome and proposal](testing/RESULTS/2026-11-29-WCS-3A-reflection-capture.md)

WCS-3A live capture confirms the near plane and draw eye pass through the Peninsula facade while the actor root stays on the walkable side. Body measurement missed the reflection-enabled draw pass. [Live results](testing/RESULTS/2026-11-29-WCS-3A-first-frame-capture.md)

WCS-3A design review recorded. Next checkpoint is complete, same-frame body and finite-world contact evidence; behavior approval is pending. [Design and regression fixtures](testing/RESULTS/2026-11-29-WCS-3A.md). [WCS-1B report](testing/RESULTS/2026-11-28-WCS-1B.md). Residual NPC contact jitter remains an open WCS acceptance concern (scenario 09). Other checklist scenarios and ShownWhileOn startup self-check triage remain pending as documented; no new test results. Preserve the full [acceptance checklist](testing/CHECKLIST.md), [STATUS](../STATUS.md), historical issue discussions and Codex audit register in #13. CAM-SELECT-0 optional usability task deferred; CBMS proposed later. Release security vendor disposition remains separate, no infrastructure work. No changed release policy.

## Verified closure

Verified issue cleanup: #2, #3, #4, #5, #6, #11, #12, #13 all returned closed/not_planned with individual closure comments; subsequent repository open-issue listing returned 0 issue(s). Administrative archive only, all residual work retained. No new gameplay evidence. WCS-1B subsequently implemented; see current priority.

WCS-3A recovered both observer runs. Recorded retreat worked on the original approach. Same-frame finite facade and body capture is still required before correction approval. [Runtime replay](testing/RESULTS/2026-11-29-WCS-3A-runtime-replay.md).

WCS-3A recorder retains complete contact, release and retreat scopes under load. The next review covers same-frame body, view and finite wall evidence. [Recorder and verification](testing/RESULTS/2026-11-29-WCS-3A-recorder.md).

WCS-3A same-frame observer is prepared for the Peninsula review. Live measurements are pending. [Observer and verification](testing/RESULTS/2026-11-29-WCS-3A-frame-observer.md).

WCS-3A current checkpoint supersedes earlier next-action wording: verified frame diagnostic package; owner capture pending. [Recovery report](testing/RESULTS/2026-11-29-WCS-3A-recovery.md).
