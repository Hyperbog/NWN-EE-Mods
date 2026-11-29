# Release security and Windows compatibility — SEC-0

OBSERVED: owner supplied a new successful SHA-256 read of live version.dll, d5e7355ca919a549b58c7e587db484a5b9c4d5e092a0ccfc51af43f3abcef138, matching exact published d9461489 baseline. File presence and identity re-established at that observation only; recovery method, current security settings, other five runtime hashes, backup availability and Defender disposition not verified. Diagnostic not installed. Owner directs developer-side release compatibility remediation rather than repeated local security troubleshooting. False-positive hypothesis plausible but not established.

READ: pinned CX native/bootstrap_win.c, build-win-native.sh and managed/cx_managed.csproj contain documented native proxy/bootstrap, game hooks and audio integration, NativeAOT and existing product metadata. Distribution .github/workflows/efp-windows.yml compiles, verifies five DLLs and manifest, then publishes; no explicit Authenticode or antivirus acceptance step in that workflow. This identifies a release assurance gap, not the exact trigger or proof every binary is unsigned. Preserve required engine functionality; no changing file contents to defeat detection, security exclusions, or repeated variant testing to find an undetected binary.

## Proposed release acceptance (not implemented)

1. Establish exact threat classification and affected artifact identity; obtain Microsoft developer analysis of incorrectly detected software. Use the published artifact and its source/CI provenance, not recovered quarantine. No claim of vendor clearance until received.
2. Audit exact source, dependency pins, build runner, published manifest and Authenticode status. Preserve native engine functionality; review only actual security/correctness defects. Do not mutate or conceal code for the purpose of escaping detection.
3. Assess trusted publisher signing for distributed binaries and timestamped signatures. Sign before final hashing, packaging and verification; protect private keys; no certificate purchase or account action authorized. Existing GitHub checksum provenance remains. Signing does not establish that software is safe or exempt from detection.
4. Design an ordinary Defender-enabled Windows scan gate for release and diagnostic artifacts with current security intelligence and recorded exact hashes, scan outcome, engine/intelligence versions and manual vendor review on detection. Fail closed on detection or unavailable verification; verify runner support before enabling. No uploads of private code or files without approval. Do not represent a clean scan as proof of absence of malware.
5. After vendor disposition and verified release/rollback, resume exact six-file baseline acceptance and Peninsula capture. All original collision work and source pins preserved.

## References

- [Microsoft developer FAQ](https://learn.microsoft.com/en-us/defender-endpoint/developer-faq)
- [Microsoft file submission](https://www.microsoft.com/en-us/wdsi/filesubmission/)
- [Windows code signing options](https://learn.microsoft.com/windows/apps/package-and-deploy/code-signing-options)
- [Pinned CX project](https://github.com/Hyperbog/cx/blob/1647b75eebac792774d9fe5d8a1d70aa575fa3ed/managed/cx_managed.csproj)
- [Distribution CI](https://github.com/Hyperbog/NWN-EE-Mods/blob/a557fac341227509c4306b27a000b65f15fcf715/.github/workflows/efp-windows.yml)

Current evidence READ/OBSERVED only. No new DLL, CI gate, signing service or vendor ticket created. The next work is developer release-security review, not another installation attempt.
