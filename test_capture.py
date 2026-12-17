import os, json, time
from playwright.sync_api import sync_playwright

html_path = os.path.abspath(r'c:\Users\dwiki\Desktop\NamoraStorage.html')
file_url = f'file:///{html_path.replace(os.sep, "/")}'

# Sample items matching the prompt
sample_items = [
    {
        "id": "it_linen_sage",
        "name": "Linen Premium Sage",
        "colorName": "Sage Green",
        "colorHex": "#8DA385",
        "design": "Polos Soft Weave",
        "unit": "roll",
        "qty": 30,
        "photo": "",
        "archived": False,
        "archivedAt": None,
        "archivedReason": "",
        "updatedAt": 1730355000000
    },
    {
        "id": "it_katun_toyobo",
        "name": "Katun Toyobo Royal",
        "colorName": "Emerald Deep",
        "colorHex": "#234E35",
        "design": "Polos Halus",
        "unit": "roll",
        "qty": 42,
        "photo": "",
        "archived": False,
        "archivedAt": None,
        "archivedReason": "",
        "updatedAt": 1730350000000
    },
    {
        "id": "it_linen_crinkle",
        "name": "Linen Crinkle Olive",
        "colorName": "Olive Green",
        "colorHex": "#6B7B3E",
        "design": "Textured Crinkle",
        "unit": "roll",
        "qty": 8,
        "photo": "",
        "archived": False,
        "archivedAt": None,
        "archivedReason": "",
        "updatedAt": 1730340000000
    },
    {
        "id": "it_kanvas_sand",
        "name": "Kanvas Organic Sand",
        "colorName": "Warm Beige",
        "colorHex": "#D4C5A9",
        "design": "Heavy 14oz",
        "unit": "roll",
        "qty": 35,
        "photo": "",
        "archived": False,
        "archivedAt": None,
        "archivedReason": "",
        "updatedAt": 1730330000000
    },
    {
        "id": "it_rayon_moss",
        "name": "Rayon Twill Moss",
        "colorName": "Forest Moss",
        "colorHex": "#39513B",
        "design": "Silky Soft Drape",
        "unit": "roll",
        "qty": 4,
        "photo": "",
        "archived": False,
        "archivedAt": None,
        "archivedReason": "",
        "updatedAt": 1730320000000
    }
]

today_str = "2026-10-31"
sample_moves = [
    {
        "id": "mv_1",
        "type": "in",
        "itemId": "it_linen_sage",
        "itemName": "Linen Premium Sage",
        "colorName": "Sage Green",
        "colorHex": "#8DA385",
        "design": "Polos Soft Weave",
        "unit": "roll",
        "qty": 10,
        "after": 35,
        "note": "Restock supplier Bandung",
        "photo": "",
        "ts": 1730355000000,
        "day": today_str
    },
    {
        "id": "mv_2",
        "type": "out",
        "itemId": "it_linen_sage",
        "itemName": "Linen Premium Sage",
        "colorName": "Sage Green",
        "colorHex": "#8DA385",
        "design": "Polos Soft Weave",
        "unit": "roll",
        "qty": 5,
        "after": 30,
        "note": "Pengiriman Distro Jakarta",
        "photo": "",
        "ts": 1730358000000,
        "day": today_str
    },
    {
        "id": "mv_3",
        "type": "in",
        "itemId": "it_katun_toyobo",
        "itemName": "Katun Toyobo Royal",
        "colorName": "Emerald Deep",
        "colorHex": "#234E35",
        "design": "Polos Halus",
        "unit": "roll",
        "qty": 15,
        "after": 42,
        "note": "Pengadaan Pabrik Solo",
        "photo": "",
        "ts": 1730345000000,
        "day": today_str
    }
]

out_dir = r"C:\Users\dwiki\Desktop\Namora-app\test_captures"
os.makedirs(out_dir, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge")
    context = browser.new_context(
        viewport={"width": 430, "height": 932},
        device_scale_factor=2
    )
    page = context.new_page()
    page.goto(file_url)
    
    # inject localStorage
    page.evaluate(f"""() => {{
        localStorage.setItem('ns_items', '{json.dumps(sample_items)}');
        localStorage.setItem('ns_moves', '{json.dumps(sample_moves)}');
        if (window.Store && window.Store.init) {{
            window.Store.init();
        }}
    }}""")
    
    page.reload()
    time.sleep(1)
    
    # take screenshot
    page.screenshot(path=os.path.join(out_dir, "home_screen.png"))
    print("Captured home_screen.png")
    
    browser.close()
