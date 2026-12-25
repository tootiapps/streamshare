# StreamShare Remote Protocol v1

StreamShare Remote Protocol is the interoperable contract used by StreamShare
senders and StreamShare TV receivers. Discovery uses DNS-SD with the service
type `_streamshare-tv._tcp.local.`. Control traffic uses HTTPS and WSS on the
advertised TCP port. The authenticated WebSocket endpoint is `/v1/ws`.

## Discovery TXT records

- `id`: lowercase SHA-256 fingerprint of the receiver TLS certificate.
- `v`: protocol version (`1`).
- `platform`: `android`, `windows`, `macos`, or `linux`.
- `caps`: comma-separated capabilities.
- `tls`: always `1` for protocol v1.
- `name`: current user-visible receiver name.
- `updated`: Unix timestamp in milliseconds of the latest receiver identity
  update. Senders retain the announcement with the greatest value for a given
  `id`, so a cached DNS-SD record cannot restore an obsolete name.

No secret, pairing code, media URL, or personal information may be advertised.

## Pairing

The receiver owns a persistent TLS identity. `pair.begin` creates a pairing
session and makes the receiver display a two-digit short authentication string
(SAS). The sender independently derives the SAS from the receiver certificate,
pairing id, and controller id. The entered SAS is compared locally and is never
sent to the receiver.

After a successful comparison, the sender creates a random 256-bit bearer token,
encrypts it with the receiver certificate public key using RSA-OAEP/SHA-256, and
sends it with `pair.complete`. Receivers store only a SHA-256 token digest.

Pairing sessions expire after 60 seconds. A receiver must allow a single active
session and apply a global cooldown after three failed or abandoned sessions.

## Authentication

Authenticated requests use `Authorization: Bearer <token>` over certificate-
pinned TLS. Receivers update the controller's `lastSeenAt` after authentication.
Revocation deletes the token digest and closes matching active connections.

## Playback

`playback.load` replaces the current media and creates a new playback session.
The receiver emits `playback.state` after every state transition and at most once
per second while the position changes. Commands are idempotent where practical.
Optional `metadata.customData` values are sender-owned and opaque. A receiver
must preserve and return them unchanged in `playback.state` while that media
session remains active; it must neither interpret nor advertise them.

A receiver can include `sessionScope: "media"` to confirm that `sessionId`
and `metadata` refer to the current media, including playback started directly
on the receiver. Generate a fresh opaque ID for every load, even for the same
title. Keep it through pause, seek, track changes and controller reconnection.
Once stopped, clear the session and its metadata. Never carry sender data
over to a local selection. Local display fields can be omitted for privacy.
Do not derive the ID from a playback URL or expose local credentials.

Older receivers may omit this field. Controllers should avoid attributing
progress or artwork to a previous item when the current identity is uncertain.

Optional display metadata includes `title`, `subtitle`, `releaseYear`,
`overview`, `artworkUrl`, and `contentType`. Receivers may adapt their layout to
the available screen space, but must preserve these values in playback state.

### Local subtitles

For a locally shared video, `playback.load` may include an array in
`metadata.localSubtitles`. Omit it when there are no external tracks. Each
entry has a temporary `path` and optional `language`, `name`, `default` and
`forced` fields. The two flags are booleans. Android TV accepts paths of the
form `/captions/<uuid>.srt` with a lowercase UUID and the extensions `.srt`,
`.vtt`, `.ass` or `.ssa`.

Use only the current local video relay's scheme, host and port. Ignore invalid
paths and unsupported tracks. Never append the video query string, forward
these paths to a different host or include them in `playback.state`. Discard
them when the session ends. Receivers without this feature can play the video
without the external tracks.

### Track selection

Receivers may expose audio, video/quality, and subtitle choices in the optional
`tracks` playback-state member. `playback.selectTrack` uses the receiver-owned
track identifier. The optional `ui` state tells controllers whether on-screen
controls are visible; while they are visible, `ui.navigate` provides directional
focus navigation without coupling the protocol to a particular UI toolkit.

The receiver must reject unsupported protocol versions and media without
silently attempting unsafe fallbacks.
