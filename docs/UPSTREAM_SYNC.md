# Updating EFP and official CX

Use only Hyperbog/NWN-EE-Mods main for development. The only CX source remote is [nwncxee/cx](https://github.com/nwncxee/cx). [BUILD_PLAN.json](../src/first-person/BUILD_PLAN.json) fixes the release tag, commit, base tree, patch checksum and resulting tree. No fork, moving HEAD or alternate build branch is required.

## Change EFP

1. Run `python tools/cloud_build.py checkout` in a fresh main checkout. The ignored cx-build directory is detached at the official release. EFP changes are staged there. Keep the distribution checkout on main.
2. Edit the prepared files and explicitly stage the intended changes inside cx-build. Inspect `git -C cx-build diff --cached --stat` and `git -C cx-build diff --cached --check`. Exclude generated artifacts, private data, CI files and submodule changes.
3. From the distribution root run `git -C cx-build diff --cached --binary --full-index --output=../src/first-person/efp.patch HEAD`. Record the SHA-256 of the patch as efp_patch_sha256 and the result of `git -C cx-build write-tree` as efp_tree. Use Git's output option to preserve the patch bytes in Windows PowerShell.
4. Verify from a fresh working directory. Review the patch and plan together, commit to main and check [Windows CI](CLOUD_RELEASES.md). Keep gameplay acceptance separate from build status.

## Change the official release

Review a specific official release and the changes to dependencies, engine compatibility, camera ownership, rendering and build requirements first. In a disposable official checkout verify its tag, peeled commit and tree. Reapply only the reviewed EFP changes and resolve incompatibilities deliberately. Regenerate the patch, update all plan identities and notices and repeat the clean verification. Never merge the CX repository into this repository's root. The [older synchronization notes](https://github.com/Hyperbog/NWN-EE-Mods/blob/0b3034d3ff83e65f382218994676b1d25a0ce54a/docs/UPSTREAM_SYNC.md) are historical.
