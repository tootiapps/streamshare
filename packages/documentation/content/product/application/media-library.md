---
title: Media Library and lists
description: Organize the personal lists exposed by the Collection source.
---

# Media Library and lists

Your lists are folders under **Media Library > Sources > My collection** on Android TV and **Media Hub > Explorer > Collection** on mobile. Identified movies and series also appear in their respective sections when you select your collection.

On Android TV, open **Settings > Sources and content > My lists**. On mobile, open **Settings > Content > Media Library**.

## Main List

**Main List** is created automatically and cannot be removed. It is the default destination when a supported mobile application shares a playable web address with StreamShare.

There is no separate “received links” list and no current-list setting: shared links always go to Main List. Open the list from its actions to review the links it contains.

## Account limits

The free plan can use Main List. Premium accounts can create and use additional lists.

If additional lists remain on a device after Premium access ends, their data is retained and the lists can still be managed in Settings, but only Main List is available for browsing in Collection until the account permits the additional lists again.

## Manage lists

Use **Add** to create an empty list when your account permits another one. Open a list's actions to:

- view its contents in the Media Hub;
- rename it;
- clear all of its items;
- remove it when it is not a protected list.

Clearing a list keeps the list itself. Removing a list deletes both the list and its items. Main List is protected from removal.

## Add content

On Android TV, open [Add](./tv.md#add-content-on-android-tv) on the homepage.

- Choose **A video** to save an individual video link. Playing it without saving leaves your list unchanged.
- Choose **A playlist** to import an M3U or JSON file or enter a playlist address. Review the destination and number of videos before you confirm. This adds entries to the selected list.

On mobile, share a playable address with StreamShare to add it to Main List. Compatible addons can also add items to lists you authorize. See [sharing with an extension](./settings.md#sharing-with-an-extension-on-android-tv) for TV permissions and the [list API guide](/addons/guides/lists) for developers.

## Refresh media information

Choose the Media Library scan action to look for items whose movie, series or episode information has not been identified. Review the exclusions report for items that could not be matched or that you chose to exclude.

On Android TV, open **Settings > Sources and content > My lists** and select **Match my library with TMDB**. To scan one list, open its actions and select **Identify with TMDB**. Review the number of eligible links before starting. StreamShare searches TMDB for missing matches in accessible lists. It accepts a unique match for the title, media type and year. Titles with missing years or ambiguous results stay unidentified.

Choose **Stop** to interrupt the scan. Saved matches remain available, so the next scan can skip them. You can then [send identified titles to Trakt](./settings.md#trakt).

See [Media information and TMDB](./media-metadata.md) to understand matching and refresh behavior.
