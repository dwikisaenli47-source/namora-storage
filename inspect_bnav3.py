import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('tabbar-in')
print(text[idx:idx+800])
