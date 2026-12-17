---
title: Media Hub
description: Browse, search and play media from the sources selected in StreamShare.
---

# Media Hub

The Media Hub provides one place to browse media from your collection, connected services and source extensions. When several selected sources identify the same movie or series, StreamShare can present one media entry while preserving the available playback choices.

## Main sections

| Section | What it contains |
| --- | --- |
| **Movies** | Movies supplied by the selected compatible sources. |
| **Series** | Series, seasons and episodes supplied by the selected compatible sources. |
| **Others** | Videos that do not belong to the movie or series categories. |
| **Sources** on TV or **Explorer** on mobile | The folders and categories defined by each selected source. |
| **History** | Media previously started or marked as watched, with a local title search. |
| **Bookmarks** on TV | Reopen a saved title, link or section. |

Use **Sources** on Android TV or **Explorer** on mobile when you want to follow a source's own organization. Use Movies, Series or Others when you want a unified view across several sources.

## Choose your sources

On Android TV, open **Media Library > Movies > Filters**. Choose the sources in the **Sources** column, then select **Search**. The **Sources** tab in the library lets you browse a provider directly. On mobile, use the source picker in the Media Hub toolbar.

- The same selection applies to Movies, Series, Others and the source browser.
- The selection is kept on the current device.
- The free plan lets you select up to two external sources at once, such as a media server and a source extension. Your [personal collection](./media-library.md) and local or USB files do not count toward this limit.
- To use a different external source, deselect one and select its replacement. If you try to add a third, your current selection stays in place. You can also explore [Premium](./settings.md) to use all your external sources together.
- A configured integration remains manageable under [Settings](./settings.md#content) even when it is not selected in the Media Hub.

The source picker controls which sources are consulted; it does not remove or reconfigure them.

If parental control is configured, the lock button in the toolbar controls adult content for the current session. While locked, adult sources and their saved history or favorites are not shown. A public shortcut that combines several sources may remain visible, but adult results are removed when it is opened and potentially adult artwork is replaced by a neutral image. Enter the PIN to restore protected content; locking the control hides it again immediately.

## Search, filters and sorting

Open the search control in Movies, Series or Others to enter a keyword. Genre and year filters are offered when every selected source used for the current view can apply them consistently. Sort choices follow the same rule.

On Android TV, choose **Voice input** to dictate a title. Allow microphone access when prompted, then speak in the language selected for the interface under **Settings > Home and languages**. Review the title and select **Search**. Press Back to cancel listening. You can still type if microphone access is denied or voice input is unavailable.

Explorer keeps the navigation and ordering provided by the current source, so global search and filters are not shown there. History provides its own search over saved media titles. On Android TV, select **Display mode** to switch between **Immersive**, a grid and a list. Grids and lists can scroll vertically or horizontally.

If a control is absent, the current source selection or section does not offer that operation consistently. You can change the selected sources or use Explorer to access a source's own browsing options.

## Open and play a media item

Selecting a media item opens its playback choices. Depending on the information supplied by each source, a choice can show details such as quality, language, format or provider.

On TV, a **2 sources** badge means two selected providers listed the same item. Open the item to check the available streams grouped by provider. For example, two streams from one service and one from an extension give you **2 sources** and **3 streams**. The count can change when StreamShare checks for additional matches. Titles with the same name can stay separate if the sources do not share a reliable identifier.

On TV, press **Right** on a stream to jump to the first stream from the next provider. From the last provider, **Right** returns to the first. Use **Up** and **Down** to browse individual streams.

Use the host labels and the **Last attempt** marker to find the link you just tried, even if playback failed. Other attempts are marked separately.

Choose a link to start playback. With [Quick Play](./settings.md#quick-play) off, review the playback options first. If AllDebrid fails, choose **Retry without AllDebrid** to open the original link directly, or choose another source. Direct playback requires a playable link. Retrying once leaves your [AllDebrid settings](./settings.md#alldebrid) unchanged.

Available actions can include adding the current page to favorites, opening a trailer, or updating watched status. Actions appear only when they apply to the selected item.

On Android TV, select a saved web link and choose the QR code icon to open it on your phone. Anyone who can scan the screen can read the entire address. Press **Back** to hide the code.

### Another player on Android TV

Hold **OK** on a stream, select **Open with…** and choose a video player installed on your TV. This applies to one video. The player receives the video link or read access to the selected local or USB video. Choose a player you trust. StreamShare cannot track your progress in another app.

The option appears when a compatible player is available. Use the built-in player for Jellyfin or streams that require private sign-in information.

## Configure content integrations

On Android TV, choose [Add](./tv.md#add-content-on-android-tv) on the homepage. Manage lists and servers under **Settings > Sources and content** and installed extensions under **Settings > Addons**.

On mobile, use these settings.

- **Settings > Content > Media Library** manages local playlists and their media information.
- **Settings > Content > Services** connects compatible remote services.
- **Settings > Content > Jellyfin** connects Jellyfin servers.
- **Settings > Content > Extension sources** manages source addons.

Developers can use the dedicated [addon documentation](/addons/) or [service documentation](/services/) to build these integrations.

For Main List, account limits and list management, see [Media Library and lists](./media-library.md).
