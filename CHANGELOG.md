# Changelog

## 0.4.0 - 2026-12-23

- Verify compatibility with Kujo 1.11.0 and run CI against the checksum-verified release.
- Added explicit restartable backup/migration with exact-byte conflict checks, progress receipts and no-delete quarantine.
- Added operator recovery drills and interruption coverage before atomic restore publication.
- Added a bounded native SRT/WebVTT conversion and transcript extraction adapter.
- Added weekly codec/recovery rehearsals, installed-package SPDX evidence, skewed-state measurement and trust-freshness guidance.

## 0.3.0 - 2026-09-22

- Added explicit RSA public-key verification with active/retired/revoked key rotation and downgrade protection, while retaining HMAC and older immutable record compatibility.
- Expanded real media conversion to PNG, JPEG, WebP, WAV, FLAC and MP4 with original CC0 fixtures and codec/round-trip checks.
- Added opt-in local container isolation for decoding, encoding and probing with no network or host mounts, fixed resource limits and fail-closed execution.
- Added explicit 256-shard storage, bounded pagination, exact-byte legacy migration and rebuild without a mutable index.
- Added verified backups and atomic no-replace restore after complete volume loss, preserving signed records and content-addressed media up to 4 GiB per artifact.
- Added confined streaming checksums, bounded directory scans, immutable transaction journals, crash recovery, exact audit reconciliation and aggregate page budgets.
- Documented operating boundaries, trust policies, installation, storage and disaster-recovery procedures. Signed native releases and five-platform published-install checks passed; see the acceptance record for exact evidence and the separate npm authorization follow-up.

- Made dry runs side-effect free and rejected impossible calendar dates and missing CLI values.
- Fixed JSON version output, portable launcher resolution, and incomplete-validation reporting.
- Rejected existing symlinked state/export ancestors and reduced repeated directory checks during listing.
- Added review regressions and clarified capability boundaries with a prioritized September worklist.

- Standardized README badge ordering and repository-local artifact ignores.
- Kept Loop Engineering evidence available locally while removing it from published source.

## 0.2.0 - 2026-08-14

- Preserved validation compatibility with immutable 0.1.0 records while emitting 0.2.0 records.
- Prevented audit-history conflicts from leaving partial records and added clean-retry regression coverage.
- Tightened timestamp, actor, secret-shape, state metadata, managed-directory, pagination, record-size, and artifact-size validation while eliminating duplicate record reads.
- Hardened immutable storage, domain validation, artifact drift checks, security limits, CI, and operational documentation.
- Made unavailable media transforms fail explicitly unless an adapter is named.

## 0.1.0 - 2026-08-14

- Initial Kujo-native release with working local records, validation, contracts, fixtures, and safety boundaries.
