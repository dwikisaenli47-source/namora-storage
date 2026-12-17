import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

# find where tabs "home", "items", "report" are created
for m in re.finditer(r'data-tab=["\'](\w+)["\']', text):
    start = max(0, m.start() - 50)
    end = min(len(text), m.end() + 100)
    print(text[start:end])
    print('---')
