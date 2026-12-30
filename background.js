importScripts("vendor/fflate.js");
let fontArchive;
async function loadBundledFonts(paths) {
  if (!fontArchive) fontArchive = fetch(chrome.runtime.getURL("vendor/font-library.zip")).then((response) => {
    if (!response.ok) throw new Error("Font library unavailable");
    return response.arrayBuffer();
  }).catch((error) => { fontArchive = null; throw error; });
  const archive = new Uint8Array(await fontArchive);
  const selected = new Set(paths);
  const files = fflate.unzipSync(archive, { filter: (file) => selected.has(file.name) });
  return Object.fromEntries(Object.entries(files).map(([name, bytes]) => {
    let binary = "";
    for (let index = 0; index < bytes.length; index += 0x8000) binary += String.fromCharCode(...bytes.subarray(index, index + 0x8000));
    return [name, btoa(binary)];
  }));
}

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab.id) return;
  try {
    // User-origin !important rules outrank page styles that hide the toolbar.
    try {
      await chrome.scripting.insertCSS({
        target: { tabId: tab.id },
        files: ["host.css"],
        origin: "USER"
      });
    } catch (error) {
      // Keep the regular inline-style fallback available on restricted pages.
      console.debug("PageLens host protection stylesheet was unavailable.", error);
    }
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["vendor/fflate.js", "vendor/highlight.js", "vendor/prettier.js", "vendor/prettier-html.js", "vendor/prettier-postcss.js", "vendor/prettier-babel.js", "vendor/prettier-estree.js", "vendor/prettier-typescript.js", "vendor/prettier-markdown.js", "vendor/prettier-yaml.js", "vendor/prettier-graphql.js", "vendor/font-catalog.js", "content.js"]
    });
  } catch (error) {
    console.warn("PageLens could not open on this page.", error);
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!message || !sender.tab?.id) return;

  if (message.type === "pagelens:bundled-fonts") {
    const paths = Array.isArray(message.paths) ? message.paths.filter((path) => typeof path === "string" && /^[a-z0-9-]+\/[a-z0-9-]+\.woff2$/.test(path)).slice(0, 120) : [];
    loadBundledFonts(paths).then((files) => sendResponse({ ok: true, files })).catch((error) => sendResponse({ ok: false, error: error.message }));
    return true;
  }

  if (message.type === "pagelens:capture-visible") {
    (async () => {
      const tabId = sender.tab.id;
      try {
        await chrome.tabs.sendMessage(tabId, { type: "pagelens:hide-for-capture" });
        await new Promise((resolve) => setTimeout(resolve, 100));
        const dataUrl = await chrome.tabs.captureVisibleTab(sender.tab.windowId, {
          format: "png"
        });
        await chrome.tabs.sendMessage(tabId, { type: "pagelens:restore-after-capture" });
        await chrome.downloads.download({
          url: dataUrl,
          filename: `pagelens-capture-${new Date().toISOString().replace(/[:.]/g, "-")}.png`,
          saveAs: true
        });
        sendResponse({ ok: true });
      } catch (error) {
        try {
          await chrome.tabs.sendMessage(tabId, { type: "pagelens:restore-after-capture" });
        } catch (_) {}
        sendResponse({ ok: false, error: error.message || "Capture failed." });
      }
    })();
    return true;
  }

  if (message.type === "pagelens:capture-frame") {
    chrome.tabs.captureVisibleTab(sender.tab.windowId, { format: "png" })
      .then((dataUrl) => sendResponse({ ok: true, dataUrl }))
      .catch((error) => sendResponse({ ok: false, error: error.message || "Capture failed." }));
    return true;
  }

  if (message.type === "pagelens:download-url") {
    chrome.downloads.download({
      url: message.url,
      filename: message.filename || "pagelens-asset",
      saveAs: true
    }).then((downloadId) => sendResponse({ ok: true, downloadId }))
      .catch((error) => sendResponse({ ok: false, error: error.message }));
    return true;
  }
});
