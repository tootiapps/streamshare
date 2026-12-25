---
title: Media Library and lists
description: Organize the personal lists exposed by the Collection source.
---

# Media Library and lists

Lists organize video links in **My collection**. Identified movies and series also appear in their respective sections when your collection is selected.

- On Android phones and tablets, open **Menu > My lists**.
- On Android TV, open **Settings > Sources and content > My lists**.

## Browse a source

Open **Library > Sources** and choose a source. If an extension provides folders, open them to browse its categories, series and seasons. Select a title to see its details and available streams. On a wide tablet, the details appear beside the results.

On Android phones and tablets, tap a name in the path to return to that level. When the source supports search, use the search field at its top level to look across folders. For a public catalog, choose **See all** to use the usual library filters and save a filtered section to your favorites. Protected content is available only while unlocked and cannot be saved to favorites.

## Main List

The main list is created automatically. You can rename or clear it. It cannot be deleted. When you share a link with StreamShare on a phone or tablet, choose which list to save it to.

## Account limits

The free plan includes the main list. Premium allows additional lists. If your subscription expires, the additional lists stay on the device. You can still rename, clear or delete them. Restoring Premium makes their remaining links available again.

## Manage lists

Choose **New list** to create a list. Open a list to browse its contents, rename it, clear it or delete an unprotected list. Clearing removes the links and keeps the list. Deleting a list also removes its saved sections and extension permissions. Links in other lists remain available.

On Android phones and tablets, choose **Manage links** to search by title, copy or move an entry to another list, or remove one link. Removing a link from a linked playlist does not change the provider’s copy. The next refresh can bring it back. If you see **Previous additions**, you can move links from an earlier installation to the list of your choice.

## Add content

On Android phones and tablets, open **My lists**, choose a destination and select **Add video**. In a video’s details, choose **More actions (⋮) > Add to a list**. You can also choose **Add to a list** after sharing an HTTPS address with StreamShare. Choose the original link you want to keep. A link that expires will need a replacement.

Check whether the destination is [shared with an extension](./settings.md#playlist-access-on-android-phones-and-tablets) before saving private links. Authorized extensions may read them.

### Older HTTP links

When you upgrade, StreamShare keeps older HTTP video references and their viewing history. An HTTP address in a personal list cannot start playback. Check with your provider for a working HTTPS address before replacing it.

- **Phone or tablet** — Open **Menu > My lists**, select the list and choose **Manage links**. Open the entry marked **HTTP**, enter its HTTPS address and tap **Save**.
- **Android TV** — Choose an available HTTPS stream for the title, or [add a new link](./tv.md#add-content-on-android-tv) from Home.

The [Live TV HTTP setting](#check-playlist-compatibility) applies only to the selected TV playlist. A [local server](./settings.md#services) has its own permission.

### Import and refresh a playlist on Android phones and tablets

1. Open a list and choose **Import playlist**. Pick a file or enter a direct HTTPS address. Use an M3U playlist, a JSON list or one address per line in a UTF-8 text file. The limit is 8 MiB and 25,000 entries. An HLS video manifest is a single stream and cannot be imported as a list.
2. Review the titles and counts. On Android TV, phones and tablets, ordinary lists accept HTTPS video links. See [older HTTP links](#older-http-links) for entries recovered during an upgrade. The separate HTTP option for Live TV applies only to the selected IPTV playlist. Duplicate links in the same list are ignored. Player-specific playlist options are not applied.
3. Choose **Merge** to keep existing links, or confirm **Replace contents** to keep only the imported entries. Replacing from a file removes the previous refresh address. Each list can have one linked address.

For a linked list, select **Refresh playlist** to check for changes. Confirm the preview to add new links and remove entries that disappeared from the feed. Links you added separately stay in the list.

Use **Unlink playlist** to forget the refresh address while keeping the videos. A saved refresh address stays on this device. After restoring a backup, link the playlist again if you want to refresh it.

### Keep a linked playlist up to date

On Android TV, phones and tablets, open the linked list in **My lists** and choose **Automatic refresh**. New links to playlists are checked every 24 hours by default. Previously linked lists stay on **Manual** until you choose a schedule. You can check hourly, every 6, 12 or 24 hours, or weekly. Choose **Manual** to stop automatic checks without removing the address.

StreamShare checks for overdue updates when you open the app. Android may delay background checks until a network is available. To check immediately, choose **Refresh now** under **Automatic refresh** on TV, or **Refresh playlist** on a phone or tablet.

A successful check adds new videos and removes links that disappeared from the playlist. Links added separately are kept. If the playlist is unavailable, empty or incompatible, you keep the previous videos. Open the list to see the last successful check or an error.

### Add content on Android TV

On Android TV, open [Add](./tv.md#add-content-on-android-tv) on the homepage.

- Choose **A video** to save an individual video link. Playing it without saving leaves your list unchanged.
- Choose **A playlist** to import an M3U or JSON file or enter a playlist address. Review the destination and number of videos before you confirm. This adds entries to the selected list.

Compatible addons can also add items to lists you authorize. See [sharing with an extension](./settings.md#sharing-with-an-extension-on-android-tv) for TV permissions and the [list API guide](/addons/guides/lists) for developers.

## Live TV on Android

Use **Add > Live TV** to watch channels from your own extended M3U playlist or Xtream Codes account. Live TV keeps channels separate from movies and series. No channels are included.

1. Select **M3U**. Choose a file or enter an HTTPS address for the playlist. You can also supply an XMLTV guide as a file or an HTTPS address. Compressed XMLTV guides in GZIP format are supported.
2. Select **Check** and review the number of channels. If your playlist suggests a guide, choose **Use suggested guide** only if you trust the displayed host.
3. Select **Add**. Choose a channel to watch it live. Use the heart to save favorites, or narrow the list by group or channel name.

Open **Live TV** in the main navigation to see the guide. If you have no playlists yet, choose **Add TV source**. You can [hide the shortcut](./settings.md#appearance) on each device. Manage or remove playlists in **Options > TV sources**.

Open **Search** to choose playlists, groups and favorite channels. Android TV shows the choices in vertical columns. On phones and tablets, tap a selector to open its list. The playlist selector appears when you have more than one playlist. Select **All lists** to browse every playlist together.

Choose one or more playlists, then one or more groups. You can leave the search field empty. The counts update as you make changes. Select **Apply** to filter the current view. The number on the search button counts the active filters, including any search text. **Reset** followed by **Apply** brings back all accessible channels. The guide remembers playlists, groups and the favorites filter on this device. Search text stays only for the current visit. If a channel appears in several playlists, each copy keeps its own guide, playback options and parental controls.

StreamShare checks for updates daily when connected. Use **Options > Refresh** to update the selected playlists immediately. A background update keeps live playback running and retries incomplete sources. If a playlist update fails, its previous channels remain available. [Include Live TV in an encrypted backup](./settings.md#include-live-tv-in-an-encrypted-backup) to transfer online sources and favorites.

### Connect an Xtream Codes account

Choose **Xtream Codes** in **Add > Live TV**. Enter the server address including its port if needed, your username and your password. Choose **Check**, review the number of live channels, then select **Add**. StreamShare requests the channel groups and TV guide from the same provider. Live channels and supported replay programmes stay in **Live TV**.

The provider’s on-demand movies and series appear in **Library**. Use **Sources** to select the Xtream account if it is missing from your results. A matching TMDB identifier lets you choose between streams from different sources on one title. Open a series to load its seasons and episodes. Xtream streams play in the built-in player on this device.

To browse provider categories on Android TV, open **Library > Sources** and choose the Xtream account. On a phone or tablet, select the account in **All lists**, then choose a category below the filters. A title can appear in more than one category. Choose **Movies** or **TV shows** to narrow the results.

Turn on **TMDB matching** when adding an account or later in **Live TV > Options > TV sources > TMDB** for the selected account. This optional setting sends up to 30 unmatched titles with their years to TMDB when enabled and on each refresh. It does not send stream addresses or account details. StreamShare accepts only a unique match for the title or original title, release year and media type. You can still watch titles that have no year or no clear match.

To fix a missing or incorrect match, open **Live TV > Options > TV sources > TMDB > Edit matches** for the selected account. Choose **Movies** or **TV shows** and search your catalogue. **Unmatched** narrows the list to titles without an ID. Select a title, edit the search text if needed, then search TMDB. Check the year and description before confirming. You can do this even when automatic matching is off.

A correction applies to that entry and, for a series, its episodes. **Unlink** keeps the entry separate from TMDB matches across refreshes. **Undo correction** restores the provider or automatic match when available.

The catalogue refreshes with the account. To request an update, select the account in **Live TV** and choose **Options > Refresh**. A failed catalogue download keeps the last successful list. Titles marked as adult and accounts protected as a whole are excluded from the general library. Removing an account removes its streams from the library.

Use the server address supplied by your provider, without a playlist filename or sign-in details in the address. Prefer HTTPS. The app keeps the account credentials encrypted on this device for automatic updates. To update a password, add the same server and username again. Remove the playlist in **Options > TV sources** to remove its saved access.

### Save live channels and groups

Use the heart beside a channel in the channel list, in a programme’s details or in the player’s channel list. To see only saved channels, choose **Search > Favorite channels > Apply**.

On Android, find your saved channels in **Favorites** alongside saved titles and sections. **Favorite channels** also appears on Home when you have at least one accessible favorite. Channels appear in your saved order. If a guide is available, each card shows the current programme and its progress. Select a channel to watch live and switch between favorites across playlists. With **Live TV** visible in navigation, choose **TV guide** to browse the schedule without starting playback. Look at the end of the row on TV or beside its heading on phones and tablets. Use **Customize home** to move or hide the row.

With at least two visible favorites, select **Options > Reorder favorites**. Use the up and down arrows to move channels. Reorder across playlists with **All lists**, or select a playlist to move only its favorites. The full guide keeps each provider’s channel order.

In **Search**, the available groups reflect your chosen playlists. Type part of a group name to narrow the choices. A group shared by several selected playlists appears once. Use its heart to pin it near the top next time you open the filters. **Groups · Favorites** shows your pinned groups. Pinning applies to the selected playlists and leaves individual channel favorites unchanged.

On Android TV, Page Up and Page Down cycle through groups from the channel list or grid.

### Find a channel or programme

In **Live TV**, select **Search** and enter a channel name, number or part of a programme title. On Android TV, choose the microphone to dictate or press OK in the field to type. Search uses the selected playlists, groups and favorites filter. Locked channels and their programmes stay hidden. You can search channels even without a guide.

Select **Apply** to see matching channels in the list or TV guide. Select a channel to watch live. Matches for current broadcasts, upcoming programmes and available replays appear below their channel. Select a programme to read its details, watch the channel live or choose **Replay** when available. For broad searches, refine the title to go beyond the first 60 programmes.

### Programme reminders and favorite shows

Open a programme in the guide or search results. Choose **Remind me 5 min before** for one upcoming broadcast, or **Follow show** for every upcoming airing with the same title on that channel. Repeats count. A change to the title in the guide can prevent a match. Following a show and setting a reminder for the same broadcast gives you one alert.

Use **Live TV > Options > Reminders and shows** to see upcoming reminders and followed shows across playlists. Choose **Cancel reminder** or **Unfollow** to stop them. Following a show continues even when the guide has no further airings. Protected channels are excluded.

Reminders stay on this device. Enable notifications to receive them outside the app. Delivery depends on your device and may be delayed. Reminders never start playback. You can choose **Watch live** yourself.

### Preview live channels

Choose **Display mode** to switch between **List with preview**, **Compact list** and **TV guide** when a schedule is available. StreamShare remembers the selection on this device.

On Android TV, **List with preview** opens by default. Pause briefly on a channel to preview it with sound. Use the speaker button at the top of the guide to mute or unmute previews. StreamShare remembers your choice on this TV. Press OK to watch full screen with normal audio. Press Back to return to the first channel, then Back again to reach the group selector. Press Down there to return to the channel you were browsing.

On phones and tablets, the guide opens first if available. Switch to **List with preview** and tap a channel for a silent preview. Tap the video to watch full screen.

Previews use your connection and may count towards your provider’s stream limit. Choose **Compact list** to browse without video. Previews never change your last watched channel.

### Send live TV to another screen

On a phone or tablet, open the live player and choose **Send live TV**. Local playback stops so the phone does not keep a second stream open. Select a receiver and review the confirmation. Only proceed if your provider allows playback on that device. Replay and PIN-protected channels are excluded.

- **StreamShare TV** — Open StreamShare on the TV, enable Client mode and pair it with the phone. Add the channel to the TV’s own playlist. The phone sends a channel reference. The TV uses its own access details and needs exactly one unprotected match with the same channel name and guide ID. Check both playlists if the TV cannot find a unique match.
- **Google Cast and Kodi** — Only available for simple HTTPS links from an M3U playlist. Review the exact link shown and confirm only if it is public. Xtream accounts, custom access headers and links with query parameters are excluded. Refresh older playlists to check compatibility.

If a channel opens on your phone but fails in Kodi, check that **InputStream Adaptive** is enabled in Kodi and that both devices are on the same local network. StreamShare can then send Kodi temporary playback instructions for the public link you confirmed. Kodi still streams the video directly from the provider.

After sending, use the remote controls to pause, resume or stop playback where supported. If the receiver does not confirm playback, check the TV before trying another stream. A slow connection may still start playing.

### Pause live TV

Pause a full-screen channel and press Play to continue. Where seeking is available, the time next to the bar shows how far you are behind live TV. Choose **Go live** to catch up immediately. On Android TV, Left and Right skip ten seconds while the delayed playback controls are visible. Press Back to hide them, then Right to open **Options** and select **Go live**. If your remote has a Menu key, it opens **Options** directly. On phones and tablets, use the ten-second buttons.

Choose **Live TV > Options > Live TV controls** on each Android device.

- **Automatic** uses the channel’s rewind window first. During a pause and delayed playback, compatible unencrypted HLS channels can also use temporary storage. This continues to use data.
- **Provider only** keeps the pause and rewind options the channel offers without saving video locally.
- **Off** keeps playback live and disables pause and rewind.

The channel’s own rewind window is available without Premium in both pause modes. Automatic mode can extend it locally to **5 minutes** for free. With **Premium**, choose a target of 5, 15, 30, 60 or 120 minutes. The default is 15 minutes. You can also choose a storage limit from 512 MiB to 8 GiB or leave it on **Automatic**, and select internal or removable storage. If the selected drive is unavailable, only the channel’s own rewind window is available.

Check **Available buffer** before pausing. Automatic storage uses at most a quarter of free space, up to 8 GiB or 512 MiB on low-memory devices. All limits leave 1 GiB free. If there is too little space, local time shifting is unavailable. The player estimates the available time from the stream’s bitrate. Higher bitrates can shorten it. When the buffer fills, the oldest footage expires first. Resume before the limit to avoid missing part of the programme.

The temporary video is discarded when you return to live TV, switch channels or leave playback. PIN-protected channels, encrypted streams and previews do not use this local buffer. A connection loss can interrupt delayed playback.

### Change channels while watching

Use **Channels** in the player to browse the current list while the video keeps playing. Choose a channel to switch or go back to keep watching. If you filtered the guide by group, search or favorites, the player uses that selection.

- **Android TV** — In full screen, Up and Down change channels even when the information bar is visible. Press OK to show the bar, then OK to pause or resume. Left opens **Channels** and Right opens **Options** unless the delayed playback controls are visible. To switch back, choose **Last channel** in **Options** or use the dedicated key on your remote. On remotes with number keys, enter a unique channel number and press OK or wait briefly.
- **Phones and tablets** — Swipe up for the next channel or down for the previous one. Tap the video to show the channel controls. Tap the history icon to switch back.

When you reopen **Live TV**, the guide checks the last channel watched in each playlist and returns to the most recent one in your selection. In the channel list on Android TV, press OK to watch it full screen. Protected channels and streams that failed to start are excluded from this history.

If the connection drops, StreamShare retries temporary network failures with increasing delays. Pause or leave playback to stop retrying. If the channel remains unavailable, use **Refresh** in the player to try again. Check your subscription if access is denied.

### Choose audio and subtitles

On Android TV, press Right to open **Options**. If you see the ten-second shortcuts, press Back first. On phones and tablets, tap the video and select the settings icon. Choose an **Audio** track or select a language under **Subtitles**. Choose **Off** to disable subtitles. Each section appears only when the channel offers a choice. Changes take effect during playback. Switching channels restores the default selection for the new channel.

### Check playlist compatibility

Use HTTPS whenever possible. HTTP is off by default for each playlist on Android TV, phones and tablets. If your provider requires HTTP, select **Allow HTTP for this playlist** before checking the list. For a saved playlist, select it in **Options > TV sources**, then choose **HTTP** and confirm. The setting covers the playlist, guide, logos and channel streams. It does not apply to other playlists. Turning it off hides HTTP channels and logos.

HTTP lets others on the network read or change the data, including links, sign-in details and video. Only enable it for a source and network you trust.

**Check** shows the number of skipped entries. A successful import confirms that StreamShare can read the list. Individual streams may still require access from your provider.

StreamShare supports HLS, MPEG-DASH and MPEG transport streams, subject to your device’s audio and video capabilities. Choose the channel playlist when importing. A link to an individual HLS stream belongs inside that playlist.

### Browse the TV guide

Choose **Display mode > TV guide** if your playlist has a programme guide. Each row follows one channel and each programme spans its scheduled duration. The pink line marks the current time. Use the date arrows to change days and **Now** to return to the live schedule.

- On Android TV, move left or right between programmes and up or down to compare channels at the same time. Press OK to read the description, save a favorite or choose **Watch live**.
- On phones and tablets, swipe horizontally to move through time. Tap a programme for details. Tap a channel name in the grid to start playback.

**Watch live** always opens the current broadcast, even when viewing a past or future programme.

### Watch a past programme

Move back in the guide and open a finished programme marked ↺. Choose **Replay** to watch the archive or **Watch live** to join the current broadcast. Use the same live button in the replay player to return to the channel. Seeking depends on the stream.

Replay requires both a programme listing and archive access from your provider. The guide shows up to seven previous days, limited by the available listings and each channel’s replay window. A guide alone does not provide any recordings.

### Match guide channels

The guide uses local time and applies any time correction supplied by the playlist. **Options > TV sources** shows how many entries have programmes in the guide.

If programmes are missing, check the channel identifiers first. StreamShare can also recognize common quality suffixes and match a unique channel name. You can still watch a channel without a guide.

To correct a match, select the playlist in **Options > TV sources** and choose **Match XMLTV channels**. Find the channel, then search the guide by name or identifier and choose the correct entry. StreamShare may need to download the guide again. Your choice takes priority during updates to the same playlist and guide. Choose **Automatic matching** to undo it. Changing the guide address clears manual matches for that playlist.

If a parental PIN is set, unlock the session before changing HTTP access or guide matches.

### Control access to channels

Open **Options > TV sources** and choose **Parental controls**. Create or enter your StreamShare parental PIN, then select the entire playlist, groups or individual channels to protect. Group rules also cover new channels added to that group. Use the padlock to end the unlocked session.

Locked channels are hidden from the guide, search, favorites and channel switching. StreamShare also hides channels with recognized adult markers. Providers can omit these markers, so check the playlist and protect any additional channels yourself. If a provider changes channel identifiers or group names, review your rules again.

## Refresh media information

On Android phones and tablets, open a list and select **Identify with TMDB**. Review the number of unrecognized entries with a year before starting. StreamShare sends the extracted titles to TMDB and keeps the playback addresses private. Only a unique title, type and year match is used. Items already matched keep their progress and favorites. You can stop the scan and keep completed matches.

On Android TV, open **Settings > Sources and content > My lists** and select **Match my library with TMDB**. To scan one list, open its actions and select **Identify with TMDB**. Review the number of eligible links before starting. StreamShare searches TMDB for missing matches in accessible lists. It accepts a unique match for the title, media type and year. Titles with missing years or ambiguous results stay unidentified.

Choose **Stop** to interrupt the scan. Saved matches remain available, so the next scan can skip them. You can then [send identified titles to Trakt](./settings.md#trakt).

See [Media information and TMDB](./media-metadata.md) to understand matching and refresh behavior.
