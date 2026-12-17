import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

# find fields in item
m = re.findall(r'item\.\w+', text)
print('item fields:', set(m))

# find moves fields
m2 = re.findall(r'move\.\w+', text)
print('move fields:', set(m2))

# find how new item is saved
idx = text.find('function saveItem')
if idx != -1:
    print(text[idx:idx+1000])
