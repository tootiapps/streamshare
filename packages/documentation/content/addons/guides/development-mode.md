---
title: Development mode
description: Run an addon from the local CLI, connect StreamShare and reload changes without building installation ZIPs.
---

# Development mode

Development mode runs an addon directly from your computer. The plugin CLI validates the manifest, bundles the entry point, serves the project over HTTP and reloads connected addon sandboxes when watched files change.

This workflow is currently verified with StreamShare's Android mobile and TV addon runtime. The public compatibility matrix will identify additional supported hosts as they become available.

## Start the local server

Your package scripts should include:

```json
{
  "scripts": {
    "validate": "streamshare-plugin-cli validate --app-version 3.14.0",
    "dev": "streamshare-plugin-cli dev",
    "build": "streamshare-plugin-cli build"
  }
}
```

From the addon directory, run:

```bash
pnpm dev
```

The server listens on all local interfaces at port `3000` by default. Use `--port 3100` or set the `PORT` environment variable to select another port. The CLI prints the reachable `IP:port` values to enter on the device.

The CLI then:

1. validates `manifest.json`, including the declared icon;
2. finds `src/index.ts`, `src/main.ts` or `src/index.js` as the source entry point;
3. bundles it to the path declared by `manifest.main`, with an inline source map;
4. serves `manifest.json`, the compiled script and project assets over HTTP;
5. watches `src/`, `assets/` and `manifest.json`;
6. sends a reload notification over WebSocket after a successful rebuild;
7. prints `console.log`, `console.warn` and `console.error` messages forwarded by the addon runtime.

Before connecting a particular application build, validate the manifest range explicitly:

```bash
pnpm validate
```

You can confirm that the server is reachable on the development computer:

```text
http://localhost:3000/manifest.json
http://localhost:3000/dist/index.js
```

The second path must match the `main` property in your manifest.

## Connect StreamShare

### Android TV with a local CLI port

If **Settings → Extensions → Add** shows a local CLI port, use this workflow for source and automation addons. Use a test device or emulator. Approving an update replaces the installed addon with the same ID. Review list and playback permissions after each code update.

Before connecting the TV, run `pnpm exec streamshare-plugin-cli validate --tv` from the addon directory. Add `--app-version` followed by the version displayed on the TV to check the compatibility range. The TV check rejects reserved player addons and unsupported package paths. It warns about unknown events and playback subscriptions on protected addons. Receiving playback events requires the viewer’s permission.

1. Connect the TV or emulator to Android Debug Bridge. Run `pnpm dev --tv` on your computer. This option restricts the server to the local computer and serves only the manifest, entry script and icon.
2. Run `adb reverse tcp:3000 tcp:3000` to forward the device port to the CLI. For a different port, replace both numbers and enter that port on the TV.
3. Select **Verify extension**, review the identity and permissions, then approve installation.
4. Edit a catalog entry or an automation action and save. Check the reload status on the TV and in the CLI. If indexing fails, the previous catalog remains available. A changed manifest requires another review.
5. Stop the session in **Extensions** and run `adb reverse --remove tcp:3000`. The last successful installation stays on the TV. Uninstall it separately to remove its catalog and settings.

The CLI checks edits before offering a new build. If the manifest is invalid, an icon is missing or compilation fails, the last successful build remains available. Fix the reported problem and save again. If the TV reports a changed manifest, review the addon again to approve the changes. For sources with background tasks, a script update takes effect on the next task run.

The session ends when the app exits. To resume live updates, verify the addon again. Use the TV journal for diagnostics.

### Devices with a Developer Mode address field

The device and development computer must be able to reach each other on the local network.

1. Find the development computer's LAN address, for example `192.168.1.50`.
2. In StreamShare, open **Settings → Extensions → Developer Mode**.
3. Enable developer mode.
4. Enter the server as `IP:port`, for example `192.168.1.50:3000`. Do not enter a protocol or path.
5. Select **Connect / reload manifest** and review the requested permissions.

On a physical phone or TV, `localhost` refers to that device, not to the development computer. Use the computer's reachable LAN address and allow the selected port through its firewall when necessary.

After approval, StreamShare creates or updates a virtual addon entry marked `[DEV]`, loads the script from the CLI server and dispatches `plugin:installed` to that addon.

## Reload behavior

Changes under `src/`, `assets/` or to `manifest.json` trigger a rebuild. After a successful build, the CLI asks connected runtime sandboxes to reload.

Script and asset edits are therefore delivered automatically to an active development runtime. A manifest edit changes permissions or host-provided UI metadata, so select **Connect / reload manifest** again to make StreamShare fetch, validate and approve the new manifest.

If an action or event is not currently running, trigger it again after the rebuild to create a new runtime execution with the latest bundle.

## Icons in development mode

An icon declared as `"icon": "assets/icon.svg"` is available at:

```text
http://192.168.1.50:3000/assets/icon.svg
```

The host resolves the icon from the server root, applies the same supported-format and 512 KiB limits as an installed addon, and does not retain development icons across reconnects or rebuilds. See the [manifest icon reference](../concepts/manifest.md#declaring-an-icon).

## Permissions and local-network safety

The development server itself is allowed as the source of the manifest, bundle, icon and reload connection. Other outbound requests from the addon remain constrained by `permissions.network`.

Without `--tv`, the CLI development server binds to the local network, uses unencrypted HTTP/WebSocket connections and has no authentication. Use it only on a trusted development network, stop it when finished, and do not expose it directly to the internet.

On devices with a Developer Mode address field, disabling developer mode removes virtual development addons from StreamShare. The project and locally built ZIPs stay on the development computer.

## Prepare a signed repository

Independent publishers can distribute addons from their own HTTPS address. Each publisher controls their own signing key. StreamShare does not need your private key or an account to verify your catalog. The signature covers the index, including the SHA-256 digest of each archive. The viewer decides whether to trust the publisher. For inclusion in someone else's catalog, submit your addon for their review and let that publisher sign their own index.

Keep the signing key outside your project and the directory you serve. Generate it once and back it up securely. The following example assumes a private directory called `keys` outside version control and an addon with the ID `org.example.hello` at version `1.0.0`.

```bash
streamshare-plugin-cli repo keygen keys/publisher.pem
streamshare-plugin-cli repo fingerprint keys/publisher.pem
streamshare-plugin-cli build --output staging
```

In `staging/descriptor.json`, list the ZIP files alongside the descriptor. Use a unique repository ID, a positive revision and a future expiration in Unix seconds. Replace the sample expiration before use.

```json
{
  "id": "org.example.catalog",
  "name": "Example catalog",
  "revision": 1,
  "expires": 1893456000,
  "addons": [
    { "file": "org.example.hello-1.0.0.zip", "platforms": ["tv"], "categories": ["tools", "education"], "notes": "First release" }
  ]
}
```

```bash
streamshare-plugin-cli repo sign staging/descriptor.json keys/publisher.pem
streamshare-plugin-cli repo verify staging/index.json
```

Signing creates a new `index.json` and prints the SHA-256 fingerprint of the Ed25519 public key. Use `repo fingerprint` to display it again. Verification checks the signature, manifests, versions, sizes and ZIP digests. Pass the expected fingerprint as the final argument to `repo verify` to check the publisher too. Share this fingerprint through a separate trusted channel.

Use the optional `categories` array to classify each archive in the signed repository. For example, `"categories": ["movies", "documentaries"]` makes an addon visible under both filters. To change the topics, sign a higher repository revision. You can reuse the same addon archive.

Choose distinct codes from `movies`, `series`, `anime`, `documentaries`, `live`, `sports`, `podcasts`, `music`, `education`, `kids`, `tools` and `other`. Omit the field for an unclassified addon or use `["other"]` alone. Empty lists, repeated codes and translated names fail validation. Categories grant no permissions. The `kids` topic has no effect on parental controls.

The SDK exports `addonCategories`, `isAddonCategory`, `assertAddonCategories` and `addonCategoryLabel`. Tools can also read `@streamshare/plugin-sdk/addon-categories.json`. Its version 1 registry provides localized names by code under `categories`, a `fallback` code and `legacy` mappings.

Existing indexes with the singular `category` field remain readable. The old `movies-series` code matches both Movies and Series. Use only one of the two fields. Viewers see **Other** when no supported topic is available.

To support viewers who previously installed a ZIP manually, keep the same addon ID, name, author, type and content rating. At the same version the installed script and manifest must match. A newer release is reviewed separately after linking. Keep the repository address, ID and signing key stable. A new key will be rejected during refresh. If a key is lost, communicate the change independently and ask viewers to review the new publisher identity.

Use a fresh staging directory for each revision. Increase the revision, keep the same signing key and increment the addon version whenever its ZIP changes. Preserve identical ZIPs for unchanged versions. A catalog can contain up to 150 addons, with one version per ID. The signed index must fit within 256 KiB and each archive within 6 MiB.

For a local test, use a certificate trusted by the test device and valid for the address it will use. Keep the TLS private key separate from the signing key.

```bash
streamshare-plugin-cli repo serve staging/index.json keys/server.crt keys/server.key 8743
```

This HTTPS server listens only on the computer’s loopback interface. It serves the signed index and listed archives. It prints an address for the Android emulator. A production TV requires a reachable HTTPS location with a trusted certificate. Publish only the signed index and the listed ZIPs at the same location. Follow the [TV setup instructions](/application/settings#add-a-repository-on-android-tv) to approve the publisher and test an upgrade.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| TV cannot connect to a local CLI port | Confirm `pnpm dev --tv` is running and check that `adb reverse --list` shows the port entered on the TV. |
| StreamShare cannot connect to a LAN address | Confirm `pnpm dev` is running, use the computer's LAN IP, verify the port and check the firewall. |
| Manifest rejected | Read the CLI or application error, then compare the file with the [manifest reference](../concepts/manifest.md) and [validation rules](./manifest-validation.md). |
| Script returns 404 | Ensure `manifest.main` matches the generated URL, normally `dist/index.js`. |
| Icon is missing | Confirm `icon` is relative to the project root, the file exists, and its case and extension match exactly. |
| Change does not affect permissions or actions | Reconnect the manifest; automatic reload refreshes the bundle but does not silently approve a changed contract. |
| Addon request is blocked | Add the exact required host to `permissions.network`; never add `*` merely to bypass diagnosis. |
