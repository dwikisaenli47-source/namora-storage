import os, sys, json, time, math
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import numpy as np

BASE_DIR = r"C:\Users\dwiki\Desktop\NamoraStorage_Advertisement"
UI_DIR = os.path.join(BASE_DIR, "Assets", "ui")
MOCKUP_DIR = os.path.join(BASE_DIR, "Assets", "mockup")
BRANDING_DIR = os.path.join(BASE_DIR, "Assets", "branding")

os.makedirs(UI_DIR, exist_ok=True)
os.makedirs(MOCKUP_DIR, exist_ok=True)
os.makedirs(BRANDING_DIR, exist_ok=True)

html_path = os.path.abspath(r'c:\Users\dwiki\Desktop\NamoraStorage.html')
file_url = f'file:///{html_path.replace(os.sep, "/")}'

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
    },
    {
        "id": "it_sutra_silk",
        "name": "Sutra Silk Dark Forest",
        "colorName": "Forest Black",
        "colorHex": "#162215",
        "design": "Lustrous Premium",
        "unit": "roll",
        "qty": 0,
        "photo": "",
        "archived": True,
        "archivedAt": 1730310000000,
        "archivedReason": "Stok habis terjual",
        "updatedAt": 1730310000000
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
    },
    {"id": "mv_4", "type": "in", "itemId": "it_kanvas_sand", "itemName": "Kanvas Organic Sand", "qty": 20, "after": 35, "note": "Restock", "ts": 1730250000000, "day": "2026-10-30"},
    {"id": "mv_5", "type": "out", "itemId": "it_katun_toyobo", "itemName": "Katun Toyobo Royal", "qty": 8, "after": 27, "note": "Order 102", "ts": 1730260000000, "day": "2026-10-30"},
    {"id": "mv_6", "type": "in", "itemId": "it_linen_crinkle", "itemName": "Linen Crinkle Olive", "qty": 12, "after": 14, "note": "Restock", "ts": 1730170000000, "day": "2026-10-29"},
    {"id": "mv_7", "type": "out", "itemId": "it_linen_crinkle", "itemName": "Linen Crinkle Olive", "qty": 6, "after": 8, "note": "Sample buyer", "ts": 1730180000000, "day": "2026-10-29"},
    {"id": "mv_8", "type": "in", "itemId": "it_rayon_moss", "itemName": "Rayon Twill Moss", "qty": 18, "after": 18, "note": "Restock", "ts": 1730080000000, "day": "2026-10-28"},
    {"id": "mv_9", "type": "out", "itemId": "it_rayon_moss", "itemName": "Rayon Twill Moss", "qty": 14, "after": 4, "note": "Kirim Butik", "ts": 1730090000000, "day": "2026-10-28"},
]

def capture_ui():
    print("Launching browser to capture authentic Namora Storage UI...")
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        context = browser.new_context(
            viewport={"width": 430, "height": 932},
            device_scale_factor=2
        )
        page = context.new_page()
        page.goto(file_url)
        
        # Populate localStorage
        page.evaluate(f"""() => {{
            localStorage.setItem('ns_items', '{json.dumps(sample_items)}');
            localStorage.setItem('ns_moves', '{json.dumps(sample_moves)}');
        }}""")
        page.reload()
        time.sleep(1.2)
        
        # 1. Full Dashboard
        page.screenshot(path=os.path.join(UI_DIR, "ui_dashboard_full.png"))
        print("Captured ui_dashboard_full.png")
        
        # 2. Hero total stock card
        hero = page.locator(".hero").first
        if hero.count() > 0:
            hero.screenshot(path=os.path.join(UI_DIR, "card_total_stok.png"))
            print("Captured card_total_stok.png")
            
        ring = page.locator(".ring").first
        if ring.count() > 0:
            ring.screenshot(path=os.path.join(UI_DIR, "card_ring_stok.png"))
            print("Captured card_ring_stok.png")
            
        # Two stat cards
        stats = page.locator(".stat")
        if stats.count() >= 2:
            stats.nth(0).screenshot(path=os.path.join(UI_DIR, "card_stat_masuk.png"))
            stats.nth(1).screenshot(path=os.path.join(UI_DIR, "card_stat_keluar.png"))
            print("Captured card_stat_masuk.png and card_stat_keluar.png")
            
        # Calendar card
        cal = page.locator(".card:has(.week)").first
        if cal.count() > 0:
            cal.screenshot(path=os.path.join(UI_DIR, "card_calendar.png"))
            print("Captured card_calendar.png")
            
        # Bottom tabbar
        tabbar = page.locator(".tabbar, .tabbar-in").first
        if tabbar.count() > 0:
            tabbar.screenshot(path=os.path.join(UI_DIR, "card_bottom_nav.png"))
            print("Captured card_bottom_nav.png")
            
        # Center scan button
        scan_btn = page.locator(".fab").first
        if scan_btn.count() > 0:
            scan_btn.screenshot(path=os.path.join(UI_DIR, "btn_scan_center.png"))
            print("Captured btn_scan_center.png")
            
        # 3. Tab: Items (Barang)
        page.click('button[data-tab="items"]')
        time.sleep(0.5)
        page.screenshot(path=os.path.join(UI_DIR, "ui_items_full.png"))
        print("Captured ui_items_full.png")
        
        srch = page.locator(".search").first
        if srch.count() > 0:
            srch.screenshot(path=os.path.join(UI_DIR, "card_search_bar.png"))
            
        chips = page.locator(".chips").first
        if chips.count() > 0:
            chips.screenshot(path=os.path.join(UI_DIR, "card_filter_chips.png"))
            
        items = page.locator(".item")
        if items.count() >= 3:
            items.nth(0).screenshot(path=os.path.join(UI_DIR, "card_item_sage.png"))
            items.nth(1).screenshot(path=os.path.join(UI_DIR, "card_item_toyobo.png"))
            items.nth(2).screenshot(path=os.path.join(UI_DIR, "card_item_crinkle.png"))
            print("Captured individual item cards: Sage, Toyobo, Crinkle")
            
        # Click on first item to open detail
        items.nth(0).click()
        time.sleep(0.5)
        page.screenshot(path=os.path.join(UI_DIR, "ui_detail_sheet.png"))
        print("Captured ui_detail_sheet.png")
        sheet = page.locator(".sheet").first
        if sheet.count() > 0:
            sheet.screenshot(path=os.path.join(UI_DIR, "card_detail_modal.png"))
            
        # Close sheet
        page.keyboard.press("Escape")
        time.sleep(0.3)
        
        # 4. Action sheet (click .fab)
        scan_btn.click()
        time.sleep(0.5)
        page.screenshot(path=os.path.join(UI_DIR, "ui_action_sheet.png"))
        print("Captured ui_action_sheet.png")
        
        # Click "Barang Masuk"
        in_btn = page.locator("button:has-text('Barang Masuk'), [data-act='in']").first
        if in_btn.count() > 0:
            in_btn.click()
            time.sleep(0.5)
            page.screenshot(path=os.path.join(UI_DIR, "ui_barang_masuk_sheet.png"))
            print("Captured ui_barang_masuk_sheet.png")
            sheet_in = page.locator(".sheet").first
            if sheet_in.count() > 0:
                sheet_in.screenshot(path=os.path.join(UI_DIR, "card_masuk_form.png"))
            page.keyboard.press("Escape")
            time.sleep(0.3)
            
        # Action sheet -> "Barang Keluar"
        scan_btn.click()
        time.sleep(0.4)
        out_btn = page.locator("button:has-text('Barang Keluar'), [data-act='out']").first
        if out_btn.count() > 0:
            out_btn.click()
            time.sleep(0.5)
            page.screenshot(path=os.path.join(UI_DIR, "ui_barang_keluar_sheet.png"))
            print("Captured ui_barang_keluar_sheet.png")
            sheet_out = page.locator(".sheet").first
            if sheet_out.count() > 0:
                sheet_out.screenshot(path=os.path.join(UI_DIR, "card_keluar_form.png"))
            page.keyboard.press("Escape")
            time.sleep(0.3)

        # 5. Tab: Report (Laporan)
        page.click('button[data-tab="report"]')
        time.sleep(0.5)
        page.screenshot(path=os.path.join(UI_DIR, "ui_report_full.png"))
        print("Captured ui_report_full.png")
        
        chart = page.locator(".card:has(.plot)").first
        if chart.count() > 0:
            chart.screenshot(path=os.path.join(UI_DIR, "card_report_chart.png"))
            print("Captured card_report_chart.png")
            
        table_btn = page.locator("button:has-text('Tabel'), [data-act='rep-view'][data-v='table']").first
        if table_btn.count() > 0:
            table_btn.click()
            time.sleep(0.4)
            table = page.locator(".card:has(table.tb)").first
            if table.count() > 0:
                table.screenshot(path=os.path.join(UI_DIR, "card_report_table.png"))
                print("Captured card_report_table.png")

        # 6. Tab: Menu -> Arsip
        page.click('button[data-tab="menu"]')
        time.sleep(0.4)
        page.screenshot(path=os.path.join(UI_DIR, "ui_menu_full.png"))
        
        arch_btn = page.locator("button:has-text('Arsip'), [data-act='menu-sub'][data-s='archive']").first
        if arch_btn.count() > 0:
            arch_btn.click()
            time.sleep(0.4)
            page.screenshot(path=os.path.join(UI_DIR, "ui_archive_full.png"))
            print("Captured ui_archive_full.png")
            arch_item = page.locator(".item").first
            if arch_item.count() > 0:
                arch_item.screenshot(path=os.path.join(UI_DIR, "card_archive_item.png"))
        
        browser.close()

# ----------------- CREATE PHONE FRAME MOCKUP -----------------
def create_phone_mockup():
    print("Generating sleek smartphone frame mockup...")
    frame_w, frame_h = 940, 1940
    inner_w, inner_h = 860, 1864
    corner_r = 75
    
    img = Image.new("RGBA", (frame_w, frame_h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    
    # Outer dark titanium chassis
    draw.rounded_rectangle([0, 0, frame_w, frame_h], radius=corner_r, fill=(24, 28, 24, 255), outline=(60, 75, 55, 255), width=4)
    # Subtle lime edge rim reflection
    draw.rounded_rectangle([2, 2, frame_w-2, frame_h-2], radius=corner_r, outline=(143, 208, 47, 80), width=2)
    # Inner bezel
    draw.rounded_rectangle([32, 32, frame_w-32, frame_h-32], radius=56, fill=(12, 16, 12, 255))
    
    # Screen Cutout (transparent)
    screen_mask = Image.new("L", (frame_w, frame_h), 255)
    s_draw = ImageDraw.Draw(screen_mask)
    s_draw.rounded_rectangle([40, 38, 40 + inner_w, 38 + inner_h], radius=48, fill=0)
    
    r, g, b, a = img.split()
    a = Image.fromarray(np.minimum(np.array(a), np.array(screen_mask)))
    img = Image.merge("RGBA", (r, g, b, a))
    
    # Dynamic Island
    draw = ImageDraw.Draw(img)
    pill_w, pill_h = 160, 42
    pill_x = (frame_w - pill_w) // 2
    pill_y = 52
    draw.rounded_rectangle([pill_x, pill_y, pill_x + pill_w, pill_y + pill_h], radius=21, fill=(0, 0, 0, 255), outline=(35, 45, 30, 255), width=2)
    draw.ellipse([pill_x + pill_w - 32, pill_y + 11, pill_x + pill_w - 12, pill_y + 31], fill=(15, 25, 35, 255))
    draw.ellipse([pill_x + pill_w - 24, pill_y + 18, pill_x + pill_w - 20, pill_y + 22], fill=(80, 120, 200, 180))
    
    out_path = os.path.join(MOCKUP_DIR, "phone_frame.png")
    img.save(out_path)
    print(f"Saved {out_path}")

# ----------------- CREATE SPECIAL MOTION ASSETS -----------------
def create_special_assets():
    print("Generating special motion graphics assets (badges, logos, reminder, stock changes)...")
    
    # 1. Namora Storage Emblem Logo (600x600)
    logo = Image.new("RGBA", (600, 600), (0, 0, 0, 0))
    ld = ImageDraw.Draw(logo)
    ld.ellipse([50, 50, 550, 550], fill=(143, 208, 47, 255), outline=(195, 245, 110, 255), width=10)
    ld.polygon([(190, 430), (190, 170), (250, 170), (350, 340), (350, 170), (410, 170), (410, 430), (350, 430), (250, 260), (250, 430)], fill=(22, 33, 10, 255))
    logo.save(os.path.join(BRANDING_DIR, "logo_namora.png"))
    
    # 2. Daily Reminder Popup Card (780x280)
    rem = Image.new("RGBA", (780, 280), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rem)
    rd.rounded_rectangle([10, 10, 770, 270], radius=28, fill=(22, 30, 18, 240), outline=(143, 208, 47, 220), width=4)
    rd.rounded_rectangle([40, 40, 160, 160], radius=24, fill=(143, 208, 47, 255))
    rd.ellipse([60, 60, 140, 140], outline=(22, 33, 10, 255), width=6)
    rd.line([(100, 100), (100, 75)], fill=(22, 33, 10, 255), width=6)
    rd.line([(100, 100), (120, 100)], fill=(22, 33, 10, 255), width=6)
    
    rd.text((185, 52), "PENGINGAT HARIAN \u2022 18:00", fill=(143, 208, 47, 255))
    rd.text((185, 90), "Waktunya Cek Stok Hari Ini", fill=(255, 255, 255, 255))
    rd.text((185, 130), "Semua aktivitas barang tercatat otomatis.", fill=(180, 195, 170, 255))
    rd.rounded_rectangle((185, 180, 360, 230), radius=15, fill=(143, 208, 47, 255))
    rd.text((215, 195), "Buka Laporan", fill=(22, 33, 10, 255))
    rem.save(os.path.join(UI_DIR, "card_reminder_notification.png"))
    
    # 3. Stock Comparison Card (+10 Masuk: 25 -> 35)
    cmp_in = Image.new("RGBA", (760, 240), (0, 0, 0, 0))
    cd = ImageDraw.Draw(cmp_in)
    cd.rounded_rectangle([10, 10, 750, 230], radius=24, fill=(255, 255, 255, 250), outline=(95, 165, 21, 200), width=4)
    cd.rounded_rectangle([36, 36, 210, 84], radius=16, fill=(226, 241, 203, 255))
    cd.text((54, 48), "\u2193 BARANG MASUK", fill=(71, 128, 10, 255))
    cd.text((230, 48), "Linen Premium Sage", fill=(20, 24, 14, 255))
    cd.text((40, 120), "Stok Awal: 25 unit", fill=(108, 115, 96, 255))
    cd.rounded_rectangle([250, 105, 410, 170], radius=18, fill=(95, 165, 21, 255))
    cd.text((280, 122), "+10 unit", fill=(255, 255, 255, 255))
    cd.text((450, 115), "Stok Baru: 35 roll", fill=(22, 33, 10, 255))
    cmp_in.save(os.path.join(UI_DIR, "card_stock_change_in.png"))
    
    # 4. Stock Comparison Card (-5 Keluar: 35 -> 30)
    cmp_out = Image.new("RGBA", (760, 240), (0, 0, 0, 0))
    cod = ImageDraw.Draw(cmp_out)
    cod.rounded_rectangle([10, 10, 750, 230], radius=24, fill=(255, 255, 250, 250), outline=(47, 127, 209, 200), width=4)
    cod.rounded_rectangle([36, 36, 210, 84], radius=16, fill=(220, 234, 249, 255))
    cod.text((54, 48), "\u2191 BARANG KELUAR", fill=(47, 127, 209, 255))
    cod.text((230, 48), "Linen Premium Sage", fill=(20, 24, 14, 255))
    cod.text((40, 120), "Stok Awal: 35 unit", fill=(108, 115, 96, 255))
    cod.rounded_rectangle([250, 105, 410, 170], radius=18, fill=(47, 127, 209, 255))
    cod.text((285, 122), "-5 unit", fill=(255, 255, 255, 255))
    cod.text((450, 115), "Stok Baru: 30 roll", fill=(20, 24, 14, 255))
    cmp_out.save(os.path.join(UI_DIR, "card_stock_change_out.png"))
    
    # 5. Fabric Photo Sample (Linen Sage Texture)
    tex = Image.new("RGBA", (500, 500), (141, 163, 133, 255))
    td = ImageDraw.Draw(tex)
    for y in range(0, 500, 6):
        td.line([(0, y), (500, y)], fill=(130, 152, 122, 180), width=2)
    for x in range(0, 500, 6):
        td.line([(x, 0), (x, 500)], fill=(155, 177, 145, 140), width=2)
    tex.save(os.path.join(UI_DIR, "fabric_sample_linen.png"))
    
    # 6. Glowing Shutter Iris Graphic
    iris = Image.new("RGBA", (400, 400), (0, 0, 0, 0))
    idr = ImageDraw.Draw(iris)
    idr.ellipse([20, 20, 380, 380], fill=(12, 16, 10, 220), outline=(143, 208, 47, 255), width=8)
    idr.ellipse([80, 80, 320, 320], outline=(143, 208, 47, 180), width=4)
    for a in range(0, 360, 45):
        rad = math.radians(a)
        x1 = 200 + 130 * math.cos(rad)
        y1 = 200 + 130 * math.sin(rad)
        x2 = 200 + 50 * math.cos(rad + 0.6)
        y2 = 200 + 50 * math.sin(rad + 0.6)
        idr.line([(x1, y1), (x2, y2)], fill=(143, 208, 47, 255), width=5)
    iris.save(os.path.join(UI_DIR, "camera_shutter_iris.png"))
    
    # 7. Neon Green Grid Background Pattern
    grid = Image.new("RGBA", (1080, 1920), (8, 14, 8, 255))
    gd = ImageDraw.Draw(grid)
    for y in range(0, 1920, 80):
        gd.line([(0, y), (1080, y)], fill=(20, 45, 18, 120), width=1)
    for x in range(0, 1080, 80):
        gd.line([(x, 0), (x, 1920)], fill=(20, 45, 18, 120), width=1)
    grid.save(os.path.join(BRANDING_DIR, "neon_grid_bg.png"))
    
    print("All special motion assets created successfully!")

if __name__ == "__main__":
    capture_ui()
    create_phone_mockup()
    create_special_assets()
