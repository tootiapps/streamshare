---
title: Library
description: Browse, search and play media from the sources selected in StreamShare.
---

# Library

Open **Library** to browse your collection, connected services and source extensions together. When several selected sources identify the same movie or series, StreamShare can present one media entry while preserving the available playback choices.

## Index local videos

Indexing lets you search your videos alongside other sources without copying them. Choose a folder that Android can open on this device. If you already use Jellyfin, you can select the same folder when it is accessible here. To use a library that is only accessible on a server, [connect Jellyfin](./settings.md#jellyfin) instead.

- On Android phones and tablets, go to **On this device > Add folder**. Open the selected folder and choose **Local indexing > Add to library**.
- On Android TV, open **Home > Add > Videos and folders > Add folder**. Choose a folder, select the content type and confirm with **Add to library**. Subfolders are included. You can also add a folder from **Library > Sources > Local and USB files**.

If your TV has no folder picker, allow access to videos. StreamShare lists folders containing videos Android can see on the TV or an attached USB drive. Only the selected folder and its subfolders are indexed. To include everything instead, choose **Settings > Sources and content > Library folders > Add all TV and USB videos** before adding individual folders.

Choose **Movies**, **TV shows** or **Movies and TV shows**. For example, use `Movies/Arrival (2016)/Arrival (2016).mkv` or `Shows/Example (2020)/Season 01/Example S01E02.mp4`. Season 00 holds specials. A filename such as `Example S01E02-E03.mp4` lists both episodes. Each opens the same file. A TMDB identifier such as `[tmdbid-329865]` in the movie or series folder helps combine matching sources. When you grant access through the system folder picker, StreamShare can also read local NFO information and nearby pictures such as `poster.jpg`. On TVs with video access alone, these companion files may be unavailable.

For family recordings choose **Personal videos**. This keeps filenames and skips automatic identification. Look for unclassified videos in **Others**. If the library is filtered, include the local source.

On TV, open **Settings > Sources and content > Library folders** and select a folder to change its type or manage matching. Use **Refresh** after adding, moving or deleting files. Automatic updates check all indexed folders approximately every six hours when Android permits background work. Turn this option off to refresh manually. **Remove from library** on TV or **Remove from index** on mobile stops tracking a folder and leaves its files intact. Removing a source on TV clears its saved matches. If you previously added all TV and USB videos, remove that source before choosing individual folders.

### Movie versions, subtitles and season artwork

For several cuts of a movie, use a folder named after the movie and start each filename with that exact name. For example, put `Orbit (2020) - Cinema.mkv` and `Orbit (2020) - Extended.mkv` in `Orbit (2020)`. Open the movie in the library and choose the cut from its streams. In **Personal videos**, each file stays separate.

For a **movie in parts**, put `Orbit (2020) - part1.mkv` and `Orbit (2020) - part2.mkv` in the same folder. You can also use `CD1` and `CD2`. Start the first part in the built-in player to watch consecutive parts on one timeline. Each part uses its own subtitles. Missing or duplicate numbers prevent automatic chaining. When sending to another screen or using an external player, select each part separately.

Place **extras** in the movie’s own folder, for example `Extras/Interview.mp4` or `Orbit (2020)-trailer.mp4`. Look under **Extras** in the movie’s stream list. Clips remain available as separate videos with their own progress. StreamShare skips linking extras to a movie if several different movies share its folder.

Grant access to the folder so StreamShare can read the companion files below. Refresh the folder after adding or replacing files.

- **Subtitles**. Put SRT, WebVTT, ASS or SSA files alongside the video, using the exact video name before the extension. For example, `Orbit (2020) - Extended.fr.forced.srt` belongs to the extended cut. For multiple languages, use separate files such as `Orbit (2020).fr.default.ass` and `Orbit (2020).en.ass` next to `Orbit (2020).mkv`. Use UTF-8 files up to 2 MB each. Select the track in the built-in player. Indexing is optional when StreamShare can read the other files in the folder. If Android only allows access to the video, open it from a folder you have shared with StreamShare. Playback on another device or in an external player may use different tracks.
- **Backgrounds and logos**. Use `fanart.jpg` or `backdrop.jpg` for the wide background, `landscape.jpg` or `banner.jpg` for a wide image and `clearlogo.png` or `logo.png` for the logo. Put them next to the movie or in the series folder. In a shared folder, prefix each image with the video name, for example `Orbit (2020)-fanart.jpg`. JPG, JPEG, PNG and WebP files are supported.
- **Season artwork**. Place `poster.jpg` in the series folder. Use `season01-poster.jpg` and `season-specials-poster.jpg` there, or place a separate `poster.jpg` inside each season folder. An episode can have its own image such as `Orbit S01E01-thumb.jpg`.
- **Kodi NFO files**. Use `tvshow.nfo` for the series and the video filename with a `.nfo` extension for a movie or episode. A single movie folder can also use `movie.nfo`. StreamShare reads supported local details such as title, date, synopsis, runtime, season, episode and TMDB identifier. For a multi-episode file you can use consecutive `episodedetails` entries or a separate NFO for each episode, for example `Orbit S01E01-E02-S01E02.nfo`. StreamShare does not import Kodi watch history or open links in these files.

### View file details and group movies

Open an indexed video in the library and choose **Local files** (the folder icon on TV). Each version or part has its own details. Depending on the file and device, you can check resolution, video codec, frame rate, HDR format, and the languages, codecs and channels of audio tracks. If some information is missing, you can still try playback.

### Browse movie collections

Open **Media Library > Collections** on Android TV, phone or tablet. Movies with the same TMDB ID share one card across selected sources. Choose a movie to see its playback options. Different versions of a film count once.

Use the library view selector to switch between immersive view, grids and lists. Search filters the titles already loaded in **Collections**. Open a saga to search its movies or sort them by title, release date or rating. Returning to the collections restores your previous search.

A collection’s star rating is the average of its films’ TMDB scores, weighted by the number of votes for each film. It includes films missing from your sources and excludes films with no votes. Ratings appear as details become available.

Open a saga to see its movies in release order. StreamShare checks each movie against your selected catalogs and asks compatible online sources for matches. You can browse the posters while the checks finish.

When you open a movie or browse a saga, StreamShare looks for the same movie across your selected sources. If a source cannot find it by TMDB ID, StreamShare can search by the public title in your preferred language, then by the original title, with the release year. A title alone is insufficient. Ambiguous matches and conflicting TMDB IDs are skipped. These searches use public movie information and keep your local filenames private.

- **Not found** means no match was found in the sources checked. You can still open the movie details.
- **Unverified** means a source could not be checked. Select **Retry** to check again.

More collections appear as you scroll. If a batch yields too few results to keep scrolling, select **Find more collections**. Some sources only expose titles after you browse or search them.

To include local movies automatically, enable [automatic TMDB matching](#identify-local-titles-with-tmdb) for the movie folder. Your own collection choices take priority over NFO files, which take priority over automatic grouping. Personal videos are excluded.

For a custom poster, put `collection-poster.jpg` in a member movie’s own folder or use a name such as `Orbit (2020)-collection-poster.jpg` next to the video. Refresh the folder. If no collection artwork is available, a movie poster or the collection name appears instead.

Choose **Add to a collection** under **Local files** to give a movie a collection name or select an existing one. For example, give each film in a trilogy the same name here. Open **Local files** on a member to see the other local movies in release order. Versions and parts of a movie share its membership.

StreamShare also reads a movie’s collection from its Kodi NFO file, for example `<set><name>Orbit</name></set>`. Select the collection name to change it or choose **Remove from collection**. **Restore detected collection** discards your override. These choices apply on this device only and leave your files unchanged.

### Identify local titles with TMDB

Open **TMDB matching** in the [local indexing settings](#index-local-videos) for a folder. Matching is optional and is unavailable for **Personal videos**.

Turn on **Automatic matching** to send the detected film and series titles and their years to TMDB in the background. StreamShare keeps existing TMDB identifiers from filenames and NFO files. It accepts a match only when the title and year identify one result. Files without a year and ambiguous matches remain available for manual review. Turning the option off stops new automatic searches and keeps existing choices.

To correct a match, filter the files, select a film or series, edit the search title and choose **Search TMDB**. Check the year, poster and description before applying a result. A series choice applies to all its seasons, including new episodes. Choose **Keep local title without TMDB** to exclude that title from matching, or **Restore folder matching** to use the original information and folder settings again. These choices do not rename or modify your files.

## Main sections

| Section | What it contains |
| --- | --- |
| **Movies** | Movies supplied by the selected compatible sources. |
| **Series** | Series, seasons and episodes supplied by the selected compatible sources. |
| **Collections** | [Movies grouped across selected sources](#browse-movie-collections), with one card per saga. |
| **Others** | Videos that do not belong to the movie or series categories. |
| **Sources** | The folders and categories defined by each selected source. |
| **History** | Media previously started or marked as watched, with a local title search. |
| **Bookmarks** on TV | Reopen a saved title, link or section. |

Use **Sources** when you want to follow a source's own organization. Use Movies, Series or Others when you want a unified view across several sources.

## Choose your sources

On Android TV, open **Library > Movies > Search and filters**. Choose the sources in the **Sources** column, then select **Search**. The **Sources** tab in the library lets you browse a provider directly.

- The same selection applies to Movies, Series, Others and the source browser.
- The selection is kept on the current device.
- The free plan lets you select up to two external sources at once, such as a media server and a source extension. **Open Cinema**, your [personal collection](./media-library.md) and local or USB files do not count toward this limit.
- To use a different external source, deselect one and select its replacement. If you try to add a third, your current selection stays in place. You can also explore [Premium](./settings.md) to use all your external sources together.
- A configured integration remains manageable under [Settings](./settings.md#content) even when it is not selected in the library.

On Android phones and tablets, open **Library > Sources**. Tap a source to see its titles in the library. Choose **Browse** on an extension or service card to explore its own categories and folders. You can also open a personal list, a saved link or a file on your device.

To change the selection, tap **Choose sources** or open **Menu > Library sources**. Choose the sources you want to use together and tap **Apply**. The selection applies to Home, library search, favorite sections and the streams offered for each title. To switch sources when both slots are taken, clear one first. Your personal collection and the **Open Cinema** extension have separate switches outside the limit. Files on your device stay available.

Removing a source from the selection keeps its settings, favorites and progress. You can still open an individual extension under **Menu > Extensions**. Select the source again to see its titles in the library.

If parental control is configured, the lock button in the toolbar controls adult content for the current session. While locked, adult sources and their saved history or favorites are not shown. A public shortcut that combines several sources may remain visible, but adult results are removed when it is opened and potentially adult artwork is replaced by a neutral image. Enter the PIN to restore protected content; locking the control hides it again immediately.

On Android phones and tablets, unlock a protected extension and select it in **Choose sources**. Its videos appear alongside other titles in **All** and **Videos**. Open **All lists** and select the source, or tap its card in **Sources**, to browse its full catalog and search within it. While unlocked, searches in **All** and **Videos** also send your search terms to the selected protected extensions. To search only a protected source, open it first. Locking hides its results immediately.

### Tracked shows

In **Library > TV shows**, open **Filters** on a phone or tablet, or **Search and filters** on Android TV. Select **Tracked shows** and apply. The filter finds series from your selected sources once you watch at least 1% of a regular episode or mark one as watched. Specials alone do not start tracking. You can search by title and combine the filter with a year or genre. A series stays visible even when you have caught up.

On a phone or tablet, tap **TMDB air dates** to check the schedule for all tracked shows.

## Search, filters and sorting

On Android phones and tablets, open **Library** and enter a title in the search field. Open **Display mode** beside **Filters** or the season selector. Choose a vertical grid for a wall of covers, a vertical list for titles and details, or a horizontal grid or row to browse sideways. **Immersive** shows a large preview above the covers when space allows. Tap a cover to open the full details. On a wide tablet, the grid and list views show details beside the results. StreamShare remembers your choice and includes it in your backup.

Scroll down to load more titles. Use the up arrow to return to the start of the current selection. A download badge on a title indicates a copy on this device.

On Android phones and tablets, open **Library > Movies** or **Series** and choose **Filters**. Select a genre, enter a release year or sort by year, rating, popularity or title. Choose **Apply**. Titles without a matching genre or year stay out of filtered results until that information becomes available.

To revisit a selection, tap the heart beside **Filters**. Open **Favorites** and choose the saved section to see the current matches. Removing the section leaves your movies and series in place. To keep a single title instead, use the heart on its details.

On Android TV, phones and tablets, **New releases** uses the release date of a movie or the first air date of a series. A title dated only by year follows titles with a known month in that year. More recent additions come first when release dates match and the source provides that information.

When you enter a search, **Relevance** puts exact title matches first, followed by titles that start with your search, then matches within the title. Newer releases come first among similar matches. Clearing the search returns to **New releases**. If you choose a different sort, it stays active while you search. Remote sources can limit which results are available on each page.

On Android TV, select the magnifying glass in Movies, Series or Others to open **Search and filters**. You can enter a title, adjust the filters or combine both. The number beside the magnifying glass counts selected filters. Genre and year filters are offered when every selected source used for the current view can apply them consistently. Sort choices follow the same rule.

On Android TV, choose **Voice input** to dictate a title. Allow microphone access when prompted, then speak in the language selected for the interface under **Settings > Home and languages**. Review the title and select **Search**. Press Back to cancel listening. You can still type if microphone access is denied or voice input is unavailable.

Folder browsing keeps the navigation and ordering provided by the current source, so global search and filters are not shown there. History provides its own search over saved media titles. On Android TV, select **Display mode** to switch between **Immersive**, a grid and a list. Grids and lists can scroll vertically or horizontally.

If a control is absent, the current source selection or section does not offer that operation consistently. You can change the selected sources or use **Sources** to access a source's own browsing options.

## Open and play a media item

Open a movie or series and choose **Trailer** when available. You can preview it without changing your watch history or resume position. [Trailer settings](./settings.md#trailers) let you choose where to watch.

Selecting a media item opens its playback choices. Depending on the information supplied by each source, a choice can show details such as quality, language, format or provider.

On TV, a **2 sources** badge means two selected providers listed the same item. Open the item to check the available streams grouped by provider. For example, two streams from one service and one from an extension give you **2 sources** and **3 streams**. The count can change when StreamShare checks for additional matches.

On Android TV, phones and tablets, StreamShare groups streams when the sources identify the same movie or episode. If an extension omits the identifier for a movie or series, StreamShare can match the title, type and year to a single identified result from another source. Different descriptions are fine. If two identifiers match that title and year, the unidentified result stays separate. Protected titles never use this fallback.

On TV, press **Right** on a stream to jump to the first stream from the next provider. From the last provider, **Right** returns to the first. Use **Up** and **Down** to browse individual streams.

Use the host labels and the **Last attempt** marker to find the link you just tried, even if playback failed. Other attempts are marked separately.

Choose a link to start playback. With [Quick Play](./settings.md#quick-play) off, review the playback options first. If AllDebrid fails, choose **Retry without AllDebrid** to open the original link directly, or choose another source. Direct playback requires a playable link. Retrying once leaves your [AllDebrid settings](./settings.md#alldebrid) unchanged.

Available actions can include adding the current page to favorites, opening a trailer, or updating watched status. Actions appear only when they apply to the selected item.

On Android phones and tablets, choose **Rate** on a supported title’s details and select one to five stars. Open **My rating** to change it or choose **Remove my rating**. Personal ratings are included in encrypted library backups. Restoring a backup keeps any rating you already set on this device. Your rating stays separate from the catalog score and is never sent to Trakt.

On Android phones and tablets, open **More actions (⋮)** on a video to mark it watched or unwatched. Open a series to see how many episodes you have watched out of those loaded for each season. Use the menu beside the season selector to update the selected season or all regular seasons together. Select **Specials** to update those episodes separately.

Review the episode count and any resume positions that will be cleared before confirming. The change applies to episodes already loaded from your selected sources, including those outside the visible page. Episodes added later keep their own status. This action does not send viewing activity to other services.

On Android TV, select a saved web link and choose the QR code icon to open it on your phone. Anyone who can scan the screen can read the entire address. Press **Back** to hide the code.

### Another player on Android TV

Hold **OK** on a stream, select **Open with…** and choose a video player installed on your TV. This applies to one video. The player receives the video link or read access to the selected local or USB video. Choose a player you trust. StreamShare cannot track your progress in another app.

The option appears when a compatible player is available. Use the built-in player for Jellyfin or streams that require private sign-in information.

## Configure content integrations

On Android TV, choose [Add](./tv.md#add-content-on-android-tv) on the homepage. Manage lists and servers under **Settings > Sources and content** and installed extensions under **Settings > Addons**.

On Android phones and tablets, open **Menu > My lists** to [manage lists and refresh playlists](./media-library.md), **Menu > Accounts and services** to connect Jellyfin, or **Menu > Extensions** for source addons.

Developers can use the dedicated [addon documentation](/addons/) or [service documentation](/services/) to build these integrations.

For Main List, account limits and list management, see [Media Library and lists](./media-library.md).
