---
title: TV application
description: Public overview of the remote-friendly StreamShare television experience.
---

# TV application

The TV application brings StreamShare discovery and playback to a large screen. It is designed for a directional remote: move between controls, press **OK** to select, and press **Back** to return to the previous screen.

## Set up your library

When **Welcome to StreamShare** appears on Android TV, choose how you want to get started.

- **Explore home** opens the homepage. Watch a short film by [Blender Studio](https://studio.blender.org/films/) without setting up a source. Playback requires an internet connection.
- **Add content** opens the same four choices available from **Add** on the homepage.
- **Restore backup** opens the file and Google Drive options. Enter the backup password if required and review the selected data before confirming. Restoring lists replaces the lists on this TV. You can also restore later from **Settings > Backups**.

The TV includes a short film playlist and checks for updates in the background. The films stay separate from your lists and do not count towards your source limit. Open **Settings > Sources and content > My lists > Short films · Blender Studio · M3U** for the playlist address, QR code and visibility option. Choose **Customize** on the homepage to move the row.

## Add content on Android TV

Choose **Add** on the homepage at any time.

- **A video** opens local or USB storage, or lets you enter a video link. Grant access to videos if prompted. For a link, choose **Play** to watch without saving or **Save** to keep it in your list.
- **A playlist** lets you import an M3U or JSON file or enter a playlist address. Choose a destination if several lists are available. Review the number of videos before adding them. This preserves existing entries. Creating an additional list requires Premium.
- **An addon** lets you [browse the official catalog](./settings.md#browse-the-official-repository-on-android-tv), open another repository or install a ZIP file. Review the requested permissions before installing.
- **A server** lets you connect to Jellyfin or a StreamShare service. For Jellyfin, search the local network or enter the server address, then use Quick Connect or sign in with your Jellyfin account.

For M3U lists, the TV keeps group names and logos when available. It reports skipped RTMP and SRT links and ignores player-specific options. Only import channels you have permission to watch.

Use **Settings > Sources and content** to manage lists and servers. Use **Settings > Addons** to manage installed addons. Highlight an address field and press **OK** to open the keyboard, or send an address from your phone.

## Enter an address from a phone

Connect your phone and TV to the same local network. Select the phone icon beside a video, playlist, server, service, bookmark, addon ZIP or repository address. Scan the code with your phone camera within two minutes. Open the page in your browser and allow local network access if prompted. Enter the address and choose **Send to TV**.

The phone encrypts the address before sending it to the TV. Compare the domain and six digits on both screens. If they match, choose **Use address** on the TV. Review the filled field before saving or connecting. Cancel if the domain or code differs. Each code accepts one address. Playback reception can stay off.

If the TV shows no number, check your network permissions and scan a fresh code. Some browsers block local transfers or warn before opening a new tab. You can always enter the address with the TV keyboard. If you have **StreamShare Input** on Android, select that option on the TV and scan the new code inside the app.

## Find a feature

- [Homepage](./homepage.md) provides shortcuts for resuming and discovering media.
- [Remote control](./remote-control.md) controls another compatible playback target.
- [Media Hub](./media-hub.md) brings together the content sources selected on this TV.
- [Settings](./settings.md) connects accounts, sources and playback devices.

When a screen contains more content than can be shown at once, keep moving in the desired direction to reveal it. The highlighted control indicates where the next action will apply.

## Search by voice or keyboard

Open **Search** in the [Media Hub](./media-hub.md). Select the microphone to dictate a title if your TV supports voice input. To type, highlight the search field and press **OK** to open the keyboard. You can also move straight to the filters without opening the keyboard.

## Play on this TV

Choose this TV as the playback target when opening a media source. Playback opens in the television presentation and can be minimized when you want to return to the application without ending the current session.

Receiving playback from another StreamShare device can be enabled under **Settings > Playback & Cast > StreamShare TV Client**. The same section manages which controllers are authorized on the local network.

## Performance profile

On television builds, open **Settings > Experience > Performance profile** to
balance visual quality and interface responsiveness for the current TV:

- **Recommended by the app** follows the default selected for the installed release.
- **Automatic** adapts the profile to the TV's available resources.
- **Standard** keeps the complete visual presentation.
- **Lightweight** prioritizes responsiveness by reducing visual complexity and
  display detail where appropriate.

The selected preference is stored on the TV and does not affect mobile devices.
StreamShare displays the profile that is currently active and asks for a restart
when a change must be applied to the entire interface.
