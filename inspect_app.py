import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

print('Length of file:', len(text))
tabs = re.findall(r"tab\s*===\s*['\"]([^'\"]+)['\"]", text)
print('Tabs found:', set(tabs))

views = re.findall(r"view\s*===\s*['\"]([^'\"]+)['\"]", text)
print('Views found:', set(views))

# Let's find script section
script_match = re.search(r'<script>(.*)</script>', text, re.DOTALL)
if script_match:
    script_content = script_match.group(1)
    print('Script length:', len(script_content))
    # Look for sample items
    for line in script_content.splitlines():
        if 'SAMPLE' in line or 'INITIAL' in line or 'ITEMS' in line or 'items =' in line or 'state =' in line:
            print('Line match:', line[:120])
