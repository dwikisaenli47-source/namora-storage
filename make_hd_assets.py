import os
from PIL import Image, ImageDraw, ImageFont

UI_DIR = r"C:\Users\dwiki\Desktop\NamoraStorage_Advertisement\Assets\ui"
FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"
FONT_REG = r"C:\Windows\Fonts\segoeui.ttf"

def make_hd_special_assets():
    print("Generating high-definition polished motion assets...")
    f_h1 = ImageFont.truetype(FONT_BOLD, 36)
    f_h2 = ImageFont.truetype(FONT_BOLD, 28)
    f_body = ImageFont.truetype(FONT_REG, 24)
    f_badge = ImageFont.truetype(FONT_BOLD, 22)
    f_num = ImageFont.truetype(FONT_BOLD, 42)
    
    # 1. Daily Reminder Popup Card (820 x 280)
    rem = Image.new("RGBA", (820, 280), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rem)
    # Dark glassy card
    rd.rounded_rectangle([8, 8, 812, 272], radius=32, fill=(20, 28, 18, 245), outline=(143, 208, 47, 230), width=4)
    # Lime bell/clock container
    rd.rounded_rectangle([42, 45, 175, 178], radius=26, fill=(143, 208, 47, 255))
    # Clock circle
    rd.ellipse([65, 68, 152, 155], outline=(22, 33, 10, 255), width=7)
    rd.line([(108, 112), (108, 85)], fill=(22, 33, 10, 255), width=7)
    rd.line([(108, 112), (132, 112)], fill=(22, 33, 10, 255), width=7)
    
    # Texts
    rd.text((205, 48), "PENGINGAT HARIAN \u2022 18:00", font=f_badge, fill=(143, 208, 47, 255))
    rd.text((205, 84), "Waktunya Cek Stok Hari Ini", font=f_h1, fill=(255, 255, 255, 255))
    rd.text((205, 134), "Semua aktivitas stok barang tercatat otomatis.", font=f_body, fill=(185, 200, 180, 255))
    
    # Pill button
    rd.rounded_rectangle((205, 185, 420, 240), radius=18, fill=(143, 208, 47, 255))
    rd.text((245, 196), "Buka Laporan \u2192", font=f_badge, fill=(22, 33, 10, 255))
    rem.save(os.path.join(UI_DIR, "card_reminder_notification.png"))
    print("Saved card_reminder_notification.png")

    # 2. Stock Comparison Card - BARANG MASUK (840 x 260)
    # Stok awal: 25 unit -> Barang masuk: +10 unit -> Stok setelah: 35 unit
    cmp_in = Image.new("RGBA", (840, 260), (0, 0, 0, 0))
    cd = ImageDraw.Draw(cmp_in)
    cd.rounded_rectangle([8, 8, 832, 252], radius=28, fill=(255, 255, 255, 255), outline=(95, 165, 21, 230), width=4)
    # Header tag
    cd.rounded_rectangle([36, 32, 240, 80], radius=16, fill=(226, 241, 203, 255))
    cd.text((54, 42), "\u2193 BARANG MASUK", font=f_badge, fill=(71, 128, 10, 255))
    cd.text((260, 42), "Linen Premium Sage", font=f_h2, fill=(20, 24, 14, 255))
    
    # 3-step row
    # Step 1: Stok awal 25
    cd.text((45, 110), "Stok Awal", font=f_body, fill=(110, 120, 100, 255))
    cd.text((45, 145), "25 roll", font=f_num, fill=(40, 45, 35, 255))
    
    # Arrow
    cd.text((230, 145), "\u2192", font=f_num, fill=(140, 150, 130, 255))
    
    # Step 2: Badge +10 Masuk
    cd.rounded_rectangle([290, 115, 485, 210], radius=20, fill=(95, 165, 21, 255))
    cd.text((320, 128), "MASUK", font=ImageFont.truetype(FONT_BOLD, 18), fill=(220, 245, 180, 255))
    cd.text((320, 150), "+10 roll", font=f_num, fill=(255, 255, 255, 255))
    
    # Arrow
    cd.text((515, 145), "\u2192", font=f_num, fill=(140, 150, 130, 255))
    
    # Step 3: Stok Akhir 35
    cd.text((570, 110), "Stok Sekarang", font=f_body, fill=(71, 128, 10, 255))
    cd.text((570, 145), "35 roll", font=f_num, fill=(22, 33, 10, 255))
    
    cmp_in.save(os.path.join(UI_DIR, "card_stock_change_in.png"))
    print("Saved card_stock_change_in.png")

    # 3. Stock Comparison Card - BARANG KELUAR (840 x 260)
    # Stok awal: 35 unit -> Barang keluar: -5 unit -> Stok setelah: 30 unit
    cmp_out = Image.new("RGBA", (840, 260), (0, 0, 0, 0))
    cod = ImageDraw.Draw(cmp_out)
    cod.rounded_rectangle([8, 8, 832, 252], radius=28, fill=(255, 255, 255, 255), outline=(47, 127, 209, 230), width=4)
    # Header tag
    cod.rounded_rectangle([36, 32, 240, 80], radius=16, fill=(220, 234, 249, 255))
    cod.text((54, 42), "\u2191 BARANG KELUAR", font=f_badge, fill=(47, 127, 209, 255))
    cod.text((260, 42), "Linen Premium Sage", font=f_h2, fill=(20, 24, 14, 255))
    
    # 3-step row
    cod.text((45, 110), "Stok Awal", font=f_body, fill=(110, 120, 100, 255))
    cod.text((45, 145), "35 roll", font=f_num, fill=(40, 45, 35, 255))
    
    cod.text((230, 145), "\u2192", font=f_num, fill=(140, 150, 130, 255))
    
    cod.rounded_rectangle([290, 115, 485, 210], radius=20, fill=(47, 127, 209, 255))
    cod.text((320, 128), "KELUAR", font=ImageFont.truetype(FONT_BOLD, 18), fill=(210, 230, 255, 255))
    cod.text((320, 150), "-5 roll", font=f_num, fill=(255, 255, 255, 255))
    
    cod.text((515, 145), "\u2192", font=f_num, fill=(140, 150, 130, 255))
    
    cod.text((570, 110), "Stok Sekarang", font=f_body, fill=(47, 127, 209, 255))
    cod.text((570, 145), "30 roll", font=f_num, fill=(15, 45, 80, 255))
    
    cmp_out.save(os.path.join(UI_DIR, "card_stock_change_out.png"))
    print("Saved card_stock_change_out.png")

if __name__ == "__main__":
    make_hd_special_assets()
