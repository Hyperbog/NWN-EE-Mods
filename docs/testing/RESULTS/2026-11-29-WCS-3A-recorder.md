# WCS-3A — contact and retreat recorder

CX source dbae956b8924fea1534c965a6e294876d219f040, tree d4dc61521f6a713ceb0b997f5d7505a7926306a5. The code is compiled only with CXContactCapture=true. It observes existing StepGuard/native query calls and the existing key-release event. Capture is scoped to the resolved player and the Peninsula area. The recorder checks the current player and area pointers during capture. This does not attest the effective asset, surface placement or an authoritative player object ID.

## Capture behavior

The 12-second window preserves whole native call scopes. Independent capacities reserve 768 rows for recent approach, 768 for the first contact, 768 for recent held contact, 768 for release, and 1,024 for escape. Contact selection looks for a refused inward first probe or a rollback near the save-derived edge. Escape selection uses an outward request. These are diagnostic selection rules and do not establish whether that wall blocked movement. A release can occur before outward input, and an outward request can arrive with the inward key still held. Each is timestamped separately.

The recorder omits whole scopes to enforce the row budget. It reports omitted and rejected row counts separately and excludes any scope crossing the deadline. The CLI reports captured results for individually valid scopes after confirming counts, framing and identity. It continues to return UNKNOWN for incomplete history. Production M11-CX0143 rev5 is pinned to d9461489 and the recorder build uses the existing Windows compile-only workflow.

## Verification

- Windows-targeted managed Release build with CXContactCapture=true completed with 139 warnings and zero errors. The managed build with the flag off also compiled with zero errors and lacked the contact-window log marker. The linked standalone recorder self-check passed. It verifies whole-scope ring eviction, reserve exhaustion, independent release and escape, rejecting an incomplete scope and direct reversal.
- Replayed all retained raw scopes in cx.3.log (666) and cx.2.log (289) through the compiled recorder policy. The first run selected a real contact near the façade. The second prefix ended before that area of contact, so its contact fixture was explicit. Both replays rejected the truncated last scope from the old capture. A synthetic held/release/escape tail tested retention under load, using the first launch's recorded reverse timing and 27.6 cm displacement. The replay does not reproduce native verdicts from the missing callbacks. Outputs contained 2,365 and 1,534 chronological records, respectively. Both retained the release and reverse fixtures.
- The distribution analyzer passed 37 contact fixtures through the function and CLI entry points, along with 33 geometry fixtures. Both earlier raw logs still return incomplete_capture with exit 2.
- The hosted Windows NativeAOT compile and its off-game observer checks both passed. The build script skipped game executable symbol checks on the runner. [Compile-only run](https://github.com/Hyperbog/cx/actions/runs/46233066865).

## Next measurement

The remaining integration is the same-frame finite-face observation. Track the actual selected wall face and draw state and compare it to final posed bare and equipped feet, torso, eye and near quad in the same world frame. The recorder patch addresses dropped movement context. Those additional measurements still require a separate read-only observer review before a physical correction or in-game acceptance. No local install or additional upload is needed at this checkpoint.
