import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

m = re.search(r'const Store\s*=\s*\{.*?\n\};', text, re.DOTALL)
if m:
    print('Store definition:\n', m.group(0)[:800])
else:
    # search for Store =
    for line in text.splitlines():
        if 'Store' in line:
            print(line[:100])
