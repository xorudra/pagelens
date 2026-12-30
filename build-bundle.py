"""Copy the pinned, locally installed PageLens runtime libraries and font files."""
from pathlib import Path
import json
import re
import shutil
import zipfile

root = Path(__file__).resolve().parent
modules = root / '.pagelens-deps' / 'node_modules'
vendor = root / 'vendor'
vendor.mkdir(exist_ok=True)

libraries = {
    'fflate.js': 'fflate/umd/index.js',
    'highlight.js': '@highlightjs/cdn-assets/highlight.min.js',
    'prettier.js': 'prettier/standalone.js',
}
for parser in ('html', 'postcss', 'babel', 'estree', 'typescript', 'markdown', 'yaml', 'graphql'):
    libraries[f'prettier-{parser}.js'] = f'prettier/plugins/{parser}.js'
for destination, source in libraries.items():
    shutil.copyfile(modules / source, vendor / destination)

licenses = vendor / 'licenses'
licenses.mkdir(exist_ok=True)
for package, source in [('fflate', 'fflate/LICENSE'), ('highlight.js', '@highlightjs/cdn-assets/LICENSE'), ('prettier', 'prettier/LICENSE')]:
    shutil.copyfile(modules / source, licenses / f'{package}.txt')

catalog = []
font_archive = zipfile.ZipFile(vendor / 'font-library.zip', 'w', compression=zipfile.ZIP_STORED)
for package in sorted((modules / '@fontsource').iterdir()):
    if not package.is_dir():
        continue
    faces = []
    family = None
    for css in sorted(package.glob('*.css')):
        if not re.fullmatch(r'[a-z][a-z0-9-]*-(?:300|400|500|600|700|800)(?:-italic)?\.css', css.name):
            continue
        for block in re.findall(r'@font-face\s*\{([^}]+)\}', css.read_text(encoding='utf-8')):
            def value(prop):
                match = re.search(r'(?:^|;)\s*' + prop + r'\s*:\s*([^;]+)', block)
                return match.group(1).strip() if match else ''
            source = re.search(r'url\(\./files/([^)]*\.woff2)\)', value('src'))
            if not source:
                continue
            family = value('font-family').strip("'\"")
            filename = source.group(1)
            archive_path = f'{package.name}/{filename}'
            font_archive.write(package / 'files' / filename, archive_path)
            faces.append({'path': archive_path, 'weight': value('font-weight'), 'style': value('font-style'), 'range': value('unicode-range')})
    if faces:
        catalog.append({'family': family, 'faces': faces})
        shutil.copyfile(package / 'LICENSE', licenses / f'font-{package.name}.txt')
font_archive.close()
(vendor / 'font-catalog.js').write_text('globalThis.PageLensFontCatalog = ' + json.dumps(catalog, ensure_ascii=True, separators=(',', ':')) + ';\n', encoding='utf-8')
print(f'Bundled {len(libraries)} libraries and {len(catalog)} font families')
