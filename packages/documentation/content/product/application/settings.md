---
title: Settings
description: Understand each StreamShare settings section and when to use it.
---

# Settings

Settings is where you connect StreamShare to your accounts, content sources and playback devices. It also controls the homepage, application experience and troubleshooting tools.

The presentation differs between mobile and TV, but the main sections serve the same purpose.

## Notifications on mobile

Open **Notifications** to review saved messages and progress updates from StreamShare. Use it when a short-lived message has disappeared before you could read it. You can dismiss one message or clear the complete list.

## Notifications on Android TV

Open **Notifications** to read saved messages, mark all as read, or remove individual messages. The TV keeps up to 50 entries locally. Messages from protected extensions disappear when the session locks and are excluded from saved history.

## Accounts and synchronization

Use this section for accounts and data that can follow you across devices.

### Subscription

View the current plan and manage Premium access. The free plan supports two external sources at once in the [Media Hub](./media-hub.md#choose-your-sources), plus your personal collection and local or USB files. Premium lets you combine all external sources, create unlimited personal lists and pair unlimited StreamShare receivers.

On Android TV, open **Accounts and cloud** and choose **Compare plans**. You can compare features even when the store is unavailable. Premium does not include third-party subscriptions or guarantee a particular video quality.

When the store provides offers, review the billing period, renewal price and any trial shown for your account. Choose a plan to review it before continuing to Google Play, or choose **Continue for free**. If you already have Premium, open **My subscription** to check your access.

If Premium access is missing after reinstalling the application or changing devices, select **Restore purchases**. StreamShare then reconnects eligible purchases from the Google Play account currently active on the device. This action does not create a StreamShare account and does not purchase a new subscription.

On TV, if a renewal is still being checked, wait for the result before choosing a plan. If the subscription has expired, restoring purchases will leave you on the free plan.

### AllDebrid

Connect an AllDebrid account when you want StreamShare to resolve supported links through that service. Select **AllDebrid**, open the displayed link or scan its QR code, then confirm the displayed code with your AllDebrid account. The status indicator changes when authorization succeeds.

On Android TV, select **Generate TV PIN** to show the QR code. You can also choose **Enter an API key** to sign in manually. Once connected, select **Test link** to check a link without starting playback.

On Android TV, turn on **Auto-resolve** under **Accounts and cloud > AllDebrid** to use AllDebrid by default for links that match its published rules. This also applies to Quick Play. A match does not guarantee that the file is still available. Turn the setting off to choose AllDebrid manually in the playback options for each eligible link.

When another app shares a link with Android TV, the TV offers **Play directly** and **Send link to AllDebrid** for supported links while you’re signed in. Choose the second option to share the link with AllDebrid, even if you normally use automatic resolution. Local files and direct video links play on the TV.

After connection, select the card again to enable, disable or reset the account. Enable automatic link resolution if you intend to use Quick Play without being asked to resolve a link first.

### Trakt

Connect Trakt to synchronize supported collection and viewing information. Select **Trakt**, open the displayed link or scan its QR code, and confirm the code with your Trakt account. After connection, select the card again to start collection synchronization, temporarily disable the integration or reset its authorization.

On Android TV, choose **Accounts and cloud > Trakt** to request a device code. Scan the QR code with your phone or enter the code at the address shown on your TV. Confirm the request before the countdown ends. To stop pairing, select **Cancel**. Once connected, StreamShare imports watched films and episodes at startup. Choose **Sync history** to refresh them manually. The TV displays the time of the last successful import and the number of distinct titles it recognized. A failed refresh keeps the previous results for the current session. An existing playback position takes priority over an imported watched status.

To add your library to Trakt on Android TV, choose **Send my collection to Trakt**. Review the movie and episode counts, then confirm **Send to Trakt**. StreamShare combines duplicates across accessible lists and sends TMDB identifiers, season and episode numbers, and available collection dates. It skips unidentified titles and series without specific episodes. You can [identify missing titles](./media-library.md#refresh-media-information) before trying again.

This action leaves playback history and links private. It does not remove titles from Trakt. Choose **Stop** to stop after the current batch. Completed batches remain on Trakt. The summary distinguishes new, updated, existing and unconfirmed items.

**Send watched titles** is off by default. Turn it on to report a film or episode to Trakt when playback reaches 90%. StreamShare sends its TMDB identifier, episode numbers when applicable, and playback percentage. Protected content is excluded. Disconnecting the account resets this choice.

### Backups

On Android TV, open **Settings > Backups** to save a file or use Google Drive. Back up your library before changing TVs or reinstalling the application.

Open **Backups**, connect Google Drive if requested, then choose **Create a backup** and select the data to include. Keep the backup password safe. A protected backup cannot be restored without it. To restore data, choose an available backup, enter its password when required, and review the data to restore before confirming.

#### Schedule encrypted backups to Google Drive on Android TV

With Premium, open **Backups**, select **Google Drive**, connect your account and choose **Enable** under **Automatic backup**. Choose daily or weekly checks, keep 3, 5 or 10 copies, then enter and confirm a password of at least eight characters. Keep the password somewhere safe. You need it to restore a copy, including on another TV.

The first backup runs when the TV has a connection and enough space. Timing depends on Android. Subsequent checks upload changes to your lists, favorites, viewing history and compatible settings. Use a manual backup to include accounts, extensions or services. Automatic backups do not synchronize changes between devices.

After verifying an upload, the TV can remove the oldest active automatic copies from this schedule beyond your limit. Manual backups, archived copies and copies from other schedules are excluded. To change the password or schedule, disable it and set it up again. Disabling or signing out stops future backups and leaves existing files on Drive.

If Premium is unavailable, automatic uploads pause. If the Google account needs attention, reconnect the original account. Check the latest upload and status under **Automatic backup**. Manual backups and restoring existing copies remain available on the free plan.

#### Back up a large TV library

Update both TVs before transferring a large collection. Select **Lists** to include the videos and their details. Select **History** as well to transfer your playback positions. Set a password if you want to export the backup or send it to Google Drive.

On the destination TV, leave enough free space for the library and a local safety copy of the data you replace. Opening a large file can take a few minutes. Check the video count in the preview before confirming. To keep your current lists, leave **Lists** unchecked.

#### Transfer extensions and services between TVs

On the first TV, open **Backups** and select **Addons**, **Repositories** and **StreamShare services** as needed. Leave other categories unchecked to transfer only these items. Unlock protected extensions before creating the backup if you want to include them. Set a password and save to Google Drive or export the protected local backup.

On the second TV, open the backup from Google Drive or import the file. Enter the password and select the categories to restore. Existing entries and items awaiting review are kept.

- In **Addons > Sources to restore**, verify the included package and review its permissions. Install only packages from a TV you trust. Choose **Reuse my settings** to apply compatible saved values. Review your settings for sensitive information before sharing a backup. Catalogs are rebuilt on the second TV. Protected sources require the destination TV’s PIN.
- In **Addons > Repositories**, choose each restored address you want to check. The TV waits for you to request verification before contacting the publisher. Compare the fingerprint with the publisher’s, then choose **Add** to resume update checks. A different signing key or an older index is rejected.
- In **Sources and content > StreamShare services**, verify each restored address. Sign in again if required. Service sessions, passwords and the parental PIN stay on the original TV.

Disabled entries remain disabled. A new transfer includes only installed extensions, approved repositories and verified services. Choose both extensions and repositories to retain the link to the original publisher.

#### Restore older backups

On TV, older Google Drive backups may also offer **Settings**, **Addons** and **StreamShare services**. Select each category you want to recover. You can leave your library and accounts unchecked to keep them unchanged.

- **Settings** applies the saved language, local quick play, release news and home row preferences when available. Android TV backups can also restore audio and subtitle languages, autoplay for the next episode and the performance profile. It leaves the parental PIN unchanged. Before replacing settings, StreamShare saves the previous values in a local safety copy on the TV.
- **Addons** lists missing sources for review in **Addons**. Download the package from the displayed site or provide a compatible ZIP. Review permissions before installing. Choose **Reuse my settings** only if you trust the source. Cached catalogs are not restored. If a replacement source is offered for an older automation, provide its ZIP and review its permissions. It starts disabled and maintains its own catalog independently of your lists.
- **StreamShare services** adds missing service addresses for review in **Sources and content > StreamShare services**. Verify the address and sign in again if required. Saved service credentials are not transferred.

Existing sources and services keep their current settings. Disabled entries stay disabled after recovery.

### TMDB synchronization

Choose how often StreamShare refreshes information for active series, or start an update manually. Use this when followed series are missing newly available episode information.

On Android TV, open **Home and languages** to choose the language for new metadata independently of the interface. Select **Never** to disable automatic checks, or select an interval from 1 to 30 days. Under **TMDB series updates**, **Refresh now** works even when scheduled checks are off. Updates cover series you have started. The TV includes TMDB access and accepts an optional personal key under **TMDB posters and details**.

## Content

Use this section to decide where the [Media Hub](./media-hub.md) obtains media.

### Recover sources after a TV update

On the first launch after an update, leave the TV on while the library is converted. The progress screen shows the current step and the number of items processed when available. If storage runs low, free space without clearing StreamShare data, then select **Retry**. Completed steps are retained.

If StreamShare finds sources from a previous installation on the same TV, it shows a summary on first launch. You can close the summary and finish later in Settings.

- In **Addons**, choose **Sources to restore** and review each source and its permissions. Select **Reuse my settings** only if you trust the source with the values you saved. Otherwise the source uses its defaults. If the original files are missing or incompatible, choose a compatible ZIP from the same publisher. Check the version and permissions before restoring. Unlock protected sources first.
- In **Sources and content > StreamShare services**, check the imported address before selecting **Verify**. Confirm the service and sign in again if required. The service receives no searches before confirmation.

Sources previously connected to a development server require a compatible ZIP from the same author. Select **Choose ZIP** beside the source, review the requested permissions and enable it when ready. The TV does not reconnect to the development server.

Previously disabled sources and services stay disabled. You can enable them after review. Cloud backups follow the separate [backup and restore](#backups) process.

### Media Library

On Android TV, open **Sources and content > My lists**. On mobile, open **Content > Media Library** to add a list when your account permits it, review its items, rename or clear it, and refresh its media information. See [Media Library and lists](./media-library.md) for the role of Main List and the available workflows.

### Services

Add compatible remote services when content is supplied by a StreamShare service server. Choose **Add a service**, enter its address, select the authentication method required by that service, then connect and save. If the service asks you to pair a device, scan the QR code or open the address shown on the TV. Check the service and code before approving the request.

On Android TV, use HTTPS for remote services. For a server on your own network you can also enter its private IP address over HTTP, such as `http://192.168.1.20:4046`. HTTP leaves searches and sign-in details unencrypted. Select **Allow HTTP** only if you trust both the server and the network. The TV asks before first connecting to an imported or restored address. Use HTTPS for server names.

Review the address first. If the service requires sign-in, enter your username and password or API key, or select **Get a code** and approve it on the displayed page. If the TV shows **Connection required**, select **Reconnect** and repeat the sign-in process.

To move a service on Android TV, choose **Change address**. Enter the new address and select **Verify**. Check the service name and address before confirming or signing in again. The old credentials are never forwarded. StreamShare keeps the previous address until the replacement succeeds. The enabled or disabled setting stays the same. Search again to get playback links from the new address.

An installed service can expose a catalog, browsing sections, search and playback sources according to its capabilities. Return to this section to enable, disable, edit or remove it. If its session is no longer accepted, reset the authentication and connect again.

### Jellyfin

Connect a Jellyfin server to include its libraries as StreamShare sources. Open **Jellyfin**, add a server detected on the local network or enter its address manually, then sign in with a Jellyfin user. Return here to edit the address, change user, reauthenticate or remove the server.

On Android TV, choose **Quick Connect** and scan the QR code to open the server on your phone. The phone must be able to reach that address. In your signed-in Jellyfin profile, open **Quick Connect** and enter the code displayed on the TV.

If a session expires, choose **Reconnect Jellyfin** when prompted or open **Sources and content > Jellyfin** and select **Reconnect** on the affected server. Verify the address before signing in. The TV keeps a disabled server disabled. Changing the server address or user turns progress sharing off for that connection. A temporary outage leaves your sign-in in place.

To continue watching on other devices, enable **Send progress** for the relevant Jellyfin server before starting playback. This setting is off by default. Jellyfin decides which playback positions to retain. The TV can read positions returned by the server even when sending is off.

### Extension sources

Manage source addons that contribute content to the Media Hub. The installed list lets you enable, disable, configure, update or remove an addon when those actions are available. Use **Add** to install from a supported catalog or address. Developer instructions belong in the [addon documentation](/addons/).

After configuring a source, select it from the [Media Hub source picker](./media-hub.md#choose-your-sources) if you want it included in unified browsing.

### Parental control

On Android TV, choose your interface language in **Home and languages**. Addons with a matching translation use it for settings, actions and new messages. If a translation is missing, the original wording remains. Changing the language keeps your saved choices.

An addon can declare that its content is intended for adults. Android TV requires a parental PIN before installing the first adult addon. Enter and confirm a four-to-eight-digit code when prompted. If you already have a PIN, unlock the session with that code. Leaving the app locks the session. Use **Settings > Addons > Show protected addons** to unlock it again. Remove all adult addons before disabling the PIN.

On versions that offer optional protection, choose whether to set a PIN when enabling an adult addon for the first time.

When parental control is enabled and locked, adult addons and adult-only content are omitted from source lists, browsing, search, playback choices, history and favorites. The installed-addons list displays a notice with an unlock action when adult addons are currently hidden. Public shortcuts that aggregate several sources can remain visible with neutral artwork; opening them still excludes adult results. Unlocking restores protected content for the current application session. On Android TV, use **Settings > Sources and content > Parental control** to configure, change or disable the PIN.

## Playback and Cast

On Android TV, open **Playback and remote** for playback preferences and Client mode. On mobile, open **Playback & Cast** to configure other screens.

### Audio and subtitles on Android TV

Use **Playback and remote > Audio language** and **Subtitles** to set your preferred languages. Choose **Off** to start without subtitles. During playback, open the controls and select **Audio** or **Subtitles** to choose an available track. For an identified series, the TV remembers your language choices or the decision to turn subtitles off for later episodes. Movies use your general preferences.

If the current stream fails, choose **Change source** to review alternatives for the same title or episode. When several Jellyfin servers have the same name, use the number shown in **Sources and content > Jellyfin** to tell them apart. If you cancel the source selection, an ongoing video resumes and a paused video stays paused.

### StreamShare TV Client

Enable receiving on a compatible StreamShare device when another StreamShare device should be able to select it as a playback target. Choose a recognizable device name, enable receiving and approve the controller when it connects. The same page can revoke an authorized controller or forget a paired receiver.

On Android TV, go to **Playback and remote > StreamShare Client mode**. Give the TV a name you will recognize on the local network and enable receiving. Turn it off to stop accepting remote commands.

Start pairing from your phone with StreamShare open on the TV. Check the device name on the TV and select **Allow** only if you started the request. Enter the two digits shown on the TV into your phone. The request expires after one minute. Select **Refuse** for an unexpected request. To revoke access later, select **Remove** next to the device under **Authorized devices**.

### Devices

On mobile, open **Playback & Cast > Devices** to add and configure Kodi devices. Enter the address and connection information used by that Kodi installation, then save it. The saved device becomes available during playback selection and in the [Remote control](./remote-control.md). See [Configure Kodi](./remote-control.md#configure-kodi) for the settings required on Kodi itself.

### Default player

Choose the playback target StreamShare should propose by default. On Android TV, **Default device** appears under **Playback and remote** when there are multiple choices or a saved device is unavailable.

### Quick Play

New Android TV installations have **Quick Play** on by default. Updates keep your previous choice. Press **OK** on a stream to play it, or hold **OK** to review options for that video. To review options every time, turn off **Settings > Playback and remote > Quick Play**.

When the TV is the only available device, StreamShare skips the device selector. You can still [choose another video player](./media-hub.md#another-player-on-android-tv) for a compatible stream.

### Player extensions

Manage extensions that add supported playback integrations or players.

## Experience

Use this section for application-wide behavior:

- **Language** changes the application language.
- **Quick Play** controls whether suitable defaults can start playback directly.
- **Show news** controls whether release news is presented after an update. On Android TV, open **Home and languages > What's new?** to read the latest changes or select **3.14.0** for the previous release. You can still read these notes when automatic display is off.
- On mobile, **Suggest rating and sharing** can offer a sharing prompt near the end of playback; nothing is shared without confirmation, and the suggestion frequency is configurable.

### Performance profile on TV

On Android TV, open **Settings > Performance and display**. Select **Automatic** to adapt to your TV, **Standard** for full visual detail or **Lightweight** to reduce image size and transitions. Changes take effect immediately. In automatic mode the TV may keep detailed images and preload fewer titles.

## Extensions

This section separates everyday extension management from developer tools:

- **Installed** lists extensions already available and opens their configuration or actions.
- On Android TV, choose **Add** on the homepage, then **An addon**, to browse a repository or install a ZIP file.
- **Repositories** on Android TV lets you browse the official catalog, add other publishers and check for updates.
- On versions that include development tools, **Developer mode** loads and tests an addon during development. See [Addon development mode](/addons/guides/development-mode) for the technical workflow.

### Browse the official repository on Android TV

Open **Settings > Addons > Repositories** and select **StreamShare · Official repository** with the verified icon. It is included on the TV. Choose **Open Cinema** for short films from Blender Studio or **Video Podcasts** for video shows and your own RSS feeds. Select an addon to see its permissions. Installation starts only after you confirm.

You can browse the included catalog offline. The TV needs internet access to refresh it, load shows and play online videos. The official repository is available after a fresh installation and does not need to be added to a backup. Addons you choose to install can be included under **Addons** in a backup.

### Add a repository on Android TV

1. Open **Settings > Addons > Repositories > Add repository**. Enter the HTTPS address of a signed StreamShare index, or [send it from a phone](./tv.md#enter-an-address-from-a-phone).
2. Select **Verify**. Compare the full fingerprint with the one the publisher provided through a separate trusted channel. Cancel if it differs or you cannot verify it.
3. Choose **Add** to browse the catalog. Select an addon and review its author, version and permissions before choosing **Install**.

Open a repository to browse its addons. **Search and filter** on the repository list searches every catalog. Inside a repository it searches just that publisher. Enter an addon name, author or ID, then choose a category or **All**. You can also choose a category without entering text.

An addon can appear under several categories. For example, a film collection can appear in both **Movies** and **Documentaries**. **All** counts each entry once. Category counts reflect your search and parental controls.

The TV checks for newer versions while the app runs. Select **Refresh** to check now and **Updates** to see available upgrades. You can also open **Updates** from the notification center. Protected updates appear only in the unlocked catalog. Each upgrade requires your approval. If the index expires, refresh it before installing. Removing a repository keeps its installed addons and stops checking that repository for updates.

### Link a manually installed addon on Android TV

Open the publisher’s repository and select **Link to repository** on the matching addon. The TV verifies the official publisher automatically. For other publishers, check the domain and compare the entire fingerprint with one obtained directly from the publisher. Anyone can copy a name or an ID. Only confirm if you trust this publisher to provide future updates.

Linking preserves the installed version, catalog, settings and permissions. You can review a newer version separately in **Updates**. The TV rejects older versions, mismatched identities and a different script or manifest at the same version. An addon already linked to another repository cannot be claimed this way.

### Custom video podcasts on Android TV

Open **Addons > Installed**, choose a compatible source and select **Configure > Custom RSS feeds**. Enter the public HTTPS address of a video RSS feed. **Verify** contacts the feed provider. Check the show title and the domains that host its videos before confirming. The extension receives episode details and playback references. The TV keeps the feed and video addresses private from the extension.

You can add up to six feeds per source, with up to 50 episodes each. Choose feeds with direct HTTPS video files in MP4, M4V or WebM format. Redirects to another domain are blocked. You can refresh or remove a feed here. Review changes to video domains before accepting them. After updating, reinstalling or restoring an extension, add your feeds again.

### Sharing with an extension on Android TV

Open **Addons > Installed > Permissions** for an active extension. Sharing starts off. For each playlist, **Read** shares its titles and links. **Modify** also allows adding and removing videos, including clearing the list. Choose **None** to revoke access. Creating new lists has its own switch where available. Only share lists with extensions you trust.

Extensions that request playback events have a separate switch. Events can include the title, media identifiers and playback progress. Playback URLs and protected media are excluded. Protected extensions cannot request these additional permissions. Refresh a catalog to get new titles without changing your sharing choices. Updating or reinstalling the extension resets sharing. Review the requested domains before accepting an update, then grant access again only where needed. Restoring lists also requires a fresh review of list access.

Disabling an extension suspends its access. Open its **Permissions** while it is disabled to revoke an existing permission before you enable it again.

## Appearance

On Android TV, open **Home and languages > Customize home**. On other versions, use **Appearance** to customize the [Homepage](./homepage.md).

- show or hide new episodes and series to continue;
- show or hide playback history;
- show or hide latest movies and latest series;
- show or hide popular media, source shortcuts and favorites;
- move homepage sections up or down.

These choices change the organization of the current device; they do not enable or disable the underlying content sources.

## Support

On Android TV, open **Diagnostics and help** and scan the help code with a phone to open the guide. Choose **Report an issue** for the issue tracker. Review the startup timings and app and Android versions shown on screen before saving a diagnostic file. The file also includes counts of Premium page visits and actions, grouped by where you opened the page. These counts exclude titles, searches and account details. Saving creates a local file only. You choose whether to attach it to a report. If the TV has no file picker, you can copy the displayed values manually.

To reload artwork, choose **Clear image cache** and confirm. This keeps your library and playback history.

Open **Documentation** to consult the maintained StreamShare guides on the documentation website. Use **Report an issue** when you need to describe a reproducible problem or suggest an improvement; include the application version and the shortest sequence that reproduces the problem. On TV, both destinations display a QR code that can be scanned with a phone when no suitable browser is available.

## System

### Cache

On TV, use [Diagnostics and help](#support) to reload images. On mobile, view and clear cached media information under **System > Cache**. Clearing a cache can help refresh stale artwork or descriptions, but the information may need to be downloaded again.

### System logs

On mobile, enable logs when diagnosing a problem, reproduce it, then export the logs for support. Clear them when they are no longer needed.

### Information

View the installed application version and other information useful when requesting support or checking compatibility.
