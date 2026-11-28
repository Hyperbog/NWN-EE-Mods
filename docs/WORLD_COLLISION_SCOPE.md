# World collision integrity — separate mod endeavor

Status: owner-directed scope separation, READ/OBSERVED. No runtime implementation, separate repository, package or final name approved. Current EFP installed baseline M11-CX0143, CX d9461489f66a81c785a257f689b2495e8d0ebbb3, distribution build a557fac341227509c4306b27a000b65f15fcf715. [Evidence](testing/RESULTS/2026-11-28-M11-CX0143-world-clipping.md).

## Product requirements

- Solid walls, floors, ceilings, closed doors and intended solid objects must resist unintended actor/view penetration, including while stationary after contact. Open doors and designed traversal remain available. Distinguish collision hulls from mouse-picking hitboxes and render meshes; do not globally mark materials or objects solid.
- Preserve native movement, pathfinding, animation, legitimate doors/steps/slopes, nonblocking remains and decorative geometry, module/server authority, and performance. No camera pushback, independent eye correction or artificial camera retreat. Preserve continuous EFP animated eye.
- Investigate whether general engine collision is deficient independently of EFP, or whether EFP exposes an otherwise hidden eye/render issue. A separate collision endeavor does not prove a general engine defect or authorize a new motor, global hitbox enlargement, asset rewrite, or camera rewrite.

## Initial work, diagnose first

Preserve current installed EFP baseline. Next checkpoint: read-only collision feasibility and reproducibility review, separate from EFP camera code. At the same wall, reproduce ordinary walking contact, release all movement input and turn while stationary; compare third-person actor placement and first-person view, then back away if safe. Record exact area/wall, timestamp, whether mode switch clears the symptom, and recovery. Correlate actor root, desired position, animated eye and world geometry on the same tick/frame; audit native TestDirectLine, StepGuard, Alloy HitTest and collision/asset boundaries. Determine whether collision, animated-eye envelope or rendering is at fault before any runtime edit. Separate mod architecture/repo/package name and implementation remain unapproved. Group A wall acceptance blocked by observed visual defect; other cases remain unreported. Resume existing regression groups after triage.

Read pinned StepGuardService (native movement preflight and guard), Alloy HitTest (surface/part queries), existing RayCollisionWorld (approximate multi-ray, not proven active), camera eye pose and native movement/door state. Identify the exact authority and whether a shared collision utility can reuse current code. Consider a dedicated helper only if necessary; do not add a parallel controller. If world rendering rather than collision is at fault, route the defect appropriately. A separate repository or independently loadable mod is a later architecture decision; CX integration and multiplayer authority require verification.

## Proposed acceptance

Demonstrate no unintended see-through or traversal of designated solid surfaces during walking/running, stationary turns, corner contact, jumps and door transitions, with immediate escape and no jitter or camera retreat. Verify varied character sizes, native third-person behavior, open/closed doors, valid passages, stairs/slopes, placeables, NPCs, combat and equipment; verify performance and client/server behavior where applicable. Record PASS/FAIL/NOT TESTED, exact builds and rollback. Keep EFP issues open until accepted; do not assume all clipping can be universally removed from every custom asset. No test pass inferred.
