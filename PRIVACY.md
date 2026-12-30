# PageLens Privacy Policy

**Effective date: October 16, 2026**

PageLens is a browser-based page design toolkit. This policy explains what the extension accesses and what happens to it.

## Information PageLens accesses

After you click the PageLens toolbar button, the extension reads information from the current tab as needed for the feature you choose. This can include page text and structure, HTML, computed CSS, the page title and address, image and other asset addresses, and screenshot or canvas pixels when you request those capture and Clone prompt exports. PageLens uses this information to show inspection tools, measure or preview page details, and create exports you request.

## Local processing and downloads

PageLens processes page information in your browser. It does not transmit page content, page addresses, screenshots, reference overlays, or generated notes to a PageLens server. PageLens has no account service, analytics, advertising, or remote storage, and it does not retain page data after the tab session ends. Toolbar position, tool order and visibility, capture defaults, responsive widths and scroll preference, overlay opacity, and Clone Page inclusion choices for images/assets, fonts, and media are saved in Chrome's local extension storage. A screenshot selected for responsive overlay stays in the current tab and is not saved by PageLens.

The Changes list, CSS preview edits, inline text edits, detected technology evidence, and AI-style pattern checklist remain in the current tab's memory. The technology check compares loaded resource URLs, page markup, and browser global names with a local set of 100+ signatures. The style check examines 42 visible design and copy signals. Both are heuristic; they do not inspect server headers or inaccessible code, prove authorship, or measure design quality. Clone prompt may scroll the current page to trigger lazy-loaded content, then restores the starting scroll position before exporting.

When you choose an export, screenshot, or asset download, PageLens asks Chrome to save the requested file to your device. Clone Page can check up to 2,500 selected page asset URLs for either its single HTML file or ZIP, with a 16 MB per-file limit, a 20 MB total limit for standalone HTML, and a 64 MB total limit for ZIPs. The HTML file embeds fetched assets; files blocked by browser or source permissions or left out after the combined limit is reached remain linked to their original hosts. You can turn images/assets, fonts, and media inclusion on or off independently. The asset collection tool can bundle up to 40 selected files, with a 1.5 MB per-file limit and an 8 MB total limit. The browser requests those files directly from their source hosts; cross-origin restrictions may prevent a file from being included. Those requests are handled by your browser and the asset hosts, not by a PageLens server.

## Sharing and third parties

PageLens does not sell or share page information with the developer. When you open Swap Fonts, the browser retrieves the public font family list from Google's fonts repository on GitHub. When you apply a Google Fonts family, the browser requests the font stylesheet and font files from Google Fonts; that request reveals the selected family to Google and is governed by Google's privacy terms. These requests do not include the page's text or screenshot. Chrome provides the browser APIs used to access the active tab and save downloads. Websites and asset hosts operate under their own privacy policies when your browser requests their pages or files.

## Your choices

PageLens starts only after you click its toolbar button. You can close the tab to end its in-memory session. You control whether to save files and can manage or delete downloaded files in Chrome or your operating system.

The bundled font library works offline. Other font families may be requested from Google Fonts when applied. The font picker may request the public family catalog from the Google Fonts GitHub repository.

## Changes and contact

If PageLens's data practices change, this policy will be updated before those changes are introduced. For questions or support, use the [PageLens GitHub issue tracker](https://github.com/xorudra/pagelens/issues).
