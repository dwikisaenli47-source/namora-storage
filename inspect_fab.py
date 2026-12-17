import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

for m in re.finditer(r'class="fab"', text):
    print(text[m.start()-50:m.start()+200])
