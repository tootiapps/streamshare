---
title: Remote control
description: Select and control a playback target from the StreamShare remote screen.
---

# Remote control

On a phone or tablet, **Remote control** lets you manage playback on another compatible screen. Use it after selecting a Kodi device, a Chromecast session or a StreamShare receiver.

## Prepare a playback target

- For a Kodi device, complete the [Kodi setup](#configure-kodi). On Android phones and tablets, open **Devices and remote control** and select the detected player or choose **Add Kodi by IP address**. See [playback defaults and device limits](./settings.md#playback-and-cast).
- For a StreamShare receiver, make the receiver available on the same local network and authorize the controller when requested. For Android TV, [enable StreamShare Client mode and pair your phone](./settings.md#streamshare-tv-client). See [Desktop clients](../clients/index.md) for Windows, macOS and Linux receivers.
- Chromecast targets are offered when a compatible receiver is available to the device running StreamShare.

## Continue a video on another screen

On an Android phone or tablet, tap the screen icon while watching a compatible video. Choose a saved player, a nearby device or **Google Cast**. For a local file, confirm sharing with the selected receiver. Disconnecting ends file sharing.

To set up a StreamShare TV in advance, open **Devices and remote control** in the top bar. Select **Pair** next to your StreamShare TV, approve the request on the TV and enter the two digits it displays. If two receivers share a name and address, match the port shown in the list to the secure port under **Client mode** on the TV.

For **Google Cast**, **Kodi** and **StreamShare TV**, open the remote from the playback bar. The remote shows the title, poster and description when available.

1. Choose **Continue on this device**. The receiver pauses, then playback starts at the same position on your phone or tablet.
2. To switch back, tap the screen icon in the mobile player and choose the same receiver. If the video is still paused where you left it, it resumes at your mobile position.

This option is available for compatible videos sent from this phone or tablet during the current session. The receiver must report the same video, its duration and its playback position. If you disconnected or started a different video directly on the receiver, select the video in your library again.

When another video is active or someone has moved or resumed playback on the TV, compare the two playback positions before choosing.

- **Continue on TV** plays your selection from the indicated time, replacing the current TV video if needed.
- **Control current playback** opens the remote and leaves the TV playing or paused at its own position.
- **Cancel** returns to the mobile player if you were watching there.

When you start another video directly on a compatible StreamShare TV, the remote follows that video. It shows the new title, poster and description when available. Protected videos and older TVs may show only the controls and playback position. To transfer a video you started on the TV, select it in your mobile library first.

For a [local video or download](./mobile.md#play-locally-or-on-another-screen), use **Play on** and keep the sending device connected. You can include [external subtitles from a folder you can browse](./mobile.md#play-locally-or-on-another-screen) when sharing a local video. Private Jellyfin streams and temporary subtitles manually opened in the player are excluded.

## Configure Kodi

Kodi must accept remote commands from the device running StreamShare:

1. In Kodi, open **Settings**, then **System information**, and note the device's IP address.
2. Open **Settings > Services > Control**.
3. Enable remote control over HTTP and note the configured port.
4. Enable authentication and choose a username and password.
5. Allow remote control from applications on other systems.
6. In StreamShare, open **Devices and remote control**. Add a device and enter a name, the Kodi IP address, port, username and password. Choose **Test and connect** on Android.

The two devices must be able to reach each other on the same network. If the Kodi address or credentials change, edit the saved device in StreamShare.

## Select the device to control

On Android phones and tablets, open **Devices and remote control** and choose a receiver. If you already have a connection, tap the playback bar to return to the remote. Closing the remote keeps the connection. To switch receivers, choose **More actions (⋮) > Disconnect**, then select another player. Disconnecting also ends any local file sharing.

## Available controls

Controls are shown only when the selected target supports them.

On an Android phone, tap **Kodi remote** during playback to bring up the direction pad alongside the playback controls. The pad is already visible when Kodi is idle. For StreamShare TV, tap **TV player commands** during playback. On wider screens, the pad appears beside the video details. Google Cast uses playback controls only.

| Control | Use |
| --- | --- |
| Direction pad and **OK** | Navigate Kodi and confirm a selection. On StreamShare TV, the arrows seek within the video and OK controls playback. |
| Playback timeline | View progress or move to another position. |
| Play, pause and stop | Control the current media session. |
| Back | Return to the previous screen on compatible receivers. |
| Audio and subtitles | Choose among the tracks reported by the current playback target. |
| Volume | Adjust the receiver or session volume. |

When playback information is available, the remote also displays the current media, duration and useful stream details.

## If the remote cannot connect

For configured devices, open **Devices and remote control**. Confirm that the controller and receiver are reachable on the same network and that the saved address and credentials are still valid.

For a StreamShare receiver, also verify that its receiving mode is enabled and that the controlling device is authorized.
