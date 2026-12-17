# `@streamshare/plugin-cli`

Local development, validation and packaging commands for StreamShare addons.

```bash
streamshare-plugin-cli validate --app-version 3.13.1
streamshare-plugin-cli dev --port 3000 --app-version 3.13.1
streamshare-plugin-cli build --app-version 3.13.1
```

`validate` checks `manifest.json`, the package icon, the source entry point and optionally the targeted StreamShare application version. `dev` prints every reachable LAN address that can be entered on a mobile or TV device. `build` validates and bundles the addon before writing its installation ZIP.

For source and automation addons on a TV with a local CLI port, use `streamshare-plugin-cli validate --tv` and `streamshare-plugin-cli dev --tv`. Follow the printed `adb reverse` command, then review the addon on the TV. This mode serves only the manifest, compiled script and icon on the local computer.

Run `streamshare-plugin-cli --help` for the complete command summary. These commands never publish a package or addon.

## Signed addon repositories

An independent publisher can host a signed index and ZIPs on their own HTTPS site. Use `repo fingerprint <publisher.pem>` to display the public key fingerprint. Share the fingerprint separately with viewers. Each entry can include signed topics such as `"categories": ["movies", "series"]`. Choose distinct codes from the SDK's `addonCategories` list. Use `other` alone or omit the field. The legacy singular `category` remains supported separately.

Build ZIPs into a fresh staging directory with `build --output staging`. Use `repo keygen` once for the publisher, `repo sign` to create the signed index, `repo verify` to validate it against the ZIPs and optionally the expected key fingerprint, and `repo serve` to test the result over loopback HTTPS. Keep both the signing and TLS private keys outside the served directory. See [Prepare a signed repository](https://docs.tootiapps.com/addons/guides/development-mode#prepare-a-signed-repository).
