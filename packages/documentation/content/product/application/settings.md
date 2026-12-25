---
title: Settings
description: Understand each StreamShare settings section and when to use it.
---

# Settings

Settings is where you connect StreamShare to your accounts, content sources and playback devices. It also controls the homepage, application experience and troubleshooting tools.

The presentation differs between mobile and TV, but the main sections serve the same purpose.

## Notifications on mobile

On Android phones and tablets, choose **Menu > Notifications**. The number on the menu shows unread messages. The journal keeps up to 50 entries on this device, including transfer results, completed imports and selected extension events. Protected extensions are excluded.

Choose an entry’s action to open the relevant screen and mark the message as read. **See transfers** opens **On this device**. You can check download progress, pause a transfer or retry a failed download. Removing a linked file leaves the original in place. You can mark all entries as read, remove a message or clear the journal without deleting videos. When you open the journal or refresh extensions, StreamShare checks for new task results.

Choose **Android notifications** in the journal to check whether alerts are enabled. Allow notifications to receive transfer results, automatic backup updates and account alerts outside the app. Tap a notification to open the journal. You can manage these alerts in **Android settings**. The journal works even if you decline.

## General settings on Android phones and tablets

Open **Menu > General settings** and choose **Save** after making changes.

- Under **Playback destination**, choose StreamShare on this device, ask which player to use, pick a Google Cast receiver or StreamShare TV at playback time, or set a saved Kodi or StreamShare TV device. An active remote connection takes priority. If the receiver is unavailable, choose **Play here** or select another device. Private streams stay on your phone or tablet.
- Under **App language**, follow the device language or choose English, French, German, Spanish, Italian, Portuguese or Russian. Extensions can show translated controls and messages when their authors provide them.
- By default, **TMDB language** follows the app language. Choose a specific language to keep summaries and details in that language, or select **App language** to follow the menus again. If a synopsis is unavailable, you may see another regional version or an English summary. This setting leaves audio and subtitle preferences unchanged.
- Choose whether to suggest sharing after a movie finishes in the built-in player. The suggestion applies to movies identified on TMDB. Set a minimum interval or turn suggestions off. Sharing requires confirmation and only sends the public movie page.
- Enable update news or open **What’s new?** at any time to review changes.
- Open [Live TV controls](./media-library.md#pause-live-tv) to use automatic time shifting, rely on the channel’s rewind window or turn off pause and rewind. On Android TV, the same control is available under **Navigation** in preferences. These settings apply to the current device.

## Notifications on Android TV

Open **Notifications** to read saved messages, mark all as read, or remove individual messages. The TV keeps up to 50 entries locally. Messages from protected extensions disappear when the session locks and are excluded from saved history.

## Accounts and synchronization

Use this section for accounts and data that can follow you across devices.

### Subscription

View the current plan and manage Premium access. The free plan supports two external sources at once in the [Library](./media-hub.md#choose-your-sources), plus Open Cinema, your personal collection and local or USB files. You can also use one saved Kodi player, one StreamShare TV receiver and Google Cast. See [device limits](#playback-and-cast). Premium lets you combine all external sources, create unlimited personal lists, save additional receivers and schedule encrypted backups on [TV](#schedule-encrypted-backups-to-google-drive-on-android-tv) or [mobile](#automatic-backups-on-phones-and-tablets).

On compatible Android channels, [local time shifting](./media-library.md#pause-live-tv) offers up to 5 minutes for free. Premium lets you choose a target of up to 2 hours and a storage location and limit. The actual duration depends on bitrate and available space. If Premium expires, automatic mode returns to the free limit on internal storage. Your saved Premium choices apply again when access resumes. The channel’s own rewind window is independent of your plan.

On Android phones and tablets, open **Menu > StreamShare Premium** to compare plans. You can also open the comparison when you reach the limit in **Library sources** or **My lists**. Use Google Play to purchase or restore a subscription.

If your access expires, the library uses up to two external sources. Restoring Premium brings back the previous selection unless you changed it in the meantime. Your collection and local files remain available.

On Android TV, open **Accounts and cloud** and choose **Compare plans**. You can compare features even when the store is unavailable. Premium does not include third-party subscriptions or guarantee a particular video quality.

When the store provides offers, review the billing period, renewal price and any trial shown for your account. Choose a plan to review it before continuing to Google Play, or choose **Continue for free**. If you already have Premium, open **My subscription** to check your access.

If Premium access is missing after reinstalling the application or changing devices, select **Restore purchases**. StreamShare then reconnects eligible purchases from the Google Play account currently active on the device. This action does not create a StreamShare account and does not purchase a new subscription.

On Android phones and tablets, **Manage my subscription** opens Google Play. If a recent purchase is missing, check that the subscription appears under the Google Play account you used to buy it. After switching accounts or devices, wait a few minutes and try **Restore purchases** again. If Google Play already shows an active subscription, avoid buying it again.

If a renewal is still being checked, wait for the result before choosing a plan. Once the subscription has expired, restoring purchases will leave you on the free plan.

### AllDebrid

Connect an AllDebrid account when you want StreamShare to resolve supported links through that service. Select **AllDebrid**, open the displayed link or scan its QR code, then confirm the displayed code with your AllDebrid account. The status indicator changes when authorization succeeds.

On Android TV, select **Generate TV PIN** to show the QR code. You can also choose **Enter an API key** to sign in manually. Once connected, select **Test link** to check a link without starting playback.

On Android TV, turn on **Auto-resolve** under **Accounts and cloud > AllDebrid** to use AllDebrid by default for links that match its published rules. This also applies to Quick Play. A match does not guarantee that the file is still available. Turn the setting off to choose AllDebrid manually in the playback options for each eligible link.

When another app shares a link with Android TV, the TV offers **Play directly** and **Send link to AllDebrid** for supported links while you’re signed in. Choose the second option to share the link with AllDebrid, even if you normally use automatic resolution. Local files and direct video links play on the TV.

After connection, select the card again to enable, disable or reset the account. Enable automatic link resolution if you intend to use Quick Play without being asked to resolve a link first.

### Trakt

On Android phones and tablets, open **Menu > Accounts and services > Trakt**. Link your account with the displayed code. Choose **Import history** to bring watched status into your library while keeping existing playback positions.

**Send my viewing history** is off by default. Turn it on to report identified movies and episodes once playback reaches 90%. This includes playback you send to Cast, Kodi or a StreamShare TV. For titles opened directly on the TV, its own Trakt settings apply. Trakt receives the TMDB identifier, the viewing date and, for episodes, season and episode numbers. Past history, private playback, links and personal ratings stay private. Turning this off stops future reports. Disconnecting resets this choice.

StreamShare limits automatic reports for the same title to one per device in 24 hours. If delivery is uncertain, check your Trakt history before adding the title manually.

Choose **Sync collection** to review the number of movies and episodes in your main list, or all your personal lists with Premium. Choose **Add to Trakt** to send their TMDB identifiers and episode numbers. StreamShare skips duplicates, unidentified videos and shows without individual episodes. Links and viewing history stay private. This action never removes titles from Trakt. If you stop, completed additions remain in your collection.

On Android TV, choose **Accounts and cloud > Trakt** to request a device code. Scan the QR code with your phone or enter the code at the address shown on your TV. Confirm the request before the countdown ends. To stop pairing, select **Cancel**. Once connected, StreamShare imports watched films and episodes at startup. Choose **Sync history** to refresh them manually. The TV displays the time of the last successful import and the number of distinct titles it recognized. A failed refresh keeps the previous results for the current session. An existing playback position takes priority over an imported watched status.

To add your library to Trakt on Android TV, choose **Send my collection to Trakt**. Review the movie and episode counts, then confirm **Send to Trakt**. StreamShare combines duplicates across accessible lists and sends TMDB identifiers, season and episode numbers, and available collection dates. It skips unidentified titles and series without specific episodes. You can [identify missing titles](./media-library.md#refresh-media-information) before trying again.

This action leaves playback history and links private. It does not remove titles from Trakt. Choose **Stop** to stop after the current batch. Completed batches remain on Trakt. The summary distinguishes new, updated, existing and unconfirmed items.

On Android TV, **Send watched titles** is off by default. Turn it on to report a film or episode to Trakt when playback reaches 90%. StreamShare sends its TMDB identifier, episode numbers when applicable, and playback percentage. Protected content is excluded. Disconnecting the account resets this choice.

### Backups

On Android TV, open **Settings > Backups** to save a file or use Google Drive. Back up your library before changing TVs or reinstalling the application.

To change accounts, open **Settings > Backups > Google Drive** and select **Logout**. This stops automatic backups on this TV and keeps the existing copies in the original account. Select **Link Google Drive**, choose the account you want and check the address shown above the backups. To see the same copies on another device, use the same Google account.

Open **Backups**, connect Google Drive if requested, then choose **Create a backup** and select the data to include. Keep the backup password safe. A protected backup cannot be restored without it. To restore data, choose an available backup, enter its password when required, and review the data to restore before confirming.

Before restoring, compare the recommended free space with the space available on the receiving device. A library can take up several times the size of its backup while it is being rebuilt. On TV, check the updated estimate after choosing categories. If the file size is unknown, the app can only show available space. If storage is too low to start, free at least the amount shown and try again.

For Google Drive copies, follow the download and file check before the library is restored. During preparation, the item count can increase before a total is known. Keep the application open until it confirms completion.

#### Restore on a different device

Update StreamShare on the receiving device. Open **Backups** on Android TV or **Menu > Backup and migration** on a phone or tablet. Sign in to the same Google Drive account or open a backup file. Choose the date and source device. New copies show the device type, model and a short installation code. **Auto** identifies scheduled copies. Older copies may only show the platform or date.

Enter the password used to create the copy, even for an automatic backup. The receiving device keeps its own backup schedule. To start automatic backups there, set them up separately. Each schedule manages only its own copies.

When moving between TV and mobile, StreamShare can restore personal lists, favorites and viewing progress for matching titles, compatible preferences and optional Live TV sources. Review services and extensions before using them. Device-specific settings, paired devices, account sessions, extension code and permissions stay on the original device. Reconnect playlist addresses for future updates.

- On TV, check the selected categories before confirming. Restoring lists, favorites or history replaces the selected categories. Keep a backup of the current TV first.
- Phones and tablets merge the library and keep the latest viewing progress. Review imported preferences before applying them.

#### Include Live TV in an encrypted backup

On Android TV, phones and tablets, select **IPTV · Online playlists and Xtream accounts** when creating a password-protected backup. You can also select it when setting up automatic backups. Existing schedules keep their original selection. To include Live TV, stop the schedule and set it up again. If parental controls are locked, unlock them first.

This option saves online M3U and XMLTV addresses, Xtream sign-in details, ordered favorite channels, pinned groups, parental restrictions and manual guide and title matches. Only share a copy with someone you trust. Local playlist and guide files, downloaded catalogues, programme data and the parental PIN stay on the original device.

Select the IPTV option again when restoring on any supported device. StreamShare adds missing sources and refreshes them online. An existing playlist or account keeps its settings. Reopen local files on the new device. If needed, enable HTTP or automatic TMDB matching again for each restored source under [Live TV](./media-library.md#connect-an-xtream-codes-account).

#### Schedule encrypted backups to Google Drive on Android TV

With Premium, open **Backups**, select **Google Drive**, connect your account and choose **Enable** under **Automatic backup**. Choose daily or weekly checks, keep 3, 5 or 10 copies, then enter and confirm a password of at least eight characters. Keep the password somewhere safe. You need it to restore a copy, including on another TV.

The first backup runs when the TV has a connection and enough space. Timing depends on Android. Subsequent checks upload changes to your lists, favorites, viewing history and compatible settings. Use a manual backup to include other accounts, extensions or services. Automatic backups do not synchronize changes between devices.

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

### Backup and migration on Android phones and tablets

Open **Menu > Backup and migration** and choose where to keep your backup.

- Under **On this device**, choose **Create a backup** to save a file or **Import Backup** to restore one.
- Under **Google Drive**, sign in to access StreamShare’s private folder. When connected, choose **View backups** to create a new copy or select a dated copy to restore.

To switch Google accounts on a phone or tablet, select **Disconnect** under **Google Drive**, confirm and sign in again. Disconnecting stops automatic backups on this device. Existing copies remain in the original account. Set up automatic backups again after switching accounts if needed.

Use a password of at least ten characters for a new backup. Keep the password somewhere safe. The backup includes your personal lists, favorites, personal ratings, saved sections, viewing history, preferences, service and Kodi addresses, and the names of unprotected extensions. To include Xtream sign-in details and online playlists, select the [Live TV option](#include-live-tv-in-an-encrypted-backup). Video files, other account sessions, paired devices, extension code and permissions stay on the original device.

#### Automatic backups on phones and tablets

With Premium, open **Menu > Backup and migration** and select **Automatic backup** under **Google Drive**. Connect your account and choose a daily or weekly check. Keep 3, 5 or 10 copies. Enter and confirm a password of at least ten characters. Keep your own copy of this password for recovery on another device.

Android schedules the first check when a network connection and enough storage are available. The same data as a manual mobile backup is encrypted. Unchanged data skips upload. After verifying a new copy, StreamShare can remove the oldest copies from this schedule beyond your limit. Manual backups and copies from other schedules are kept.

Check **Automatic backup** for the last successful upload and any action needed. If Premium expires, uploads pause. If Drive access expires, reconnect the original Google account. To change the password or frequency, stop the schedule and set it up again. Stopping removes the saved password from this device and keeps existing files on Drive. Manual backup and restore remain available without Premium.

#### Restore on phones and tablets

Restore only a trusted backup. Check list access for your extensions after merging. Existing service connections are preserved. Recovered addresses appear under **Accounts and services > Remote services** for review. Verify the address before granting access.

After an import, open **Backup and migration** to apply the available home, playback and general preferences or keep your current choices. An update on the same device keeps existing preferences and fills in supported settings from the previous version.

- In **My lists**, a same-device update can recover the HTTPS address of an older playlist. Choose **Refresh playlist** to review changes. Existing links stay in your list because the previous version did not distinguish imported links from manual additions. The address stays on this device.
- In **Devices and remote control**, check each recovered Kodi address before entering any required credentials. Pair StreamShare receivers again when moving to another device.
- In **Extensions**, review each recovered extension. On the same device, you can check a compatible local copy. Otherwise choose a trusted repository or ZIP. Review permissions before installing. Previously disabled extensions stay disabled. You may need to enter settings again.

When restoring older data, a web favorite opens only when you choose **Open web link**. A viewing position whose original source is unavailable can remain in history without a playback button.

### TMDB synchronization

Choose how often StreamShare refreshes information for active series, or start an update manually. Use this when followed series are missing newly available episode information.

On Android phones and tablets, go to **General settings > Series tracking**. StreamShare checks TMDB for broadcast dates when you return to the app. It checks up to 40 started series at a time, at most once every six hours. The default interval for each series is seven days. An announced broadcast can trigger an earlier check. Only the series identifier is needed to look up its schedule.

Choose **Manual** to turn off automatic checks. Use **Library > TV shows > Filters > Tracked shows** and apply. Choose **TMDB air dates > Refresh** to request fresh dates for all started series from your selected sources, including when automatic checks are off. If the connection fails, previously saved dates remain available.

On Android TV, open **Home and languages > TMDB language**. Choose **App language** to follow the menus or select a specific language for your titles and summaries. When a movie or series summary is unavailable in your region, StreamShare looks for another version in the same language, then in English. Select **Never** to disable automatic checks, or select an interval from 1 to 30 days. Under **TMDB series updates**, **Refresh now** works even when scheduled checks are off. Updates cover series you have started. The TV includes TMDB access and accepts an optional personal key under **TMDB posters and details**.

## Content

Use this section to decide where the [Library](./media-hub.md) obtains media.

### Recover sources after a TV update

On the first launch after an update, leave the TV on while the library is converted. The progress screen shows the current step and the number of items processed when available. If storage runs low, free space without clearing StreamShare data, then select **Retry**. Completed steps are retained.

If StreamShare finds sources from a previous installation on the same TV, it shows a summary on first launch. You can close the summary and finish later in Settings.

- In **Addons**, choose **Sources to restore** and review each source and its permissions. Select **Reuse my settings** only if you trust the source with the values you saved. Otherwise the source uses its defaults. If the original files are missing or incompatible, choose a compatible ZIP from the same publisher. Check the version and permissions before restoring. Unlock protected sources first.
- In **Sources and content > StreamShare services**, check the imported address before selecting **Verify**. Confirm the service and sign in again if required. The service receives no searches before confirmation.

Sources previously connected to a development server require a compatible ZIP from the same author. Select **Choose ZIP** beside the source, review the requested permissions and enable it when ready. The TV does not reconnect to the development server.

Previously disabled sources and services stay disabled. You can enable them after review. Cloud backups follow the separate [backup and restore](#backups) process.

### Media Library

On Android TV, open **Sources and content > My lists**. On Android phones and tablets, open **Menu > My lists** to organize links and [import or refresh a playlist](./media-library.md#import-and-refresh-a-playlist-on-android-phones-and-tablets). See [Media Library and lists](./media-library.md) for the role of Main List and the available workflows.

### Remote services on Android phones and tablets

Open **Menu > Accounts and services > Remote services > Add a service**. Enter the HTTPS address of a compatible StreamShare service and select **Verify service**. Check its name and address. Depending on the service, confirm access, enter a username and password or API key, or approve a code in a browser.

For a server on your own network, you can use HTTP with a private IP address or a name such as `server.local`. Select **Allow HTTP** for this address only if you trust the server and network. Searches and sign-in details travel unencrypted. Imported addresses require your approval before use. HTTP streams play only in the built-in player and must come from the same server and port.

For services paired by code, StreamShare renews the session when possible. If you see **Reconnect**, open the service, verify the address and sign in again.

Use **Browse catalog** to [explore the service in your library](./media-library.md#browse-a-source). If asked, select it in **Library sources** to include its films, series and streams. Selected services can receive your searches and title identifiers. Streams from services that require sign-in stay in the built-in player.

- **Disable** pauses access without forgetting the connection. **Disconnect** removes the saved sign-in on this device.
- **Verify or change address** checks a new address before replacing the old connection. Sign in again if required. Your previous credentials are never sent to the new address.
- **Remove service** forgets the service and its connection on this device. Your personal lists remain available.

### Services

Add compatible remote services when content is supplied by a StreamShare service server. Choose **Add a service**, enter its address, select the authentication method required by that service, then connect and save. If the service asks you to pair a device, scan the QR code or open the address shown on the TV. Check the service and code before approving the request.

On Android TV, use HTTPS for remote services. For a server on your own network you can also use HTTP with a private IP address or a local name, such as `http://server.local:4046`. HTTP leaves searches and sign-in details unencrypted. Select **Allow HTTP** only if you trust both the server and the network. The TV asks before first connecting to an imported or restored address. Use HTTPS for other server names.

Review the address first. If the service requires sign-in, enter your username and password or API key, or select **Get a code** and approve it on the displayed page. If the TV shows **Connection required**, select **Reconnect** and repeat the sign-in process.

To move a service on Android TV, choose **Change address**. Enter the new address and select **Verify**. Check the service name and address before confirming or signing in again. The old credentials are never forwarded. StreamShare keeps the previous address until the replacement succeeds. The enabled or disabled setting stays the same. Search again to get playback links from the new address.

An installed service can expose a catalog, browsing sections, search and playback sources according to its capabilities. Return to this section to enable, disable, edit or remove it. If its session is no longer accepted, reset the authentication and connect again.

### Jellyfin

Connect a Jellyfin server to include its libraries as StreamShare sources. Open **Jellyfin**, add a server detected on the local network or enter its address manually, then sign in with a Jellyfin user. Return here to edit the address, change user, reauthenticate or remove the server.

On a phone or tablet, open **Menu > Accounts and services > Jellyfin** and choose **Search the local network**. Select your server to fill in its address. If it does not appear, enter the address manually.

On Android TV, phones and tablets, use HTTPS whenever possible. For a private IP address or a name such as `server.local`, you can confirm HTTP and use **Quick Connect**. Only do this on a trusted network. HTTP leaves session details and video unencrypted. After restoring a TV backup, enable local HTTP servers again to confirm access.

For Jellyfin and remote services, permission applies only to the selected address and port. A `.local` name must resolve to private addresses only. If your device cannot find the name, enter the server’s private IP address.

On Android TV, choose **Quick Connect** and scan the QR code to open the server on your phone. The phone must be able to reach that address. In your signed-in Jellyfin profile, open **Quick Connect** and enter the code displayed on the TV.

If a session expires, choose **Reconnect Jellyfin** when prompted or open **Sources and content > Jellyfin** and select **Reconnect** on the affected server. Verify the address before signing in. The TV keeps a disabled server disabled. Changing the server address or user turns progress sharing off for that connection. A temporary outage leaves your sign-in in place.

To continue watching on other devices, enable **Send progress** for the relevant Jellyfin server before starting playback. This setting is off by default. Jellyfin decides which playback positions to retain. The TV can read positions returned by the server even when sending is off.

### Extension sources

Manage source addons that contribute content to the library. The installed list lets you enable, disable, configure, update or remove an addon when those actions are available. Use **Add** to install from a supported catalog or address. Developer instructions belong in the [addon documentation](/addons/).

After configuring a source, select it from the [Library source picker](./media-hub.md#choose-your-sources) if you want it included in unified browsing.

### Parental control

On Android TV, open **Home and languages**. New installations use **TV language**, which follows the first supported language on the TV and uses English if none is available. You can choose a fixed language at any time. Updates keep your saved language. Addons with a matching translation use it for settings, actions and new messages. If a translation is missing, the original wording remains. Changing the language keeps your saved choices.

An addon can declare that its content is intended for adults. Android TV requires a parental PIN before installing the first adult addon. Enter and confirm a four-to-eight-digit code when prompted. If you already have a PIN, unlock the session with that code. Leaving the app locks the session. Use **Settings > Addons > Show protected addons** to unlock it again. Remove all adult addons before disabling the PIN.

On Android phones and tablets, installing a protected extension requires a parental PIN. Create and confirm a four-to-eight-digit PIN, then review the requested permissions. You can also create your PIN in **Library > Sources**. Use the padlock on **Home** or in **Library** to unlock protected sources or lock them again. To change the PIN, unlock access and open **Menu > Extensions**.

While unlocked, **Home** previews your selected protected sources. Choose **See all** to open a source in **Library**. You can also tap the source under **Library > Sources**. Scroll to load more videos or search within the source. Locking access or leaving the app hides these sources and clears their search results. While unlocked, selected protected sources also receive searches in **All** and **Videos**. Protected titles stay out of favorites and playback history. Private playback stays on this device and closes when you leave the player. Returning to the library from the built-in player keeps your session unlocked. Switching apps or entering picture-in-picture locks it again. Protected extensions that require background tasks are unavailable on phones and tablets.

When parental control is enabled and locked, adult addons and adult-only content are omitted from source lists, browsing, search, playback choices, history and favorites. The installed-addons list displays a notice with an unlock action when adult addons are currently hidden. Public shortcuts that aggregate several sources can remain visible with neutral artwork; opening them still excludes adult results. Unlocking restores protected content for the current application session. On Android TV, use **Settings > Sources and content > Parental control** to configure, change or disable the PIN.

## Playback and Cast

On Android TV, open **Playback and remote** for playback preferences and Client mode. On Android phones and tablets, open **Devices and remote control** from the top of the home screen to connect a player. If two players have the same name, check their network addresses and ports before pairing. Choose **Add Kodi by IP address** if your Kodi player does not appear. Free access includes one Kodi player and one StreamShare TV receiver. Choose **Forget** to free a place. Premium lets you use additional players of either type. Google Cast is available with both plans. Set the [playback destination](#general-settings-on-android-phones-and-tablets) to reuse your preferred device.

### Trailers

On Android TV, open **Playback and remote > Trailers**. On a phone or tablet, open **Menu > Playback preferences > Trailers** and save your choice.

- **In StreamShare** plays the trailer in the YouTube player inside StreamShare. This is the default.
- **Open YouTube** sends the trailer to YouTube or your browser.
- **Always ask** lets you decide each time.

If a trailer cannot play inside StreamShare, choose **Open YouTube** or close the message to return to the title.

### Playback preferences on Android phones and tablets

Open **Menu > Playback preferences**. Choose **Save** to apply your settings to future playback on this device. Remote players use their own settings.

- **Quick Play** opens a single available stream directly. Turn it off to review the stream first. When several streams are available you choose one yourself.
- **Resume playback** starts an unfinished video at the saved position. Turn it off to start from the beginning. An explicit transfer from another screen keeps the transferred position.
- **Next episode** is off by default. When an episode ends in the local player, StreamShare looks for the next available unwatched episode in your library. You have ten seconds to stop or continue immediately. If multiple links are available, choose a stream.
- **Audio** and **Subtitles** set preferred languages when matching tracks are available. Choose **Automatic** to follow the player defaults or **Off** to start without subtitles. **Remember by series** applies manual language choices and subtitle deactivation to later identified episodes. **Forget series languages** clears these choices when you save.
- Choose a playback speed between 0.5× and 2× and a skip interval of 5, 10, 15, 30 or 60 seconds. The skip interval applies to the buttons and double taps on the sides of the video. To change speed for the current video only, tap the speed shown above the timeline.

### Audio and subtitles on Android TV

Use **Playback and remote > Audio language** and **Subtitles** to set your preferred languages. **Automatic** uses the player defaults. Choose **Off** to start without subtitles. During playback, open the controls and select **Audio** or **Subtitles** to choose an available track. For an identified series, the TV remembers your language choices or the decision to turn subtitles off for later episodes. Movies use your general preferences.

If the current stream fails, choose **Change source** to review alternatives for the same title or episode. When several Jellyfin servers have the same name, use the number shown in **Sources and content > Jellyfin** to tell them apart. If you cancel the source selection, an ongoing video resumes and a paused video stays paused.

### StreamShare TV Client

Enable receiving on a compatible StreamShare device when another StreamShare device should be able to select it as a playback target. Choose a recognizable device name, enable receiving and approve the controller when it connects. The same page can revoke an authorized controller or forget a paired receiver.

On Android TV, go to **Playback and remote > StreamShare Client mode**. Give the TV a name you will recognize on the local network and enable receiving. Turn it off to stop accepting remote commands.

Start pairing from your phone with StreamShare open on the TV. Check the device name on the TV and select **Allow** only if you started the request. Enter the two digits shown on the TV into your phone. The request expires after one minute. Select **Refuse** for an unexpected request. To revoke access later, select **Remove** next to the device under **Authorized devices**.

### Devices

On phones and tablets, open **Devices and remote control**. Review any Kodi address recovered after an update, then follow [Configure Kodi](./remote-control.md#configure-kodi) to test the connection. For a StreamShare TV, [pair the two devices](#streamshare-tv-client).

### External players on Android phones and tablets

Open a video’s details and choose **More actions (⋮) > Open with another player**. If several streams are available, select one. Choose a trusted app or stay in StreamShare. To choose every time you play a compatible online link locally, choose **Ask which player to use** under **Menu > General settings > Playback destination**. Quick Play can skip the stream list but still asks for the player.

An external app receives the resolved video link, which may grant temporary access. It does not report playback progress to StreamShare. Personal podcast feeds, authenticated Jellyfin streams, protected extensions, links requiring request headers and offline copies stay in the built-in player.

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
- **Show news** controls whether release news is presented after an update. On Android TV, open **Home and languages > What's new?** to read the latest changes or select **3.14.0** to read the notes for that version. You can still read these notes when automatic display is off.
- On mobile, **Suggest rating and sharing** can offer a sharing prompt near the end of playback; nothing is shared without confirmation, and the suggestion frequency is configurable.

### Performance profile on TV

On Android TV, open **Settings > Performance and display**. Select **Automatic** to adapt to your TV, **Standard** for full visual detail or **Lightweight** to reduce image size and transitions. Changes take effect immediately. In automatic mode the TV may keep detailed images and preload fewer titles.

## Extensions

This section separates everyday extension management from developer tools:

- **Installed** lists extensions already available and opens their configuration or actions.
- On Android TV, choose **Add** on the homepage, then **An addon**, to browse a repository or install a ZIP file.
- **Repositories** on Android TV lets you browse the official catalog, add other publishers and check for updates.
- On TVs with a local CLI port, developers can test changes directly. For phones and tablets, use a ZIP or a signed repository. See [Addon development mode](/addons/guides/development-mode) for the technical workflow.

### When an online catalog is unavailable

On Android, you can install a compatible ZIP even if the source cannot currently load its catalog. Once you approve the permissions, the extension appears under **Installed**. You can correct the source address in its settings if the publisher provides that option.

- On TV, an active online source starts loading its catalog after installation. After correcting the address, save the settings to try again. Choose **Refresh** to retry without changing the settings.
- On a phone or tablet, open **Menu > Extensions**, choose the extension and select **Synchronize Now** when available. Protected sources load only while unlocked.

If a catalog refresh fails, the extension stays installed. Previously loaded titles may still appear, but playback may require a working connection. Downloading a ZIP from a repository or a web address still requires a connection.

### Update an extension on Android

If you installed an extension from a ZIP, choose **ZIP file** on a phone or tablet, or **Install a ZIP archive** on TV. Open a newer package from the same publisher. Check the source of the file yourself. The author name in a ZIP can be copied. StreamShare checks the extension ID, declared author, type and protection level. Review the version change and permissions before confirming. Compatible settings are kept and disabled extensions stay disabled.

If you installed the extension from a repository or linked it to one, open that repository and select **Update**. A ZIP or a different repository cannot replace it. Refresh the repository if the new version is missing.

On Android TV, open **Addons > Repositories** and select the settings icon. On phones and tablets, open **Menu > Extensions > Extension updates**.

- **Automatic** checks trusted repositories about once a day when connected. By default, updates from the official repository install automatically and other repositories only notify you. Choose a different rule for a repository or a single linked extension. An extension’s own choice takes precedence over its repository.
- **Notify only** keeps the checks but stops all automatic installations. **Manual** stops scheduled checks. You can still update individually from a repository.
- **Check now** looks for available versions without installing them. **Update all eligible extensions** also installs updates from repositories set to notify you. It skips manual and protected extensions. Unlock protected extensions and review them individually.
- **Notify after installation** controls the confirmation in your notification center. Recent updates show the previous and current versions.

StreamShare checks the publisher and signature before updating. Changes to access or settings may require your approval. Playback can delay installation. If a check fails, the last verified catalog stays available. A linked extension keeps its settings and remains disabled if you disabled it.

### Browse the official repository on Android TV

Open **Settings > Addons > Repositories** and select **StreamShare · Official repository** with the verified icon. It is included on the TV. **Open Cinema** comes installed and enabled for short films including titles from Blender Studio. You can disable it or remove it and reinstall it later from this repository. Select **Video Podcasts** to add video shows and your own RSS feeds. Review permissions before confirming a new installation.

You can browse the included catalog offline. The TV needs internet access to refresh it, load shows and play online videos. The official repository is available after a fresh installation and does not need to be added to a backup. Addons you choose to install can be included under **Addons** in a backup.

### Add a repository on Android TV

1. Open **Settings > Addons > Repositories > Add repository**. Enter the HTTPS address of a signed StreamShare index, or [send it from a phone](./tv.md#enter-an-address-from-a-phone).
2. Select **Verify**. Compare the full fingerprint with the one the publisher provided through a separate trusted channel. Cancel if it differs or you cannot verify it.
3. Choose **Add** to browse the catalog. Select an addon and review its author, version and permissions before choosing **Install**.

Open a repository to browse its addons. **Search and filter** on the repository list searches every catalog. Inside a repository it searches just that publisher. Enter an addon name, author or ID, then choose a category or **All**. You can also choose a category without entering text.

An addon can appear under several categories. For example, a film collection can appear in both **Movies** and **Documentaries**. **All** counts each entry once. Category counts reflect your search and parental controls.

Select **Refresh** to check now and **Updates** to see available upgrades. You can also open **Updates** from the notification center. Protected updates appear only in the unlocked catalog. If the index expires, refresh it before installing. Removing a repository keeps its installed addons and stops checking that repository for updates.

### Link a manually installed addon on Android

Open the publisher’s repository and select **Link to repository** on the matching addon. The TV verifies the official publisher automatically. For other publishers, check the domain and compare the entire fingerprint with one obtained directly from the publisher. Anyone can copy a name or an ID. Only confirm if you trust this publisher to provide future updates.

Linking preserves the installed version, catalog, settings and permissions. On phones and tablets, select **Update** in the repository to review a newer version separately. On TV, open **Updates**. StreamShare rejects older versions, mismatched identities and a different script or manifest at the same version. An addon already linked to another repository cannot be claimed this way.

### Manage extensions on Android phones and tablets

Open **Menu > Extensions**. Choose an installed extension to change its settings or manage the access it requests. Select **View in library** to [browse its folders and titles](./media-library.md#browse-a-source). If the extension is missing, select it in **Library sources**. The status next to its name tells you whether it is active. **Open Cinema** comes enabled and does not use a free source slot. You can turn it off here. Under **Repositories**, open **StreamShare · Official repository** to reactivate it, add **Video Podcasts** or review an update. You can browse the included catalog offline. Once active, these sources also appear under **Integrated sources** for quick access to their settings and manual refresh.

Under **Repositories and ZIP files**, select a repository to check its available extensions and updates. You can also add a signed repository or choose a ZIP from your device. Review the permissions before activating an extension. Use **Menu > Library sources** to decide which active sources appear together in your library.

### Custom video podcasts on Android

On Android phones and tablets, open **Menu > Extensions > Repositories > StreamShare · Official repository > Video Podcasts**. Activate **Video Podcasts** and choose **My RSS feeds**. Turn on **Example shows** if you want to follow ESOcast HD and Tagesschau 20:00. Select **Video Podcasts** in **Menu > Library sources** to see episodes in the library. All your shows count as one external source together. You can play personal feeds on this device only. Removing a feed removes its episodes. Deactivating Video Podcasts removes your personal feeds and their permissions.

On Android TV, open **Addons > Installed**, choose **Video Podcasts** and select **Configure > Custom RSS feeds**. Use **Subscriptions** to opt into either or both example shows.

Video Podcasts starts empty on new installations. StreamShare checks for new episodes in the background when the app starts if at least six hours have passed since the previous check. On TV this applies to Video Podcasts installed from the official repository. You can also refresh manually.

Enter the public HTTPS address of a video RSS feed. **Verify** contacts the feed provider. Check the show title and the domains that host its videos before confirming. The extension receives episode details and playback references. StreamShare keeps the feed and video addresses private from the extension.

StreamShare keeps up to 50 episodes per personal feed. Choose an RSS 2.0 feed that attaches direct HTTPS video files in MP4, M4V or WebM format as enclosures. Audio-only shows, web pages and feeds that provide video only through Media RSS tags are unsupported. Redirects to another domain are blocked. You can refresh or remove a feed here. Review changes to video domains before accepting them. On TV, after updating, reinstalling or restoring an extension, add your feeds again.

### Automations and playback sharing on Android phones and tablets

Open **Menu > Extensions** to find an installed automation. Choose an action, review its inputs and select **Run**. Some extensions can also run when installed or when StreamShare starts. Check these triggers and the allowed sites before enabling an extension. Automations do not use a library source slot.

If an extension requests playback events, choose **Share playback** and review the prompt. Sharing is off by default. When you allow it, an extension can receive titles and media identifiers for online films and episodes recognized by TMDB, and playback progress if requested. Playback links, personal RSS feeds, local files and protected content are excluded. Only grant access to extensions you trust.

Choose **Stop sharing playback** to revoke access. You will need to grant access again if you disable, update or change the configuration of the extension.

### Playlist access on Android phones and tablets

In **Menu > Extensions**, choose **Playlist access** for an active extension that offers actions or responds to events. You can create your main playlist here. New playlists start private unless an extension created them.

- **Read** shares titles and full playback links. Links can contain private information. Only share with trusted extensions, which may send data to their allowed sites.
- **Modify** also lets the extension add videos, request artwork for identified titles and remove videos, including clearing the playlist.
- **None** stops access. Use **Remove all access** to withdraw all playlist permissions for this extension. Choose **Save** to apply your changes.

Premium lets you share additional playlists. **Create playlists** is a separate permission that allows the extension to create and modify new playlists. Turning it off leaves permissions on previous playlists unchanged. When Premium expires, access to additional playlists and creation pauses. You can still revoke permissions.

Disabling, updating or reconfiguring an extension resets its access. Restoring playlists also resets sharing. Personal feeds, downloaded files and protected sources remain outside playlist sharing.

### Sharing with an extension on Android TV

Open **Addons > Installed > Permissions** for an active extension. Sharing starts off. For each playlist, **Read** shares its titles and links. **Modify** also allows adding and removing videos, including clearing the list. Choose **None** to revoke access. Creating new lists has its own switch where available. Only share lists with extensions you trust.

Extensions that request playback events have a separate switch. Events can include the title, media identifiers and playback progress. Playback URLs and protected media are excluded. Protected extensions cannot request these additional permissions. Refresh a catalog to get new titles without changing your sharing choices. Updating or reinstalling the extension resets sharing. Review the requested domains before accepting an update, then grant access again only where needed. Restoring lists also requires a fresh review of list access.

Disabling an extension suspends its access. Open its **Permissions** while it is disabled to revoke an existing permission before you enable it again.

## Appearance

To hide [**Live TV**](./media-library.md#live-tv-on-android) from the main navigation on this device, turn off **Navigation > Show Live TV**. On Android TV, look under **Home and languages**. On Android phones and tablets, open **Menu > General settings** and save your changes. Your playlists, favorites and reminders stay available. You can still add a source from **Home > Add > Live TV**.

On Android TV, open **Home and languages > Customize home**. On Android phones and tablets, choose **Menu > Customize home**.

- show or hide new episodes and series to continue;
- show or hide playback history;
- show or hide latest movies and latest series;
- show or hide popular media, source shortcuts and favorites;
- move homepage sections up or down.

Each selected video extension with available titles can have its own row on Android TV, phones and tablets. Unlock protected sources to customize their rows. In **Customize home**, move the row or hide it independently. Hiding a row keeps the extension available in the library.

**Discover** appears at the end of Home by default. Use the arrows to browse suggestions. On Android TV, choose **Discover Client mode** to set up playback from the StreamShare mobile app. If Client mode is already on, choose **Manage Client mode** to review paired phones. **Get the mobile app** displays a QR code for Google Play. In **Customize home**, move **Discover** or turn it off.

These choices change the organization of the current device; they do not enable or disable the underlying content sources.

## Support

Choose **Privacy and credits** under **Settings > Diagnostics and help** on Android TV or **Menu > Help and diagnostics** on phones and tablets. You can read the policy offline, check which information is shared with services you use and find the publisher’s contact details and media credits. To view the online policy, scan the QR code on TV or tap **Read the policy online** on your phone or tablet.

On Android phones and tablets, go to **Menu > Help and diagnostics** to open the user guide, review release news or report an issue. Reports on GitHub are public. Remove personal details from screenshots and messages.

Choose **View diagnostics** to review app and Android versions, storage, permissions and backup status. You can optionally include counts of visits and actions on the Premium page. The report excludes media titles, links, accounts and playback history. Choose **Save report** for a local file or **Share** to select a recipient. Nothing is sent automatically.

On Android TV, open **Diagnostics and help** and scan the help code with a phone to open the guide. Choose **Report an issue** for the issue tracker. Review the startup timings and app and Android versions shown on screen before saving a diagnostic file. The file also includes counts of Premium page visits and actions, grouped by where you opened the page. These counts exclude titles, searches and account details. Saving creates a local file only. You choose whether to attach it to a report. If the TV has no file picker, you can copy the displayed values manually.

To reload artwork, choose **Clear image cache** and confirm. This keeps your library and playback history.

Open **Documentation** to consult the maintained StreamShare guides on the documentation website. Use **Report an issue** when you need to describe a reproducible problem or suggest an improvement; include the application version and the shortest sequence that reproduces the problem. On TV, both destinations display a QR code that can be scanned with a phone when no suitable browser is available.

## System

### Cache

On TV or mobile, use [Support](#support) to clear the image cache and reload artwork on demand. Your offline videos and viewing history are kept. Clearing a cache can help refresh stale artwork or descriptions, but the information may need to be downloaded again.

### System logs

Use [diagnostics](#support) to review and share a report when requesting help.

### Information

View the installed application version and other information useful when requesting support or checking compatibility.
