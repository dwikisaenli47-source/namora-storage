import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('function bottomNav')
if idx == -1:
    idx = text.find('bnav')
print(text[idx-100:idx+800])
