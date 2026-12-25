---
title: Network access
description: Declare and use the addon network allowlist safely.
---

# Network access

Every addon declares its allowed network hosts in `permissions.network`.

```json
{
  "permissions": {
    "network": ["api.example.com", "*.media.example.com"]
  }
}
```

Entries are host names only. Do not include a scheme, port, path, query, or fragment.

- `api.example.com` grants that exact host.
- `*.example.com` grants the apex domain and its subdomains.
- `*` matches every host for supported requests and should be avoided unless arbitrary origins are essential to the addon.

Network access can be reviewed by the user. Redirects and development resources remain subject to the declared allowlist.

Use `api.http.get()` to request text from a permitted host. Handle timeouts, invalid responses, rate limits, and unavailable networks as normal runtime conditions.

A URL entered in addon configuration remains subject to this manifest allowlist;
configuration does not grant a host automatically. Use exact or wildcard-domain
entries when the possible origins are bounded. If arbitrary user-selected origins
are essential, the current contract requires `*`, so explain the broader access
and validate the configured URL before every request.

The HTTP capability returns text. It does not provide a public programmable
browser session, page-JavaScript execution, interactive authentication, challenge
solving or shared browser cookies. See [Adapt a remote
catalog](./remote-source-addons.md) before integrating a server-rendered site.

## Video RSS feeds

Source addons can declare `"permissions": {"network": [], "videoFeeds": true}` to display personal video podcasts on Android TV, phones and tablets. The viewer chooses feeds and approves their media hosts in the source settings. Keep any domains required for the addon's own requests in `network`.

During interactive calls, use `api.runtime.videoFeeds ?? []`. Each feed has an `id`, a `title` and an `episodes` array. Episodes include an `id`, a `title`, an optional `addedAt` date and a `playback` reference. Use the IDs for catalog entries. When resolving a selection, find the episode in the current snapshot and return `{url: episode.playback}` unchanged. StreamShare resolves this reference on the device. Never fetch it yourself, share it or store it as a permanent URL.

The field can be absent on older hosts. Handle empty subscriptions and revoked access by removing unavailable episodes from the catalog.
