# `@streamshare/plugin-cli`

Local development, validation and packaging commands for StreamShare addons.

Install the CLI in your addon project with `pnpm add -D @streamshare/plugin-cli`. Use `pnpm exec` before each command below when running it outside a package script. The CLI uses SDK 1.1.0. Declare the SDK separately in your project if your addon imports it.

```bash
streamshare-plugin-cli validate --tv --app-version 4.0.0-tv
streamshare-plugin-cli validate --app-version 4.0.0-mobile
streamshare-plugin-cli build
```

Use the checks for the devices you support. `validate` checks the manifest, package icon, source entry point and selected application version. `build` creates a ZIP for manual installation. For both Android targets, declare `"compatibleVersion": "4.0.0-tv || 4.0.0-mobile"`. Add `^3.13.0 || ` only when maintaining compatibility with earlier releases.

On phones and tablets, install the ZIP or use a signed repository. On a TV with a local CLI port, run `streamshare-plugin-cli dev --tv --app-version 4.0.0-tv` for live updates to source and automation addons. Follow the printed `adb reverse` command, then review the addon on the TV. This mode serves only the manifest, compiled script and icon on the local computer.

Run `streamshare-plugin-cli --help` for the complete command summary. These commands never publish a package or addon.

## Signed addon repositories

An independent publisher can host a signed index and ZIPs on their own HTTPS site. Use `repo fingerprint <publisher.pem>` to display the public key fingerprint. Share the fingerprint separately with viewers. Each entry can include signed topics such as `"categories": ["movies", "series"]`. Choose distinct codes from the SDK's `addonCategories` list. Use `other` alone or omit the field. The legacy singular `category` remains supported separately.

Build ZIPs into a fresh staging directory with `build --output staging`. Use `repo keygen` once for the publisher, `repo sign` to create the signed index, `repo verify` to validate it against the ZIPs and optionally the expected key fingerprint, and `repo serve` to test the result over loopback HTTPS. Keep both the signing and TLS private keys outside the served directory. See [Prepare a signed repository](https://docs.tootiapps.com/addons/guides/development-mode#prepare-a-signed-repository).
