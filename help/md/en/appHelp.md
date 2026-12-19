# Novela guide

## Getting started
Novela is a reading and content aggregation tool: the app does not include a built-in book library. Import TXT/EPUB files or add compatible book sources to search, discover and read.

## LAN Web Service
1. Enable Web Service in the phone app.
2. Open the address shown by the app in a browser on a device on the same LAN, or use the hosted web UI with `?server=http://<phone-ip>:1122/`.
3. Main web sections: **Bookshelf**, **Discover**, **Book sources**, **RSS sources** and **Help**.
4. Open a story's details in Discover to add it to the shelf or add and read immediately; wait for the sync status before switching devices.
5. Reading progress is shared between the app and browser through the phone database. Stale requests cannot overwrite newer progress.

The phone must stay running and reachable. During an outage, keep the tab open to retry; there is no durable offline queue after closing the browser. Some interactive source filters must be set in the phone app. The web UI supports grid/list layouts, remembers choices in the browser and reflects connection status.

## Web appearance and settings
- The **Settings** button (gear icon) at the top right opens the **Appearance** panel.
- Choose **System**, **Light**, **Dark**, **OLED black**, **Paper**, **Soft gray** or **E-ink**; choose Current/Flat/Compact flat layout; pick an accent tone or customize colors.
- Interface language follows the device system language (Vietnamese, Chinese, English; other languages fall back to Vietnamese). There is no separate language selector in the settings panel anymore.
- **E-ink** provides high-contrast black and white with motion and shadows removed. Hardware/full refresh remains controlled by the browser and e-ink device.

## Bookshelf
- View added books, search by title/author, switch grid or list layout and resume from saved progress.
- Manage book groups and their order, add a book by URL when the source supports it, and use the book menu for details and other actions.
- Re-adding a book already on the shelf preserves its source and existing progress.

## Discover
- Choose an enabled source with Discovery, filter by **Content type** (novel, manga, audio, video), choose **Category group** and **Genres**, or search by title.
- Listing-only or ranking sources may not provide readable content; prefer sources with working details, contents and chapter rules.
- Sources requiring sign-in, CAPTCHA, DASH/MPD or custom DRM may need the phone app.

## Book and RSS sources
- Import sources from files/links, create or edit sources, enable/disable, filter by group, multi-select and reorder.
- Green dot: Discovery exists and is enabled. Red dot: Discovery exists but is disabled. Key icon: sign-in configuration is present.
- WebSocket source debugging and source health checks are useful quick tests, but results are only a guide. Open a real story to verify before relying on changes.
- Sign in on the phone. Do not share cookies, passwords or tokens when exporting sources.

## Reading text, manga and media
- The web reader provides contents, chapter search, font/size, line/paragraph spacing, page width and suitable scroll/page modes.
- Manga is shown page by page; audio/video provide playback, seeking and episode selection when the browser supports the codec. Manga progress stores a page index; audio/video store time and are shared with the app.
- VIP/purchased labels come from the source. Reading rights depend on the source and signed-in account; failed loads are not replaced with fabricated content.
- The web reader supports a subset of content types; if a browser cannot handle a codec or book type, open it in the phone app.

## Local files and WebDAV
- Import TXT/EPUB from the app library menu or open files with Novela. Grant access to a shared-storage subfolder such as `Documents/Books`.
- If TXT contents are empty, try another chapter rule; for garbled text, check encoding and prefer UTF-8.
- WebDAV books and WebDAV backup are separate features. Verify a backup before deleting data or restoring over existing data.

## Progress, translation and rules
- LAN synchronization uses the phone database; WebDAV is not required when reading through that phone. Cloud sync is configured separately.
- Chinese-to-Vietnamese content translation follows the app default; the web settings panel no longer has a separate toggle. If different translations/replacements change offsets between readers, the chapter is still shared but character positions may be approximate.
- Replacement rules modify text; paragraph rules process a whole chapter when enabled for a book. Test on one book before applying broadly. Read the matching guide before editing JS, XPath, regex, TTS or scheduled tasks.

## Troubleshooting
- Keep the source name, story URL, chapter and error for diagnosis.
- Reduce concurrency if search slows the phone; check connectivity, folder permissions and the original site.
- Check the phone Web Service and retry; back up data before upgrading, editing sources or restoring.
