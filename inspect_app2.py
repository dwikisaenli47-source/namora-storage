import re

with open(r'c:\Users\dwiki\Desktop\NamoraStorage.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Look for bottom navigation
nav_match = re.search(r'nav[^>]*class="[^"]*nav[^"]*"[^>]*>.*?</nav>', text, re.DOTALL)
if not nav_match:
    nav_match = re.search(r'<div[^>]*class="[^"]*nav[^"]*"[^>]*>.*?</div>', text, re.DOTALL)
if nav_match:
    print('Nav HTML snippet:\n', nav_match.group(0)[:600])

# Let's search for modal or sheets or tabs
for m in re.finditer(r'tab\s*===\s*["\'](\w+)["\']', text):
    start = max(0, m.start() - 100)
    end = min(len(text), m.end() + 200)
    print('Tab snippet around', m.group(1), ':\n', text[start:end], '\n---')
