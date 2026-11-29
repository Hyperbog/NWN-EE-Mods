# WCS-3A — first live same-frame capture

**Observed on November 29, 2026.** Native movement stopped on the walkable side of the measured Peninsula facade. The world camera's near plane passed through it during the approach, and then the final eye passed through it too. The screenshot shows persistent first-person exposure and visible boot and equipment overlap. The screenshot carries no rendered frame ID. This trace establishes a view-clearance failure and leaves posed body clearance unmeasured.

## Evidence and identity

- The uploaded 2,114,244-byte cx.log hashes to 86284401a3607127cbde13a4e6c650bca2af924e1210ee3b3a7c103155a7a810. Line 1 identifies 83a03a11cafff6affd2a691c089193c1ff40e1c4. Line 3127 records the contact observer self-check passing.
- The supplied save ZIP passed CRC checks and hashes to dec83f6261b4d9a11624116c493c02d25691e6713de6ad3397496e8653d4edb1, identical to the previous save. The client log records Chapter One loading from 000017 - Wall Collision Test at 17:19:01 Eastern. The new CX log includes the startup banner, facade descriptions, frame samples and complete recorder framing. No more rotations are needed for this analysis.
- Lines 5365–5369 identify five live triangles of tcn01_c02_01 / Line131, scene 12, owner 3146121, part 26086, at Y=44 with normal +Y. The verified surface is the render facade in this launch. Identity of the native blocker and runtime movement hull remains a separate question.

## Same-frame results

Distances in metres from the finite live facade. Positive denotes the traversable side. Elapsed time is from recorder arming. The camera and all triangle descriptions share the relevant scene and part identities.

| Frame and cx.log line | Elapsed | Actor root / desired | Final draw eye | Covered near range | Native guard or input evidence |
| --- | ---: | --- | ---: | --- | --- |
| 2123, 5403 | 3.734 s | +0.2724 / +0.2724 | +0.1673 | +0.0573 to +0.0781 | Approach with forward input |
| 2129, 5413 | 3.770 s | +0.2005 / +0.2005 | +0.0835 | −0.0264 to −0.0056 | Scope 519 accepted the desired step on this frame, lines 6854–6855. First sampled adverse near result. |
| 2135, 5417 | 3.808 s | +0.1249 / +0.1249 | −0.0048 | −0.1148 to −0.0939 | Scope 532 accepted the desired step on this frame, lines 6962–6963. First sampled eye crossing. |
| 2141, 5423 | 3.844 s | +0.1130 / +0.1130 | −0.0185 | −0.1284 to −0.1076 | At held contact. Earlier frame 2137 has desired-step refusal and rollback, lines 6996–6997. |
| 2212, 5511 | 4.286 s | +0.1130 / +0.1130 | −0.0159 | −0.1258 to −0.1050 | First sampled frame after release. The key release is at lines 5496–5499, 4.257 s. |
| 2535, 5875 | 6.309 s | +0.1100 / +0.1100 | −0.0160 | −0.1398 to −0.0636 | Deepest sampled near minimum. |
| 3197, 6026 | 10.257 s | +0.1100 / +0.1100 | −0.0540 | −0.1341 to −0.0159 | Deepest sampled eye crossing. |

Across 239 samples the minimum root and desired clearances were both +0.1100 m. There were 227 negative draw-eye clearances, and 228 frames with a negative covered near minimum. Of those, 178 had fully negative covered extrema and 50 had extrema on both sides. Old separated camera/root samples no longer carry the causal weight. This result measures actual same-frame view clearance. A smaller near plane alone could only address the interval when the eye is still in front. Keep camera retreat out of the collision work.

## Native contact and escape

The CLI returned exit 2, incomplete_capture. Header/footer agree on 1,909 kept rows, with 2,142 intentional omissions, zero rejected rows and no reported identity change. All selected scopes pass shape checks. There are 147 allowed preflights, 77 accepted walks, one no-post-step-query scope and 44 rollbacks. The 44 rollbacks all originate at Y44.112995 in other_path, one waypoint, server=1, correction=0. The 736 query records use .30 space/radius, 2 m height and creatures enabled. This measures the arguments and the guard's decision. It does not establish shape or blocker identity.

The recorder reports contact at 3.775 s and release at 4.257 s. Escape is zero because Back was pressed at 18.406 s, after the 12-second recorder window. The ordinary D1/D2 traces do cover it. Lines 8219–8225 show Back and a +0.110 m root movement in 53 ms. Line 8260 places the root at Y45.536 on Back release, up from 44.110 over 711 ms. This approach allowed about 1.426 m of retreat. These timings do not generalize to corners or other authorities.

## Why body coverage was absent

All 239 samples report staged_only with alpha 1 and dissolve 0, zero sampled vertex references and zero sampled body parts. This does not establish that the wall or body was absent from the world draw. The log brings Vulkan screen-space reflections live at line 4448. In the exact observer source, VkPasses chooses ColourRefl for the reflected G-buffer. The observer's target gate in VkBatch accepts Colour, Forward, Oit and ForwardDepth and omits ColourRefl. The staged scan and the view projection occur separately. This source omission explains how the log can retain wall geometry and near measurements while recording no draw commands or body witnesses.

Extend the diagnostic gate to ColourRefl. Take the next measurement through the same settings and save so the render pose remains comparable. The open decision is whether a repeatable boot or torso witness establishes a physical body-support shortfall against a verified solid feature. A valid equipment witness by itself should be treated as animation reach. If covered core remains clear, advance view/render investigation for owner approval. If core overhang is confirmed, first establish the native solid hull and an existing local input integration that preserves all authority boundaries. No global clearance, mesh, FOV or camera-retreat change follows from this sample.

## Observer correction

[CX fbcf48a2](https://github.com/Hyperbog/cx/commit/fbcf48a2de70623453459d55bb0d5bfceb810543), tree 8885aa55493b00537c47e3104906b168b597c34f, adds ColourRefl to the existing post-issue observer gate inside CX_CONTACT_CAPTURE. The source delta from the prior observer is one line. Windows-targeted managed compilation passed with capture enabled and disabled, with 139 warnings and zero errors in each build. The disabled assembly lacks the frame marker. The linked contact and finite-face self-checks passed. [Pinned Windows review build](https://github.com/Hyperbog/cx/actions/runs/46317465520).

The Windows NativeAOT package job 141517543095 passed, including x64 PE and all four companion SHA-256 checks. Downloaded artifact 15332597142 through the GitHub connector and independently verified the 15,022,540-byte ZIP, all four root entries, ZIP CRC, manifest source/tree and observer flag, checksum list, x64 PE32+ header and the three observer markers. The ZIP SHA-256 is 664df0282dc9a35a7d0ec5da3bdb87c77faca365a212ae46a15fb9c92f2ee269. The 34,109,952-byte DLL SHA-256 is a28e33ba704809cc43465b997d3da3376b3919384874d34bb0e36b8626c913cb. CI skipped game executable symbol checks. Review installation and live posed geometry remain pending. [Controlled follow-up capture](../WCS_FRAME_REFLECTION_REVIEW.md)
