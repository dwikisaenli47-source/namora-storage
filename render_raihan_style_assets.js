const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outDir = path.join(__dirname, 'raihan_assets');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

// Read the home app screenshot as base64
const homeImgBase64 = fs.readFileSync(path.join(__dirname, 'ui_frames', 'screen_home.png')).toString('base64');
const homeDataUrl = `data:image/png;base64,${homeImgBase64}`;

async function renderPlates() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });

  const fontHeader = `
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800;900&family=DM+Mono:wght@500;700&display=swap" rel="stylesheet">
    <style>
      :root {
        --lime: #8FD02F;
        --deep: #47800A;
        --ink: #14180E;
        --bg-green: #15803D;
        --font: 'Plus Jakarta Sans', sans-serif;
        --mono: 'DM Mono', monospace;
      }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1920px; height: 1080px;
        background: #FFFFFF;
        font-family: var(--font);
        color: var(--ink);
        overflow: hidden;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  `;

  async function renderHTML(name, htmlContent) {
    const fullHtml = `<!DOCTYPE html><html><head><meta charset="utf-8">${fontHeader}</head><body>${htmlContent}</body></html>`;
    await page.setContent(fullHtml, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 400));
    const outPath = path.join(outDir, name);
    await page.screenshot({ path: outPath });
    console.log(`Rendered ${name} (${fs.statSync(outPath).size} bytes)`);
  }

  // 1. Hook Text: "Masih repot kelola stok?"
  await renderHTML('plate1_question.png', `
    <div style="text-align:center;">
      <h1 style="font-size:96px;font-weight:900;letter-spacing:-0.03em;color:#14180E;line-height:1.2;">
        Masih repot kelola stok?
      </h1>
    </div>
  `);

  // 2. Meet NamoraStorage Reveal: "Meet [Logo] namorastorage"
  await renderHTML('plate2_meet.png', `
    <div style="display:flex;align-items:center;justify-content:center;gap:32px;">
      <span style="font-size:110px;font-weight:900;letter-spacing:-0.03em;color:#14180E;">Meet</span>
      <div style="width:110px;height:110px;background:#8FD02F;border-radius:50%;display:grid;place-items:center;box-shadow:0 12px 36px rgba(143,208,47,0.45);flex:none;">
        <span style="color:#16210A;font-weight:900;font-size:64px;margin-top:-4px;">N</span>
      </div>
      <span style="font-size:110px;font-weight:900;letter-spacing:-0.03em;color:#14180E;">namorastorage</span>
    </div>
  `);

  // 3. Isolated Logo for punch-in zoom
  await renderHTML('plate3_logo_isolated.png', `
    <div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;">
      <div style="width:280px;height:280px;background:#8FD02F;border-radius:50%;display:grid;place-items:center;box-shadow:0 20px 60px rgba(143,208,47,0.5);">
        <span style="color:#16210A;font-weight:900;font-size:160px;margin-top:-10px;">N</span>
      </div>
    </div>
  `);

  // 4. Smartphone Showcase (Phone in center, "Satu aplikasi" on left, "Semua stok" on right, 3D floating pills)
  await renderHTML('plate4_phone_showcase.png', `
    <div style="width:100%;height:100%;background:linear-gradient(135deg, #22C55E 0%, #16A34A 50%, #15803D 100%);display:flex;align-items:center;justify-content:space-between;padding:0 140px;position:relative;">
      <!-- Subtle ambient glow -->
      <div style="position:absolute;width:1200px;height:1200px;border-radius:50%;background:radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 60%);left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none;"></div>

      <!-- Floating 3D Pill Capsules in Parallax -->
      <div style="position:absolute;top:120px;right:220px;width:140px;height:60px;background:rgba(255,255,255,0.85);border-radius:999px;transform:rotate(-25deg);box-shadow:0 16px 32px rgba(0,0,0,0.18);"></div>
      <div style="position:absolute;bottom:140px;left:180px;width:180px;height:70px;background:#FFFFFF;border-radius:999px;transform:rotate(18deg);box-shadow:0 20px 40px rgba(0,0,0,0.22);"></div>
      <div style="position:absolute;top:200px;left:340px;width:40px;height:40px;background:#CDE8A4;border-radius:50%;box-shadow:0 10px 20px rgba(0,0,0,0.15);"></div>

      <!-- Left Text -->
      <div style="flex:1;text-align:right;padding-right:90px;z-index:2;">
        <h2 style="font-size:82px;font-weight:900;color:#FFFFFF;letter-spacing:-0.03em;line-height:1.1;text-shadow:0 4px 20px rgba(0,0,0,0.15);">
          Satu<br>aplikasi.
        </h2>
      </div>

      <!-- Centered Smartphone Mockup -->
      <div style="position:relative;z-index:5;width:440px;height:880px;background:#14180E;border-radius:58px;padding:14px;box-shadow:0 50px 120px rgba(0,0,0,0.4), 0 0 0 4px rgba(255,255,255,0.25);">
        <!-- Dynamic Island -->
        <div style="position:absolute;top:24px;left:50%;transform:translateX(-50%);width:120px;height:26px;background:#000;border-radius:16px;z-index:10;"></div>
        <!-- Screen -->
        <div style="width:100%;height:100%;border-radius:46px;background:#EDEFE8;overflow:hidden;position:relative;">
          <img src="${homeDataUrl}" style="width:100%;height:auto;display:block;" />
        </div>
      </div>

      <!-- Right Text -->
      <div style="flex:1;text-align:left;padding-left:90px;z-index:2;">
        <h2 style="font-size:82px;font-weight:900;color:#FFFFFF;letter-spacing:-0.03em;line-height:1.1;text-shadow:0 4px 20px rgba(0,0,0,0.15);">
          Semua<br>stok rapi.
        </h2>
      </div>
    </div>
  `);

  // 5. Micro-UI Interaction: Floating Search Bar & Focused Card Stack
  await renderHTML('plate5_search_ui.png', `
    <div style="width:100%;height:100%;background:#F8FAF6;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;">
      <!-- Green radial backdrop halo -->
      <div style="position:absolute;width:800px;height:800px;border-radius:50%;background:radial-gradient(circle, rgba(143,208,47,0.25) 0%, transparent 65%);"></div>
      
      <!-- Top Decorative 3D circle -->
      <div style="position:absolute;top:60px;right:180px;width:180px;height:180px;border-radius:50%;background:#16A34A;box-shadow:0 20px 50px rgba(22,163,74,0.35);"></div>

      <!-- Floating Search Bar -->
      <div style="width:840px;background:#FFFFFF;border-radius:999px;padding:20px 36px;display:flex;align-items:center;gap:24px;box-shadow:0 20px 50px rgba(20,24,14,0.12);border:2px solid #E5E7EB;margin-bottom:32px;z-index:5;">
        <div style="width:48px;height:48px;border-radius:50%;background:#F97316;display:grid;place-items:center;color:#FFF;font-size:24px;font-weight:900;">
          ◎
        </div>
        <div style="flex:1;font-size:36px;font-weight:700;color:#14180E;display:flex;align-items:center;">
          <span>Cari Sprei Katun</span>
          <span style="display:inline-block;width:3px;height:42px;background:#16A34A;margin-left:4px;animation:blink 1s infinite;"></span>
        </div>
        <div style="font-size:32px;color:#9CA3AF;">🔍</div>
      </div>

      <!-- Focused Card (Selected Result) with Hand Cursor -->
      <div style="position:relative;z-index:5;width:840px;">
        <!-- Background blurred cards -->
        <div style="width:780px;margin:0 auto 12px;background:#FFFFFF;border-radius:28px;padding:16px 28px;display:flex;align-items:center;justify-content:space-between;opacity:0.4;filter:blur(3px);">
          <span style="font-size:22px;font-weight:700;">Selimut Tebal Navy • 3 pcs</span>
          <span style="font-size:20px;">🔖</span>
        </div>

        <!-- Sharp Foreground Focused Card -->
        <div style="background:#FFFFFF;border-radius:36px;padding:28px 40px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 30px 70px rgba(20,24,14,0.18);border:2.5px solid #14180E;position:relative;">
          <div style="display:flex;align-items:center;gap:24px;">
            <div style="width:60px;height:60px;border-radius:50%;background:#F3F4F6;display:grid;place-items:center;font-size:30px;">
              🕒
            </div>
            <div>
              <div style="font-size:32px;font-weight:800;color:#14180E;">Sprei Katun Queen</div>
              <div style="font-size:20px;color:#6B7280;font-weight:600;margin-top:2px;">Gudang Utama • 200 × 160 cm • Putih</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:24px;">
            <div style="text-align:right;">
              <div style="font-size:32px;font-weight:900;color:#15803D;font-family:var(--mono);">25 pcs</div>
              <div style="font-size:16px;color:#15803D;font-weight:800;">✓ STOK AMAN</div>
            </div>
            <div style="width:52px;height:52px;background:#F3F4F6;border-radius:16px;display:grid;place-items:center;font-size:26px;">
              🔖
            </div>
          </div>

          <!-- Hand Cursor Pointing & Clicking -->
          <div style="position:absolute;right:30px;bottom:-35px;z-index:20;filter:drop-shadow(0 10px 20px rgba(0,0,0,0.3));">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
              <path d="M9 11V4.5C9 3.67 9.67 3 10.5 3C11.33 3 12 3.67 12 4.5V10.5M12 7.5C12 6.67 12.67 6 13.5 6C14.33 6 15 6.67 15 7.5V11M15 9.5C15 8.67 15.67 8 16.5 8C17.33 8 18 8.67 18 9.5V13.5C18 17.09 15.09 20 11.5 20C7.91 20 5 17.09 5 13.5V11.5C5 10.67 5.67 10 6.5 10C7.33 10 8 10.67 8 11.5V13.5" stroke="#14180E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF"/>
            </svg>
          </div>
        </div>

        <!-- Another blurred card below -->
        <div style="width:780px;margin:12px auto 0;background:#FFFFFF;border-radius:28px;padding:16px 28px;display:flex;align-items:center;justify-content:space-between;opacity:0.4;filter:blur(3px);">
          <span style="font-size:22px;font-weight:700;">Duvet Cover King • 15 pcs</span>
          <span style="font-size:20px;">🔖</span>
        </div>
      </div>
    </div>
  `);

  // 6. Full Screen CTA Pill: "Kelola Stok Sekarang ->"
  await renderHTML('plate6_cta_pill.png', `
    <div style="width:100%;height:100%;background:#16A34A;display:flex;align-items:center;justify-content:center;">
      <div style="background:#FFFFFF;color:#16A34A;padding:28px 64px;border-radius:999px;font-size:52px;font-weight:900;display:inline-flex;align-items:center;gap:28px;box-shadow:0 30px 80px rgba(0,0,0,0.25);letter-spacing:-0.02em;">
        <span>Kelola Stok Sekarang</span>
        <div style="width:64px;height:64px;border-radius:50%;background:#16A34A;color:#FFFFFF;display:grid;place-items:center;font-size:36px;flex:none;">
          →
        </div>
      </div>
    </div>
  `);

  // 7. Full Screen CTA Morphed into Circle Arrow (for transition)
  await renderHTML('plate7_cta_circle.png', `
    <div style="width:100%;height:100%;background:#16A34A;display:flex;align-items:center;justify-content:center;">
      <div style="width:160px;height:160px;border-radius:50%;background:#FFFFFF;color:#16A34A;display:grid;place-items:center;font-size:80px;box-shadow:0 30px 80px rgba(0,0,0,0.25);">
        →
      </div>
    </div>
  `);

  // 8. Final Logo Outro Lockup
  await renderHTML('plate8_final_logo.png', `
    <div style="width:100%;height:100%;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;">
      <!-- Subtle lime radial burst -->
      <div style="position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle, rgba(143,208,47,0.25) 0%, transparent 65%);pointer-events:none;"></div>

      <!-- Brand Logo -->
      <div style="width:180px;height:180px;background:#8FD02F;border-radius:50%;display:grid;place-items:center;box-shadow:0 24px 60px rgba(143,208,47,0.45);margin-bottom:36px;position:relative;z-index:2;">
        <span style="color:#16210A;font-weight:900;font-size:104px;margin-top:-6px;">N</span>
      </div>

      <!-- Wordmark -->
      <h1 style="font-size:84px;font-weight:900;letter-spacing:-0.03em;color:#14180E;margin-bottom:12px;position:relative;z-index:2;">
        NAMORASTORAGE
      </h1>
      
      <p style="font-size:32px;font-weight:600;color:#6B7280;margin-bottom:36px;position:relative;z-index:2;">
        Kelola stok barang dalam satu tempat.
      </p>

      <!-- Pill Button -->
      <div style="background:#14180E;color:#FFFFFF;padding:18px 48px;border-radius:999px;font-size:26px;font-weight:800;display:inline-flex;align-items:center;gap:14px;box-shadow:0 16px 40px rgba(20,24,14,0.25);position:relative;z-index:2;">
        <span>Coba Gratis Sekarang</span>
        <span style="color:#8FD02F;font-size:30px;">→</span>
      </div>
    </div>
  `);

  await browser.close();
  console.log('All 8 Raihan-style plates rendered successfully!');
}

renderPlates().catch(console.error);
