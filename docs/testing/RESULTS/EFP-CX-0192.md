# CX v0.19.2 compatibility review

**Decision** — Keep Revision 21 on [official CX v0.19.1](https://github.com/nwncxee/cx/tree/efe18f7a5d2a11bf99b9db765f6d7d1ed532223f). Plan a separate port to [v0.19.2](https://github.com/nwncxee/cx/releases/tag/v0.19.2), commit 8f0b820aafce89215f8ebf2324f16468097763f0, tree acf7375e495dbb2ce6da320d3b9b4ea4f96f28fe. The newer tag was reviewed in isolation. No native EFP package was built or installed on that tag.

The [official source comparison](https://github.com/nwncxee/cx/compare/v0.19.1...v0.19.2) changes 707 files. Sixteen overlap the Revision 20 EFP patch. A direct patch check against a clean index of the new tag failed in three files.

| Area | Evidence and required port checks |
| --- | --- |
| Animation | DbAnim.cs and DbAnim.Behavior.cs conflict. Transform marks, attachment tracking and pose evaluation changed. Reconcile EFP's local body shift and turn correction with the new transform ownership. Check idle turns, dual weapons, combat and first-person head clearance. |
| Camera settings | CameraKnobs.cs conflicts with the setup ladder and photo settings. Retain EFP's independent local profile, mod visibility and Driving fallback. Check fresh configs and saved values. |
| Input | The hotkey initialization bridge gained a frame registry argument. Update both sides of the managed and Rust interface together. Exercise Shift, Space, Alt, chat and menu handling. |
| Picking and rendering | HitTest, SceneFeed, pose service, highlighting, and the scene and drawing passes also overlap. Review identity and attachment lifetimes. Check native picking, cursor release, doors, outlines and camera transitions. |
| Build | No direct changes to the native Windows build script, Rust lockfile or submodule pointers in the tag comparison. Recheck all pins, installer fixtures, ABI checks and the native Windows package after porting. |

## Revision 21 compatibility experiment

The final Revision 21 patch still failed the same three direct application checks. A three-way trial in a temporary index reconciled both animation files textually. The remaining conflict combined the new setup ladder on normal camera modes with the local EFP master switch. An isolated managed compile with that conflict resolved reported nine errors in DbAnim.PoseLayer.cs. The eye sampler still reads _composeAt, Stale, SceneDb.PartPoseClock, _partPoseComposed and _anchor. A textual merge of the other files cannot restore those guarantees.

Review the new DbXform.Native.cs and Rust transform owner for current pose generation, part freshness and attachment identity. Validate that a modular head still belongs to the followed body at the current pose before sampling. Keep guards against stale or unrelated attachments. Test transitions, fast turns, dismounts and equipment changes. The temporary comparison did not alter the v0.19.1 checkout or the installed runtime.

Reconcile against the official tag in a separate main-only checkpoint. Regenerate the patch, verify from a clean index and run the same-save checklist before proposing installation. Do not overlay stock CX DLLs on the EFP runtime.
