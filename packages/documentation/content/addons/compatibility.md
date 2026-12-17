---
title: Addon compatibility
description: Compatibility policy for StreamShare addon SDK versions and host applications.
---

# Addon compatibility

An addon declares its compatible StreamShare application range in `manifest.compatibleVersion`. The CLI can check a target version before packaging, and the host rejects installation when that range does not include the running application version.

## Current release-candidate matrix

| SDK | StreamShare application | Android mobile/TV interactive | Android headless | iOS | Web |
| --- | --- | --- | --- | --- | --- |
| `1.0.0` | `^3.13.0` (tested through `3.14.0`) | Supported | Supported on API 26+ | Not implemented | Not implemented |

The machine-readable copy is distributed as `@streamshare/plugin-sdk/compatibility.json`. Until the packages are explicitly published, this remains a tested release candidate rather than a public availability commitment.

Before packaging an addon, run its normal validation command and target only an application range listed in this matrix. The CLI verifies the declared range against the selected application version.

## Android TV permissions

On TV versions that offer per-addon sharing, check `api.runtime.capabilities.lists` before using the playlist API. Only authorized playlists are visible. Treat `locked` as read-only and handle permission changes between calls. A whole-list request may fail when its result exceeds the TV's transfer limit. Background tasks cannot access playlists.

Declaring a playback subscription does not grant access. The viewer must enable event sharing for that addon. Handle missing events and optional payload fields. Playback events omit the playback URL and exclude protected media. Use the event name and the available metadata to identify the item. Unknown event names may be ignored.
