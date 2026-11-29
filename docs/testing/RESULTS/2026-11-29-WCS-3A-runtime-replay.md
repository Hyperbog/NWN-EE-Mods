# WCS-3A — Peninsula observer replay

The supplied ZIP passed CRC verification. It contains the original 2,839,998-byte WCS-2F capture as cx.3.log, SHA-256 eb8fcdb070ac33b003a97d08771003a5f7642068be9a877d95ea020d8209cf12, and a second observer launch as cx.2.log, SHA-256 567038a3007600f2a4f2f6b93cc3518413c0722a47ab090c12690f63e8182e19. Both build banners identify CX 4660ddaff7765d5f91cd122daf5b96abcd883884, and both self-checks report PASS. Each launch was processed separately using the pinned Node CLI without a placement attestation.

| Raw trace observation | cx.3.log, first launch | cx.2.log, second launch |
| --- | ---: | ---: |
| Retained records | 4,096 | 4,096 |
| Dropped records | 5,582 | 5,702 |
| Retained span from arming | 2.1144169 s | 0.9878753 s |
| Keyboard preflight clear / refused | 408 / 372 | 549 / 2,105 |
| Desired-step clear / refused | 320 / 9 | 27 / 117 |
| Actual-step or preparation queries | 0 | 0 |
| Local grounded two-waypoint scopes, server=0 | 84 | 11 |
| Rollbacks on first waypoint, server=1, correction=0 | 9 | 117 |

The CLI returned exit 2 and incomplete_capture for both launches. Both retain sequence numbers 0–4095 and end within an unfinished preflight scope. All 3,907 raw queries use space/radius .30 m, height 2 m and creatures enabled. Every retained local grounded two-waypoint walk ends with an accepted-step marker. The nine and 117 rollbacks occur in other_path scopes. These raw native outcomes are available despite the incomplete capture status. The first run reaches a minimum accepted root Y44.109917. The second run's retained terminal positions only reach Y46.330093, still about 2.33 m from the candidate Y44 edge. The obstacle behind those earlier rollbacks is unidentified. The player field is uint.MaxValue in both headers.

## Recovered reverse input

The ordinary D1/D2 and Fix14C traces extend beyond the retained WCS records. In cx.3.log at 23:51:03.5219066 Eastern, D2 records mask 0→4. CameraDriveService.DriveTraceMask at 4660ddaf identifies bit 4 as Back. D1 brackets that press at (141.950,44.110,4.200) and its release at (141.950,44.386,4.200), about 138 ms apart. Fix14C records the first step from Y44.110 to 44.122 about 0.15 ms after the key-change line, and D1 followups show continued +Y displacement. This confirms an approximately 27.6 cm retreat at this approach. It supersedes the earlier missing-reverse finding for the overall session. The native observer buffer ended before the reverse sequence began.

## Eye versus root at release

| Launch | Final solved eye from C3C | Release root from D1 | Time between lines |
| --- | --- | --- | ---: |
| First, cx.3.log lines 10692/10698 | (141.95,43.99,5.94) | (141.940,44.120,4.200) | 5.8045 ms |
| Second, cx.2.log lines 5072/5078 | (141.62,43.95,5.93) | (141.611,44.108,4.200) | 5.4129 ms |

Relative to the **save-derived** Y44 plane, these show a root approximately 11–12 cm toward the walkable side and an eye approximately 1–5 cm beyond the plane. The timestamps are adjacent and carry no common rendered frame ID. The walkmesh edge is at foot height. Neither log attests the finite facade triangle at eye height or whether it was drawn. The WCS-2B base-asset survey located plaster at about Y44 at nearby sampled positions and heights, with a second layer ~1 cm inward. That supports prioritizing a clearance measurement, with effective runtime assets and exact triangle overlap still unverified.

The C3C source passes the solved eye into UniversalEyeClearance and then places it on the world camera. In Driving mode the caller passes a zero wall-correction vector. The C3C wall=0.000 reads that vector's length, and trusted=1 means the render-only core correction was validated. These fields are independent of wall intersection. Model shift in the nearby combat summary is also a different quantity from native movement. The two screenshots verify visible exposure and rendered overlap, while physical penetration depth for the feet, torso and weapons remains unmeasured.

## Next diagnostic checkpoint

Use these captures as the offline replay fixtures for the observer. Prepare a contact-triggered recorder with a rolling lead-in, separate reserved space for held contact and release/escape, and scope-level commits to prevent partial scopes at the cutoff. Under replay it must survive both observed query bursts, retain the Back request and resulting displacement when present, and explicitly report drops and identity changes. Reuse existing native calls. Gate runtime observation on verified live player, area and placed asset identity. Pair the release data with the final composed foot/torso/weapon and eye positions, near quad, finite wall face and its actual draw state on the same frame. Read-only diagnostic review comes before behavior approval. The supplied ZIP, save and screenshots complete the existing evidence request.

The 30 contact and 33 geometry fixtures pass. No zero-radius queries were observed in these two retained slices. This checkpoint is runtime evidence review.
