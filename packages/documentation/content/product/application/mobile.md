---
title: Mobile application
description: Public overview of StreamShare for phones and tablets.
---

# Mobile application

The mobile application lets you browse your content, start playback locally or on another screen, and control a compatible playback target from a phone or tablet.

On a new Android installation, open **Home** and select a short film from **Open Cinema** to try playback. The films stream online. You can hide the row in **Customize home** or disable the extension in **Menu > Extensions**. It does not use either of your two free external source slots.

## Find a feature

- [Homepage](./homepage.md) provides shortcuts for resuming and discovering media.
- [Live TV](./media-library.md#live-tv-on-android) opens the guide from the main navigation on Android. Choose **Add TV source** to get started with your own channels.
- [Remote control](./remote-control.md) controls a Kodi device, Chromecast session or StreamShare receiver.
- [Library](./media-hub.md) brings together the content sources selected on this device.
- [My lists](./media-library.md) organizes personal links and lets you import and refresh playlists on Android.
- [Remote services](./settings.md#remote-services-on-android-phones-and-tablets) lets you connect and browse a compatible catalog.
- [Backup and migration](./settings.md#backup-and-migration-on-android-phones-and-tablets) helps you recover your library and preferences, review Kodi addresses and reinstall compatible extensions on another Android device.
- [Settings](./settings.md) connects accounts, sources and playback devices.

## Add content on Android

Choose **Add (+)** on the home screen. Paste an HTTPS video link to play it, save it to a list or download it. For a list of videos, choose **Import a playlist**. For channels and a programme guide, choose [**Live TV**](./media-library.md#live-tv-on-android). **Open a file** lets you select a local video. **On this device** opens your files and downloads.

Choose **Extensions** to browse repositories or install a package. Choose **Accounts and services** to connect a server or manage an account. Review each source and its permissions before granting access.

## Browse local videos on Android

Open **Menu > On this device**. Choose **Add Files** to keep individual videos in your list or **Add folder** to browse a folder and its subfolders. In the system picker, grant access to the folder you want. The original files stay in place. Choose **Refresh** to see changes. Open the selected folder and choose **Remove folder** to stop browsing it without deleting the videos.

A video can show artwork from your library, an embedded cover or a frame from the file. If you move a linked video or revoke access, select it again.

To include a folder in your library, open it in **On this device** and choose **Local indexing > Add to library**. Choose **Personal videos** for family recordings. See [Index local videos](./media-hub.md#index-local-videos) for naming examples and refresh options. Open [TMDB matching](./media-hub.md#identify-local-titles-with-tmdb) in the same folder to enable automatic identification or correct a title.

## Play locally or on another screen

When opening a media source, choose the phone or tablet for local playback, or select an available remote target. Connect a player in [Devices and remote control](./settings.md#playback-and-cast) and set your [playback destination](./settings.md#general-settings-on-android-phones-and-tablets).

For a local video or download, open **On this device** and choose **Play on** to connect to Kodi, StreamShare TV or Google Cast. Return to the file, start playback and confirm sharing. If you are already watching a compatible video, tap the screen icon in the player. **Play on** lists saved devices by name and type, nearby players and **Google Cast**. Choose **Google Cast** to see available Cast receivers. Cancel to continue on your phone or tablet at the same position. After sending a video, open the [remote control](./remote-control.md#continue-a-video-on-another-screen) and select **Continue on this device** to bring it back.

If a Kodi device appears under **Review Kodi devices** after an upgrade, check its address and port, then enter your Kodi credentials if requested. Once connected, it appears under **My devices**.

To use [external subtitles](./media-hub.md#movie-versions-subtitles-and-season-artwork), open the video through **Add folder**. StreamShare can find matching files in that folder even if you leave local indexing off. Selecting only a video may grant access to that file alone. Check **Include external subtitles** before confirming. Clear it to share the video alone. Choose the subtitle language from the receiver or remote control. Google Cast and compatible StreamShare clients receive WebVTT tracks, which may lose custom styling. Kodi needs support for loading subtitles from a network address.

Keep both devices on the same trusted local network. The selected receiver reads the selected video and any included subtitles from your phone or tablet over unencrypted HTTP. Allow notifications so you can **Stop sharing** at any time. Keep StreamShare open and connected during playback. The receiver must support the video format.

On Android phones and tablets, choose **Menu > Customize home** to move or hide [homepage rows](./homepage.md#choose-what-appears). Open **Menu > Playback preferences** to set [languages, playback speed, skip intervals and episode behavior](./settings.md#playback-preferences-on-android-phones-and-tablets). Quick Play starts a single stream locally. Turn it off if you prefer to review the stream before playback.

To send a compatible video link to another installed app, open the video details and choose **More actions (⋮) > Open with another player**. Review the [privacy and progress limits](./settings.md#external-players-on-android-phones-and-tablets) before selecting a player. You can also adjust the [language of movie details and sharing suggestions](./settings.md#general-settings-on-android-phones-and-tablets).

## Notifications

On Android phones and tablets, the **Menu (☰)** groups your content, account and settings. Open **Menu > Notifications** to check [saved messages and transfers](./settings.md#notifications-on-mobile).

Supported addon and service features can vary by platform. Their developer-facing compatibility details are documented separately in [addon compatibility](/addons/compatibility) and [service compatibility](/services/compatibility).
