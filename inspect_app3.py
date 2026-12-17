import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Let's inspect S definition
m = re.search(r'const S\s*=\s*\{[^}]+\};', text)
if m:
    print('S:', m.group(0))

# Let's find viewHome, viewItems, viewReport, viewArchive, viewMenu
for fn in ['viewHome', 'viewItems', 'viewReport', 'viewArchive', 'viewMenu', 'modal', 'sheet', 'openIn', 'openOut', 'detail']:
    f_match = re.search(rf'function {fn}\s*\([^)]*\)\s*\{{', text)
    if f_match:
        print('Found function:', fn)
