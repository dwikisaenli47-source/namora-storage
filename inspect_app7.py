import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('function saveMove')
if idx != -1:
    print('saveMove:\n', text[idx:idx+1200])
else:
    # search where moves are added
    idx2 = text.find("coll==='items'")
    print('Around coll:\n', text[idx2-200:idx2+400])
