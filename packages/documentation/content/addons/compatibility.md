---
title: Addon compatibility
description: Compatibility policy for StreamShare addon SDK versions and host applications.
---

# Addon compatibility

An addon declares its compatible StreamShare application range in `manifest.compatibleVersion`. The CLI can check a target version before packaging, and the host rejects installation when that range does not include the running application version.

## Target StreamShare 4 on Android

| Device | Application version to validate |
| --- | --- |
| Android TV | `4.0.0-tv` |
| Android phones and tablets | `4.0.0-mobile` |

For an addon that supports both, use `"compatibleVersion": "4.0.0-tv || 4.0.0-mobile"`. The suffix is part of the application version. A declaration limited to `^3.13.0` excludes both targets. To continue supporting earlier installations as well, use `^3.13.0 || 4.0.0-tv || 4.0.0-mobile` only after testing those versions.

Validate each target from the addon directory before packaging.

```bash
pnpm exec streamshare-plugin-cli validate --tv --app-version 4.0.0-tv
pnpm exec streamshare-plugin-cli validate --app-version 4.0.0-mobile
```

For a [signed repository](./guides/development-mode.md#prepare-a-signed-repository), also list the supported platforms in the descriptor. Use `["tv", "mobile"]` for both. The platform list controls discovery. Each device also checks the manifest at installation.

## SDK compatibility

The examples work with SDK 1.0.0. For [translated labels](./concepts/manifest.md#translations), repository category helpers or [personal video feeds](./guides/network-access.md#video-rss-feeds), use SDK 1.1.0 or later. Use CLI 1.1.0 or later for the TV checks and signed repository commands. The CLI requires SDK 1.1.0 even if your addon only uses the original API.

The `@streamshare/plugin-sdk/compatibility.json` matrix for SDK `1.0.0` keeps the original numeric test range for StreamShare 3. Newer matrices list the exact Android versions in `application.targets.tv` and `application.targets.mobile`. If your installed SDK omits these fields, use the versions in the table above. Use the full version shown on your test device and check [runtime capabilities](./concepts/runtime-capabilities.md) before calling optional features. A successful version check alone does not establish feature support.

## Android TV permissions

On Android TV, phones and tablets, check `api.runtime.capabilities.lists` before using the playlist API. Only authorized playlists are visible. Treat `locked` as read-only and handle permission changes between calls. A whole-list request may fail when its result exceeds the TV's transfer limit. Background tasks cannot access playlists.

Declaring a playback subscription does not grant access. The viewer must enable event sharing for that addon. Handle missing events and optional payload fields. Playback events omit the playback URL and exclude protected media. Use the event name and the available metadata to identify the item. Unknown event names may be ignored.
