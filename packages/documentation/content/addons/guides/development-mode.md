---
title: Development mode
description: Validate an addon on Android, test its ZIP or signed repository, and reload changes on compatible TVs.
---

# Development mode

Use a test device with a separate addon ID for development. Validate the [application versions](../compatibility.md) you intend to support. On phones and tablets, use a ZIP or a signed repository. TVs that show a local CLI port also support live updates.

## Validate and package

From the addon directory, run the checks for your targets, then build the ZIP.

```bash
pnpm exec streamshare-plugin-cli validate --tv --app-version 4.0.0-tv
pnpm exec streamshare-plugin-cli validate --app-version 4.0.0-mobile
pnpm exec streamshare-plugin-cli build
```

## Connect StreamShare

### Phones, tablets and TVs

1. Transfer the ZIP to the device.
2. On phones and tablets, open **Menu > Extensions > ZIP file**. On Android TV, open **Settings > Addons** and choose **Install a ZIP archive**.
3. Review the publisher, version and permissions. Install the addon and test its actions or browse the source in **Library**.
4. To test an update, increment the addon version and rebuild. Keep the same ID, author, type and content rating. For an installation linked to a repository, [publish a new revision to that test repository](#prepare-a-signed-repository) and update from there.

See [Update an extension on Android](/application/settings#update-an-extension-on-android) for the full update rules.

### Android TV with a local CLI port

If **Settings > Addons > Add** shows a local CLI port, use this workflow for source and automation addons. Use a test device or emulator. Approving an update replaces the installed addon with the same ID. Review list and playback permissions after each code update.

Before connecting the TV, run `pnpm exec streamshare-plugin-cli validate --tv` from the addon directory. Add `--app-version` followed by the version displayed on the TV to check the compatibility range. The TV check rejects reserved player addons and unsupported package paths. It warns about unknown events and playback subscriptions on protected addons. Receiving playback events requires the viewer’s permission.

1. Connect the TV or emulator to Android Debug Bridge. Run `pnpm exec streamshare-plugin-cli dev --tv --app-version 4.0.0-tv` on your computer. This option restricts the server to the local computer and serves only the manifest, entry script and icon.
2. Run `adb reverse tcp:3000 tcp:3000` to forward the device port to the CLI. For a different port, replace both numbers and enter that port on the TV.
3. Select **Verify extension**, review the identity and permissions, then approve installation.
4. Edit a catalog entry or an automation action and save. Check the reload status on the TV and in the CLI. If indexing fails, the previous catalog remains available. A changed manifest requires another review.
5. Stop the session in **Extensions** and run `adb reverse --remove tcp:3000`. The last successful installation stays on the TV. Uninstall it separately to remove its catalog and settings.

The CLI checks edits before offering a new build. If the manifest is invalid, an icon is missing or compilation fails, the last successful build remains available. Fix the reported problem and save again. If the TV reports a changed manifest, review the addon again to approve the changes. For sources with background tasks, a script update takes effect on the next task run.

The session ends when the app exits. To resume live updates, verify the addon again. Use the TV journal for diagnostics.

## Permissions and local-network safety

The local CLI port uses a connection forwarded to your computer. Keep `--tv` enabled for that workflow. Other requests made by the addon must still match its [declared network permissions](./network-access.md).

Running the CLI without `--tv` can expose the development server to the local network without authentication. Avoid this on shared networks and stop the process when you finish.

## Prepare a signed repository

Independent publishers can distribute addons from their own HTTPS address. Each publisher controls their own signing key. StreamShare does not need your private key or an account to verify your catalog. The signature covers the index, including the SHA-256 digest of each archive. The viewer decides whether to trust the publisher. For inclusion in someone else's catalog, submit your addon for their review and let that publisher sign their own index.

Keep the signing key outside your project and the directory you serve. Generate it once and back it up securely. The following example assumes a private directory called `keys` outside version control and an addon with the ID `org.example.hello` at version `1.0.0`.

```bash
streamshare-plugin-cli repo keygen keys/publisher.pem
streamshare-plugin-cli repo fingerprint keys/publisher.pem
streamshare-plugin-cli build --output staging
```

In `staging/descriptor.json`, list the ZIP files alongside the descriptor. Include only the platforms tested with this ZIP. Omitting `platforms` selects TV only. Use a unique repository ID, a positive revision and a future expiration in Unix seconds. Replace the sample expiration before use.

```json
{
  "id": "org.example.catalog",
  "name": "Example catalog",
  "revision": 1,
  "expires": 1893456000,
  "addons": [
    { "file": "org.example.hello-1.0.0.zip", "platforms": ["tv", "mobile"], "categories": ["tools", "education"], "notes": "First release" }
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
| TV cannot connect to a local CLI port | Confirm `pnpm exec streamshare-plugin-cli dev --tv` is running and check that `adb reverse --list` shows the port entered on the TV. |
| A phone or tablet has no CLI port field | Install a test ZIP or add a signed repository. |
| Manifest rejected | Read the CLI or application error, then compare the file with the [manifest reference](../concepts/manifest.md) and [validation rules](./manifest-validation.md). |
| Script returns 404 | Ensure `manifest.main` matches the generated URL, normally `dist/index.js`. |
| Icon is missing | Confirm `icon` is relative to the project root, the file exists, and its case and extension match exactly. |
| Change does not affect permissions or actions | Reconnect the manifest; automatic reload refreshes the bundle but does not silently approve a changed contract. |
| Addon request is blocked | Add the exact required host to `permissions.network`; never add `*` merely to bypass diagnosis. |
