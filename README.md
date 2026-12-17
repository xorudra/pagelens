Warning: fs was declared with const; use let for reassignable variables.
Warning: p was declared with const; use let for reassignable variables.
Warning: d was declared with const; use let for reassignable variables.
# PageLens

PageLens is a Manifest V3 Chrome extension for inspecting page design and collecting references from the current tab. Click the toolbar button to open its tools; PageLens does not run on a page until you invoke it.

**[PageLens home](https://xorudra.github.io/pagelens/index.html) · [Open the live preview](https://xorudra.github.io/pagelens/preview.html) · [Simple installation guide](https://xorudra.github.io/pagelens/install.html) · [Download PageLens](https://github.com/xorudra/pagelens/raw/refs/heads/main/pagelens.zip)**

## Included tools

- Pick an element, preview it safely, and copy or save its HTML and computed CSS
- Preview a rendered page snapshot, browse syntax-highlighted, line-numbered contents of every text file in the ZIP (HTML, CSS, JSON, README, and text assets), inspect binary asset previews, search, copy, or save files, and choose which asset categories to include
- Generate a visual Design MD reference with colors, typography, and spacing, or create an editable, detailed design prompt with page sections, measured layout, controls, responsive rules, goal, audience, and preferred stack
- Filter and search images, SVGs, video, and CSS backgrounds; copy URLs, save one file, or bundle selected assets
- Extract a page color palette and typography styles; hover over text to inspect font family, size, weight, and line height
- Preview popular or custom Google Fonts across the page, headings, body text, or a selected element
- Inspect element size, spacing, computed styles, and point-to-point distance
- Preview text edits, reorder or remove elements, and undo recent page edits
- Capture visible, full-page, selected-area, or selected-element screenshots; wait for lazy content, cancel a long capture, crop, annotate, blur, and add a frame or background
- Export captures as PNG, JPG, WebP, or PDF
- Compare responsive previews at built-in or custom widths; arrange previews, sync scrolling, compare against a local screenshot overlay, adjust scale, and save viewport references
- Choose a bottom dock or right sidebar, hide and reorder tools, minimize the panel to the page edge, and save capture and viewport defaults

PageLens processes page information in your browser. It does not send page content, URLs, screenshots, reference overlays, or generated notes to a PageLens server. A selected overlay image stays in the current tab and is not saved by PageLens. Swap Fonts loads the public Google Fonts family list from Google's fonts repository when opened; applying a font requests it from Google Fonts. Clone Page lets you independently choose whether images/assets, fonts, and video/audio are copied into its ZIP. Selected files are requested directly from their source hosts; cross-origin restrictions and size limits may prevent some from being copied. Clone choices and other preferences are stored locally by Chrome. See the [Privacy Policy](PRIVACY.md).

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

Some pages cannot be inspected, including browser settings and Chrome Web Store pages. A site may block the responsive preview from embedding. Full-page capture is limited to 40 screens and may repeat sticky elements. Clone Page downloads a ZIP with a rendered HTML snapshot, accessible CSS rules, and selected images/assets, fonts, and media that the browser can fetch. The ZIP includes PROMPT.md with a code-backed rebuild brief and `snapshot.json` with the viewport, element/style counts, asset totals, and capture limits; `assets.json` records each listed asset's result. Analysis covers up to 12,000 elements, CSS collection up to 3,000 rules per stylesheet and 1,000,000 characters total, and the asset report lists up to 1,000 URLs. The ZIP checks up to 100 selected assets, with a 3 MB per-file and 20 MB combined download limit. Unselected or blocked files stay linked to their original URLs. It does not include the original project source, scripts, backend, or application behavior. Use collected content and assets only when you have permission.

Swap Fonts retrieves the full Google Fonts family list from the upstream catalog and lets you apply a family to the whole page, headings, body text, or a selected element.
