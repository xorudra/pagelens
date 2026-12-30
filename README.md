# PageLens

PageLens is a Manifest V3 Chrome extension for inspecting page design and collecting references from the current tab. Click the toolbar button to open its tools; PageLens does not run on a page until you invoke it.

**[PageLens home](https://xorudra.github.io/pagelens/index.html) · [Open the live preview](https://xorudra.github.io/pagelens/preview.html) · [Simple installation guide](https://xorudra.github.io/pagelens/install.html) · [Download PageLens](https://github.com/xorudra/pagelens/raw/refs/heads/main/pagelens.zip)**

## Included tools

- Pick an element, preview it safely, navigate parents and children, inspect colors/fonts/spacing/contrast, copy its asset URLs, and save its HTML, computed CSS, or a detailed element-specific rebuild prompt
- Preview a rendered page snapshot with its collected stylesheet applied; download one styled HTML file or browse syntax-highlighted, line-numbered contents of every text file in the ZIP, inspect binary asset previews, search, copy, or save files, and choose which asset categories to include
- Generate a visual Design MD reference, a coding-tool `SKILL.md`, or an editable rebuild prompt grounded in page structure, colors, typography, spacing, component styles, and readable responsive rules
- Build a separate Clone prompt ZIP that scrolls to load lazy sections, splits captured HTML into `layout.html` and ordered `sections/*.html` files, and includes those files in the prompt when they fit
- Find image and media elements, social preview images, favicons, CSS backgrounds, masks, list markers, pseudo-element assets, common lazy-load attributes, fonts, playlists, 3D models, and animation files; newly loaded resources are discovered while the asset tool is open
- Extract a page color palette and typography styles, review low-contrast text pairs, export CSS variables or a Tailwind theme, and hover over text to inspect font family, size, weight, and line height
- Preview popular or custom Google Fonts across the page, headings, body text, or a selected element
- Inspect element size, spacing, all computed styles, and point-to-point distance; apply live CSS values to a selected element
- Edit text directly on the page or through a selected-element editor, reorder or remove elements, and undo recent page edits
- Review a per-tab Changes list with before/after values, element links, notes, and a copyable implementation prompt
- Check 42 common copy and visual style signals across colors, typography, effects, layout, copy, imagery, and builder traces. Findings include evidence and a page-specific improvement prompt; the checklist does not determine authorship or design quality
- Detect frameworks, libraries, CMSs, analytics, and services from local page markup and loaded script URLs, with evidence and confidence estimates
- Capture visible, full-page, selected-area, or selected-element screenshots; wait for lazy content, cancel a long capture, crop, annotate, blur, and add a frame or background
- Export captures as PNG, JPG, WebP, or PDF
- Compare responsive previews at built-in or custom widths; arrange previews, sync scrolling, compare against a local screenshot overlay, adjust scale, and save viewport references
- Choose a bottom dock or right sidebar, hide and reorder tools, minimize the panel to the page edge, and save capture and viewport defaults

PageLens processes page information in your browser. It does not send page content, URLs, screenshots, reference overlays, or generated notes to a PageLens server. A selected overlay image stays in the current tab and is not saved by PageLens. Tech stack results use 100+ local signatures against loaded resource URLs, DOM markers, and browser globals; they do not inspect server headers or inaccessible code and may miss technologies. The 42-signal style checklist is heuristic; it does not determine authorship or design quality. Swap Fonts loads the public Google Fonts family list from Google's fonts repository when opened; applying a font requests it from Google Fonts. Clone Page and Clone prompt let you independently choose images/assets, fonts, and media for a single HTML export or ZIP. The HTML export embeds files PageLens can fetch; unavailable or unselected assets remain linked to their original source. Cross-origin restrictions and size limits may prevent some files from being copied. Clone choices and other preferences are stored locally by Chrome. See the [Privacy Policy](PRIVACY.md).

## Preview without installing

Open the [live PageLens preview](https://xorudra.github.io/pagelens/preview.html). It runs the same `content.js` used by the extension on a built-in sample website. Use the toolbar centered along the bottom by default, or switch to a right sidebar in Workspace settings.

Screenshot capture and responsive reference capture require the installed extension because the browser preview cannot access Chrome’s screenshot API. The preview can show the tools and save workspace settings in this browser.

## Permissions

- `activeTab` and `scripting` let PageLens inspect and display tools on the current tab after you click the extension.
- `downloads` saves exports, screenshots, and assets when you choose to download them.
- `storage` saves the toolbar position, tool order, screenshot default, responsive widths, and Clone Page inclusion choices on this device.
- PageLens does not request access to all websites or run analytics. Optional font and asset requests go directly to their source hosts.

## Download and install PageLens

[Download the PageLens ZIP](https://github.com/xorudra/pagelens/raw/refs/heads/main/pagelens.zip), then follow the picture guide:

![Six steps to download and install PageLens in Chrome, Edge, or Brave](images/install-pagelens.png)

1. Download `pagelens.zip` from the link above.
2. Extract the ZIP file.
3. Open your browser’s extensions page: `chrome://extensions`, `edge://extensions`, or `brave://extensions`.
4. Turn on **Developer mode**, then choose **Load unpacked**.
5. Select the extracted **PageLens folder** that contains `manifest.json`. Select the folder itself; the file picker may not show the manifest file.
6. Open a regular website and click PageLens in the browser toolbar. Pin it from the Extensions menu if it is hidden.

For illustrated troubleshooting, use the [installation guide](https://xorudra.github.io/pagelens/install.html). To update PageLens, extract the new ZIP over the folder already loaded in your browser, then click **Reload** on the extensions page.

Some pages cannot be inspected, including browser settings and Chrome Web Store pages. A site may block the responsive preview from embedding. Full-page capture is limited to 40 screens and may repeat sticky elements. Clone Page offers a standalone HTML file with collected CSS inline, or a ZIP with readable HTML/CSS, asset and capture reports, a rebuild prompt, and selected files. Clone prompt scrolls through up to 60 viewport steps to load lazy sections, then restores the original scroll position. Its ZIP includes `layout.html` and ordered `sections/*.html` fragments for code review; `index.html` remains the complete static snapshot. Each clone records the current viewport and captures browser-reported computed styles as low-specificity fallbacks beneath readable page CSS, so source hover and responsive rules can override measured values. Computed fallback CSS is capped at 8,000,000 characters across up to 12,000 elements. PageLens also collects up to 10,000 source CSS rules per stylesheet and 4,000,000 source CSS characters, and lists and checks up to 2,500 selected asset URLs. Each asset can be up to 16 MB; the combined limit is 64 MB for ZIPs or 20 MB for standalone HTML. Once the combined limit is reached, remaining assets stay linked and are recorded in the report. Cross-origin stylesheets may be unreadable; scripts, embedded frames, most canvas drawings, shadow DOM, and server behavior are not copied; up to four visible canvas elements may be saved as PNG stills when the browser allows export, so this is a rendered snapshot rather than the original source project. Use collected content and assets only when you have permission.

## Bundled tools and fonts

Clone Page and Clone Prompt ZIPs also include `DESIGN.md` with measured design evidence and `CONTENT.md` with readable headings, text, links, tables and image references. Inline SVGs are exported as individual files when Images & assets is enabled, up to the capture limits. `PROMPT.md` references the complete `index.html` as well as the split sections and stylesheet. Markdown is an additional reference for the captured page and may omit hidden content or complex interactive structure.

PageLens includes 24 open-source font families with multiple weights, styles and language subsets. Swap Fonts can use these families offline on the whole page, headings, body text or a selected element. Other font names can be loaded from Google Fonts. The upstream family list is requested when the font picker opens.

The font library accounts for most of the roughly 21 MB extracted installation. The library is stored in `vendor/font-library.zip` and loaded on demand. Clone page uses fflate for ZIP compression, Highlight.js for code coloring and Prettier for formatting supported files in the preview. Formatting changes the preview copy only. Third-party licenses are in `vendor/licenses/`.
