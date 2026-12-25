---
title: Service compatibility
description: Versioning and compatibility policy for remote StreamShare services.
---

# Service compatibility

StreamShare 4 for Android TV, phones and tablets uses service protocol **1**. Keep `protocolVersion` set to `1` when updating a compatible service. Application versions such as `4.0.0-tv` and `4.0.0-mobile` belong to a separate version scheme.

The `@streamshare/service` package records the following baseline in `compatibility.json`. The numeric application range describes earlier tests. Newer matrices also list the current Android versions in `application.targets.tv` and `application.targets.mobile`. If these fields are absent, use the versions above. Check protocol support independently of the application version.

| Component | Minimum | Latest tested |
| --- | --- | --- |
| Service protocol | 1 | 1 |
| `@streamshare/service` | 1.0.2 | 1.0.3 |
| Earlier application tests | 3.13.0 | 3.13.1 |

Use `@streamshare/service` 1.0.3 or later to validate [special episodes](./guides/results-and-playback.md) in season zero. Version 1.0.2 rejects season zero. Episode numbering still starts at one. Keep the same protocol version and check whether older clients can accept specials before including them.

Protocol v1 requires `protocolVersion`, endpoint `kind`, and semantic parameter `role` values for every behavior the application supplies automatically. Pagination uses `totalPages`; no pre-release alias is accepted.

## Current feature readiness

| Capability | Status |
| --- | --- |
| Manifest discovery and runtime validation | Tested |
| Search, exact TMDB lookup, filtering, and sorting | Tested when the corresponding parameter roles are declared |
| Browse endpoints and folder, series, or season navigation | Tested |
| Recent-content endpoint | Tested |
| Playback variants and relative URLs | Tested |
| Basic authentication | Sign in again after transferring a service address |
| API-key authentication | Verify the restored address before entering an API key |
| Device-code authentication | Device authorization and token renewal. Authorize the new device after a transfer. |
| Response `additionalParams` | Validated by the protocol but not currently presented as an interactive follow-up form |

Do not make a production service depend on a capability marked pre-release or not production-ready.
