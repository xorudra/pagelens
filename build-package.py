"""Build the extension ZIP from staged Git blobs for byte-for-byte CI parity."""
from pathlib import Path
import subprocess
import zipfile

root = Path(__file__).resolve().parent
files = ["manifest.json", "content.js", "background.js", "host.css",
         "icon16.png", "icon48.png", "icon128.png"]
vendor = subprocess.check_output(["git", "ls-files", "vendor"], cwd=root, text=True)
files.extend(vendor.splitlines())
with zipfile.ZipFile(root / "pagelens.zip", "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as package:
    for name in sorted(files):
        data = subprocess.check_output(["git", "show", f":{name}"], cwd=root)
        package.writestr(name, data)
print(f"Packaged {len(files)} committed files.")
