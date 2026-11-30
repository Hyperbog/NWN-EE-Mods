# WCS-3A — approved single-player host prototype preflight

The Windows export was received and analyzed. The [embedded host audit](2026-11-30-WCS-3A-embedded-host.md) records the current checkpoint.

The owner approved the Peninsula single-player host prototype. The clearance rule passed off-game fixtures. The exact embedded host is the remaining dependency before the runtime implementation can be bound and tested. [Windows collection instructions](../WCS_EMBEDDED_HOST_TRACE.md)

## What the Windows server reference proves

Read the official dedicated Windows x64 NWN:EE `8193.37-17` executable. Its SHA-256 is `98951511ae7d06a251355f12d4f3e4b96269a2414fa3058e641afd70098690f6`. The addresses below describe this reference executable.

| Path | Dedicated RVA and observed behavior |
| --- | --- |
| Initial candidates | `AIActionDrive+0xd95`, RVA `0x34d315`, calls `TestDirectLine`. Success selects the full endpoint. `0x34d407` tests shortened candidates and can commit a shorter result. |
| Alternative paths | Calls at `0x34d68a`, `0x34d70e`, `0x34d93b` test alternatives after shortened candidates fail. Those alternatives can enter the same waypoint allocation at `0x34d95d`. A final refusal reaches native path termination at `0x34da75`. |
| Position recovery before a line query | `0x34d0fc` calls exported `CNWSArea::ComputeSafeLocation` at `0x2fe4e0`. A successful result is immediately used by `CNWSObject::SetPosition` from `0x34d12a`, before the first candidate line query. Audit the embedded precondition and the recovered XYZ. A candidate-only veto can leave an earlier reposition unprotected. |
| Active leg | The action can jump from `0x34cdef` to `0x34db48` and advance the active path through `DriveUpdateLocation` at `0x34dbd7` without building another leg. `DriveUpdateLocation` computes height and calls the same native `SetPosition` through a separate site at `0x368612`. |
| Authority and local prediction | Ordinary DriveControl carries start coordinates and intent. The host constructs its own path. The exact Windows client `DrivePlayer` calls the native local prediction routine at `0x7fdeb0`. [Prior path audit](2026-11-29-WCS-3A-native-path-authority.md) |

A blanket `TestDirectLine` or `SetPosition` interception would affect unrelated engine operations. The host should apply clearance only to the identified local player's native grounded drive action. Verify every candidate that can reach commit and prove how an existing active leg is handled before the prototype is armed. If the scoped recovery would violate the same rule, handle its result at the recovery seam with native action and return semantics. An eligible player already overlapping the support band must be able to leave. Keep native world and creature collision queries authoritative, including their refusals.

The source change adds a pure predicate under the existing preview compile flag. It adds no runtime call site. For the attested `Line131` face at Y44, use 0.51 m support and the finite interior X140.51 through X142.71. The predicate checks the authoritative actual position and the native path origin. Both origins must be in the established trial neighborhood. The destination must have finite coordinates and be within 0.02 m of the measured floor at Z4.20. The minimum legal Y is the lesser of 44.51 and actual Y. A segment that goes farther inward is refused when it crosses this limit within the finite interior. Checking the native start as well as actual catches mismatched starts while permitting idle and outward motion for an already overlapping actor. Native floor and geometry attestation is an integration requirement. The XYZ test alone cannot certify a floor or a route. [CX source and regression fixtures](https://github.com/Hyperbog/cx/commit/20018cce4532e2350719a67cc2ccd2a625d1b139)

## Verification

- The CX contact, finite-wall and clearance self-checks passed in the .NET 10 Release harness. Added cases cover full and shortened goals, exact threshold and one float below it, existing overlap, no-op, tangent and outward progress, stale starts, finite span, other floors and invalid coordinates.
- The managed Windows x64 Release build passed with `CXContactCapture=true` and `CXClearancePreview=true`. The build reported 139 warnings and zero errors.
- Distribution regression fixtures passed 39 contact checks and 33 finite-world checks.
- PowerShell 7.6.8 collected the pinned dedicated Windows reference successfully. Export RVAs matched independent PE inspection and the ZIP windows matched the executable bytes. The `AIActionDrive` window includes its last return. An unrecognized executable hash was rejected. A locally modified reference fixture confirmed that a missing named export is recorded in the manifest. Windows PowerShell and the exact embedded game still need execution on the owner's PC.
- Production is selected by the existing M11-CX0143 rev5 pin to `d9461489f66a81c785a257f689b2495e8d0ebbb3`. This work did not produce or install a runtime review DLL.

## Next integration and gameplay gates

1. Verify the embedded ABI and relevant native call graph using the exact client export. Confirm the local walk command and the authoritative actor, area and action, including the single-player session boundary. Bind the actual embedded code bytes and caller identities before considering an active DLL.
2. Verify that both prediction and authority obtain the same finite wall and floor identity using current data. Only pass immutable by-value scope metadata across threads. Keep equipment reach separate from the observed body-support measurement. Test candidate shortening, native refusal, early recovery, existing leg, abort and lifecycle exit independently. If a relevant relocation route remains unverified, leave the prototype disarmed.
3. For the approved original save, require a held Forward approach to settle without new penetration at the test facade, and require both client predicted and host authoritative positions to respect the same clearance. Use same-frame boot/torso, eye and near-plane measurements to verify no world exposure. Repeat release, look down, Back, both tangents and diagonal departures. Confirm native combat/root and skeletal composition, mouse input, jumps, first-person camera, mode changes, doors, NPC collision and movement elsewhere. Review the separately built trial and record runtime evidence before considering the production pin.
