## 3.26.34.154 · 19/12/2026

- Removed the hidden Web Service unlock: Web Service is always shown in the Me tab, without tapping the About logo 7 times.
- Web: added open/close, tap and swipe animations synced with the APK for sheets, menus, pages and the Help topics drawer.
- Audited Help docs against the APK: added current source-rule details and refreshed the changelog.

## 3.26.34.153 · 19/12/2026

- Redesigned Help: grouped topics, search, in-page contents, previous/next navigation, code blocks, responsive mobile sidebar and dark/E-ink support.
- Updated all Help docs for current Novela: removed download/export, send-book, server and translation settings; settings now contains only Appearance and language follows the system.
- Top-bar settings button is now a gear icon and the settings panel contains only Appearance.
- Added source debugging/health checks and stabilized two-way reading progress sync.

## 3.26.34.150 · 18/12/2026

- New Web Service built with NanoHTTPD and a Vue interface: Bookshelf, Reader, Discover, Book sources, RSS sources, Downloads and export, Upload books, Help.
- Two-way reading progress sync between the app and the browser over LAN, keeping the latest position when reopening on the phone.
- Renamed the web UI brand to Novela, changed Library to Bookshelf, added server address settings and E-ink mode.
- Added Private Network CORS headers so the web UI hosted on GitHub Pages can connect to the phone web service.
- Fixed malformed server responses, chapter content loading errors and web reading progress saving.

## 3.26.34.149 · 18/12/2026

- Replaced the legacy web service with the new NanoHTTPD + Vue implementation: bookshelf, reading, book sources, RSS sources and LAN reading progress sync.
- Updated versionCode for the official release.

## 3.26.34.148 · 16/12/2026

- Read sources.json directly to notify updates for installed sources (compared by bookSourceUrl and content hash, with an Update action in source management and Discover).
- Localized download error messages and removed community source sharing.
