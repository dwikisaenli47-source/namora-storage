const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const assetsDir = path.join(__dirname, 'video_assets');
if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });

const homeImgBase64 = fs.readFileSync(path.join(__dirname, 'ui_frames', 'screen_home.png')).toString('base64');
const homeDataUrl = `data:image/png;base64,${homeImgBase64}`;

async function renderPlates() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });

  const fontHeader = `
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>
      :root {
        --bg: #EDEFE8;
        --card: #FFFFFF;
        --field: #F2F4EC;
        --ink: #14180E;
        --muted: #6C7360;
        --line: #E3E7DA;
        --hero: #CDE8A4;
        --soft: #E2F1CB;
        --lime: #8FD02F;
        --lime-ink: #16210A;
        --deep: #47800A;
        --mark-in: #5FA515;
        --mark-out: #2F7FD1;
        --out-soft: #DCEAF9;
        --warn: #7A4300;
        --warn-bg: #FDEBD0;
        --bad: #9E2229;
        --bad-bg: #FBE1E2;
        --font: 'Plus Jakarta Sans', sans-serif;
        --mono: 'DM Mono', monospace;
      }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 1080px; height: 1920px;
        background: var(--bg);
        font-family: var(--font);
        color: var(--ink);
        overflow: hidden;
        position: relative;
      }
      .mono { font-family: var(--mono); }
    </style>
  `;

  async function renderHTML(name, htmlContent) {
    const fullHtml = `<!DOCTYPE html><html><head><meta charset="utf-8">${fontHeader}</head><body>${htmlContent}</body></html>`;
    await page.setContent(fullHtml, { waitUntil: 'domcontentloaded' });
    await new Promise(r => setTimeout(r, 600)); // allow fonts to paint
    const outPath = path.join(assetsDir, name);
    await page.screenshot({ path: outPath, omitBackground: false });
    console.log(`Rendered ${name} (${fs.statSync(outPath).size} bytes)`);
  }

  // ==========================================
  // SCENE 1: THE PROBLEM (0-4s)
  // ==========================================
  await renderHTML('scene1_problem.png', `
    <div style="width:1080px;height:1920px;background:#191E16;color:#FFF;display:flex;flex-direction:column;justify-content:space-between;padding:120px 80px 140px;position:relative;">
      <div style="position:absolute;inset:0;opacity:0.06;background-image:linear-gradient(#FFF 1px, transparent 1px), linear-gradient(90deg, #FFF 1px, transparent 1px);background-size:60px 60px;"></div>
      
      <div style="position:relative;z-index:2;">
        <div style="display:inline-flex;align-items:center;gap:12px;background:rgba(229,72,77,0.18);border:1.5px solid rgba(229,72,77,0.4);color:#FF6B6B;padding:14px 28px;border-radius:999px;font-size:24px;font-weight:700;">
          <span style="font-size:28px;">⚠️</span> Masalah Inventaris Konvensional
        </div>
      </div>

      <div style="position:relative;z-index:2;margin-top:20px;">
        <h1 style="font-size:76px;font-weight:900;line-height:1.15;letter-spacing:-0.03em;color:#FFFFFF;margin-bottom:24px;">
          Masih repot<br>
          <span style="color:#FF6B6B;text-decoration:underline wavy #FF6B6B 4px;">mencatat stok</span><br>
          secara manual?
        </h1>
        <p style="font-size:32px;font-weight:600;color:#A0A894;line-height:1.4;">
          Buku catatan berserakan, angka bertumpuk, dan stok barang rawan selisih hitung.
        </p>
      </div>

      <div style="position:relative;z-index:2;height:820px;display:flex;justify-content:center;align-items:center;">
        <div style="position:absolute;left:20px;top:80px;transform:rotate(-7deg);width:460px;background:#FFFBEA;color:#2D2B24;padding:36px;border-radius:18px;box-shadow:0 24px 50px rgba(0,0,0,0.5);border-top:12px solid #E5484D;">
          <div style="font-family:var(--mono);font-size:18px;color:#8A8068;margin-bottom:12px;">CATATAN GUDANG #04</div>
          <div style="font-size:26px;font-weight:800;margin-bottom:8px;">Sprei Katun Queen</div>
          <div style="font-size:22px;color:#4A4536;margin-bottom:16px;">Masuk: 30 • Keluar: 12 • Retur: ?</div>
          <div style="font-size:38px;font-weight:900;color:#E5484D;font-family:var(--mono);border-top:2px dashed #D6CEA7;padding-top:12px;">
            Sisa: 18?? <span style="font-size:24px;color:#8A8068;">(kurang 2!)</span>
          </div>
        </div>

        <div style="position:absolute;right:20px;top:260px;transform:rotate(6deg);width:480px;background:#FFFFFF;color:#14180E;padding:36px;border-radius:18px;box-shadow:0 30px 60px rgba(0,0,0,0.6);border-top:12px solid #F59E0B;">
          <div style="font-family:var(--mono);font-size:18px;color:#8F9683;margin-bottom:12px;">GUDANG UTAMA</div>
          <div style="font-size:26px;font-weight:800;margin-bottom:8px;">Kain Linen Roll Abu-abu</div>
          <div style="font-size:22px;color:#555E46;margin-bottom:16px;">Tercatat: 8 roll • Fisik: 5 roll</div>
          <div style="display:inline-block;background:#FEE2E2;color:#991B1B;padding:8px 18px;border-radius:8px;font-size:22px;font-weight:800;">
            ❌ SELISIH DATA 3 ROLL
          </div>
        </div>

        <div style="position:absolute;bottom:40px;transform:rotate(-2deg);width:520px;background:#FEF08A;color:#713F12;padding:34px;border-radius:18px;box-shadow:0 20px 45px rgba(0,0,0,0.45);">
          <div style="font-size:24px;font-weight:800;margin-bottom:8px;">⚠️ SIAPA YANG AMBIL TADI PAGI?</div>
          <div style="font-size:20px;font-weight:600;line-height:1.4;">"Tolong yang keluarin barang dicatat di buku! Jangan cuma diingat-ingat."</div>
        </div>
      </div>

      <div style="position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);padding:24px 36px;border-radius:24px;">
        <span style="font-size:22px;color:#CDE8A4;font-weight:600;">Sulit dipantau • Rawan salah hitung</span>
        <span style="font-size:26px;font-weight:800;color:#FF6B6B;">Waktunya Berubah →</span>
      </div>
    </div>
  `);

  // ==========================================
  // SCENE 2: REVEAL THE SOLUTION (4-7s)
  // ==========================================
  await renderHTML('scene2_solution.png', `
    <div style="width:1080px;height:1920px;background:#EDEFE8;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:100px 60px 100px;position:relative;">
      <div style="position:absolute;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle, rgba(143,208,47,0.22) 0%, rgba(205,232,164,0.08) 50%, transparent 70%);top:380px;left:90px;pointer-events:none;"></div>

      <div style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:2;">
        <div style="display:inline-flex;align-items:center;gap:12px;background:#CDE8A4;color:#16210A;padding:14px 32px;border-radius:999px;font-size:22px;font-weight:800;margin-bottom:28px;box-shadow:0 8px 20px rgba(143,208,47,0.2);">
          <span style="width:28px;height:28px;background:#8FD02F;color:#16210A;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:16px;">N</span>
          SOLUSI DIGITAL TERPADU
        </div>
        <h1 style="font-size:72px;font-weight:900;text-align:center;line-height:1.15;letter-spacing:-0.03em;color:#14180E;margin-bottom:18px;">
          Kenalkan<br>
          <span style="color:#47800A;">NamoraStorage</span>
        </h1>
        <p style="font-size:30px;font-weight:600;color:#6C7360;text-align:center;letter-spacing:-0.01em;">
          Kelola stok barang dalam satu tempat.
        </p>
      </div>

      <div style="position:relative;z-index:2;width:760px;height:1160px;background:#14180E;border-radius:60px;padding:16px;box-shadow:0 40px 100px rgba(20,24,14,0.3), 0 0 0 4px #2A3022;">
        <div style="position:absolute;top:30px;left:50%;transform:translateX(-50%);width:160px;height:34px;background:#000;border-radius:20px;z-index:10;display:flex;align-items:center;justify-content:center;">
          <div style="width:12px;height:12px;background:#1A2510;border-radius:50%;margin-left:70px;"></div>
        </div>
        <div style="width:100%;height:100%;border-radius:46px;background:#EDEFE8;overflow:hidden;position:relative;">
          <img src="${homeDataUrl}" style="width:100%;height:auto;display:block;" />
        </div>
      </div>

      <div style="position:relative;z-index:2;display:flex;align-items:center;gap:16px;font-size:24px;font-weight:700;color:#47800A;">
        <span style="width:12px;height:12px;border-radius:50%;background:#8FD02F;"></span>
        Dirancang khusus untuk sistem inventaris Namora Linen
      </div>
    </div>
  `);

  // ==========================================
  // SCENE 3: SMART STOCK DASHBOARD (7-12s)
  // ==========================================
  await renderHTML('scene3_dashboard.png', `
    <div style="width:1080px;height:1920px;background:#EDEFE8;display:flex;flex-direction:column;justify-content:space-between;padding:100px 60px 100px;position:relative;">
      <div style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:5;">
        <div style="display:inline-flex;align-items:center;gap:10px;background:#CDE8A4;color:#16210A;padding:12px 28px;border-radius:999px;font-size:22px;font-weight:800;margin-bottom:20px;">
          DASHBOARD CERDAS
        </div>
        <h1 style="font-size:68px;font-weight:900;text-align:center;line-height:1.15;letter-spacing:-0.03em;color:#14180E;margin-bottom:12px;">
          Pantau stok dengan<br><span style="color:#47800A;">lebih mudah.</span>
        </h1>
        <p style="font-size:28px;font-weight:600;color:#6C7360;text-align:center;">
          Data akurat, persentase stok aman, dan aktivitas harian realtime.
        </p>
      </div>

      <div style="position:relative;z-index:2;width:820px;margin:0 auto;background:#FFFFFF;border-radius:44px;padding:36px;box-shadow:0 30px 80px rgba(20,24,14,0.18);display:flex;flex-direction:column;gap:24px;">
        <div style="display:flex;align-items:center;gap:18px;border-bottom:2px solid #F2F4EC;padding-bottom:20px;">
          <div style="width:68px;height:68px;border-radius:50%;background:#8FD02F;color:#16210A;display:grid;place-items:center;font-weight:900;font-size:32px;">N</div>
          <div style="flex:1;">
            <div style="font-size:20px;color:#6C7360;font-weight:600;">Selamat Pagi</div>
            <div style="font-size:30px;font-weight:800;color:#14180E;">Namora Linen</div>
          </div>
          <div style="width:60px;height:60px;border-radius:50%;background:#F2F4EC;display:grid;place-items:center;font-size:26px;">🔔</div>
        </div>

        <div style="background:#CDE8A4;border-radius:32px;padding:28px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 12px 30px rgba(143,208,47,0.22);">
          <div>
            <div style="font-size:20px;font-weight:700;color:#16210A;margin-bottom:8px;">RINGKASAN STOK</div>
            <div style="font-size:42px;font-weight:900;color:#14180E;line-height:1.1;letter-spacing:-0.02em;">Total 1.450</div>
            <div style="font-size:22px;font-weight:700;color:#47800A;margin-top:4px;">unit kain & produk siap kirim</div>
          </div>
          <div style="position:relative;width:140px;height:140px;flex:none;">
            <svg viewBox="0 0 100 100" style="width:100%;height:100%;transform:rotate(-90deg);">
              <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="12"></circle>
              <circle cx="50" cy="50" r="42" fill="none" stroke="#47800A" stroke-width="12" stroke-dasharray="264" stroke-dashoffset="21" stroke-linecap="round"></circle>
            </svg>
            <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
              <span style="font-size:34px;font-weight:900;color:#14180E;line-height:1;">92%</span>
              <span style="font-size:14px;font-weight:800;color:#47800A;">AMAN</span>
            </div>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
          <div style="background:#F2F4EC;border-radius:28px;padding:24px;border:2px solid #E2F1CB;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
              <span style="font-size:20px;font-weight:700;color:#14180E;">Barang Masuk</span>
              <span style="width:44px;height:44px;border-radius:50%;background:#E2F1CB;color:#47800A;display:grid;place-items:center;font-weight:900;font-size:22px;">↓</span>
            </div>
            <div style="font-size:46px;font-weight:900;color:#47800A;font-family:var(--mono);">
              35 <span style="font-size:20px;font-weight:600;color:#6C7360;">unit</span>
            </div>
            <div style="font-size:18px;color:#6C7360;font-weight:600;margin-top:6px;">Hari ini tercatat</div>
          </div>

          <div style="background:#F2F4EC;border-radius:28px;padding:24px;border:2px solid #DCEAF9;">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
              <span style="font-size:20px;font-weight:700;color:#14180E;">Barang Keluar</span>
              <span style="width:44px;height:44px;border-radius:50%;background:#DCEAF9;color:#2F7FD1;display:grid;place-items:center;font-weight:900;font-size:22px;">↑</span>
            </div>
            <div style="font-size:46px;font-weight:900;color:#2F7FD1;font-family:var(--mono);">
              18 <span style="font-size:20px;font-weight:600;color:#6C7360;">unit</span>
            </div>
            <div style="font-size:18px;color:#6C7360;font-weight:600;margin-top:6px;">Hari ini terkirim</div>
          </div>
        </div>

        <div style="background:#FAFBF8;border-radius:24px;padding:20px;border:1px solid #E3E7DA;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <span style="font-size:19px;font-weight:700;color:#14180E;">Aktivitas Stok Minggu Ini</span>
            <span style="font-size:16px;font-weight:700;color:#8FD02F;background:#14180E;padding:4px 12px;border-radius:999px;">Terupdate</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(7, 1fr);gap:10px;text-align:center;">
            <div style="padding:10px 4px;border-radius:14px;background:#F2F4EC;font-size:16px;font-weight:700;color:#6C7360;">Sen<br><b style="color:#14180E;font-size:20px;">16</b><br><span style="color:#5FA515;">••</span></div>
            <div style="padding:10px 4px;border-radius:14px;background:#F2F4EC;font-size:16px;font-weight:700;color:#6C7360;">Sel<br><b style="color:#14180E;font-size:20px;">17</b><br><span style="color:#2F7FD1;">••</span></div>
            <div style="padding:10px 4px;border-radius:14px;background:#F2F4EC;font-size:16px;font-weight:700;color:#6C7360;">Rab<br><b style="color:#14180E;font-size:20px;">18</b><br><span style="color:#5FA515;">•••</span></div>
            <div style="padding:10px 4px;border-radius:14px;background:#F2F4EC;font-size:16px;font-weight:700;color:#6C7360;">Kam<br><b style="color:#14180E;font-size:20px;">19</b><br><span style="color:#2F7FD1;">•</span></div>
            <div style="padding:10px 4px;border-radius:14px;background:#F2F4EC;font-size:16px;font-weight:700;color:#6C7360;">Jum<br><b style="color:#14180E;font-size:20px;">20</b><br><span style="color:#5FA515;">••</span></div>
            <div style="padding:10px 4px;border-radius:14px;background:#E2F1CB;border:2px solid #8FD02F;font-size:16px;font-weight:800;color:#14180E;">Sab<br><b style="color:#47800A;font-size:22px;">21</b><br><span style="color:#47800A;">••</span></div>
            <div style="padding:10px 4px;border-radius:14px;background:#F2F4EC;font-size:16px;font-weight:700;color:#6C7360;">Min<br><b style="color:#14180E;font-size:20px;">22</b><br><span style="color:#CDE8A4;">-</span></div>
          </div>
        </div>
      </div>

      <div style="position:relative;z-index:5;text-align:center;font-size:24px;font-weight:700;color:#47800A;">
        ⚡ Tampilan bersih, intuitif, dan mudah dibaca dalam sekejap
      </div>
    </div>
  `);

  // ==========================================
  // SCENE 4: STOCK MANAGEMENT (12-17s)
  // ==========================================
  await renderHTML('scene4_items.png', `
    <div style="width:1080px;height:1920px;background:#EDEFE8;display:flex;flex-direction:column;justify-content:space-between;padding:100px 60px 80px;position:relative;">
      <div style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:5;">
        <div style="display:inline-flex;align-items:center;gap:10px;background:#CDE8A4;color:#16210A;padding:12px 28px;border-radius:999px;font-size:22px;font-weight:800;margin-bottom:20px;">
          MANAJEMEN BARANG & MUTASI
        </div>
        <h1 style="font-size:68px;font-weight:900;text-align:center;line-height:1.15;letter-spacing:-0.03em;color:#14180E;margin-bottom:12px;">
          Catat barang<br><span style="color:#47800A;">masuk dan keluar.</span>
        </h1>
        <p style="font-size:28px;font-weight:600;color:#6C7360;text-align:center;">
          Status ketersediaan jelas: Aman, Menipis, hingga Kosong.
        </p>
      </div>

      <div style="position:relative;z-index:2;width:840px;margin:0 auto;display:flex;flex-direction:column;gap:16px;">
        <div style="background:#FFFFFF;border-radius:24px;padding:18px 24px;display:flex;align-items:center;gap:16px;box-shadow:0 8px 24px rgba(20,24,14,0.06);">
          <span style="font-size:26px;">🔍</span>
          <span style="font-size:24px;color:#6C7360;font-weight:600;">Cari nama, warna, atau desain...</span>
        </div>

        <div style="display:flex;gap:12px;">
          <div style="flex:1;background:#8FD02F;color:#16210A;padding:14px;border-radius:999px;font-weight:800;font-size:20px;text-align:center;box-shadow:0 6px 16px rgba(143,208,47,0.3);">
            Semua (7)
          </div>
          <div style="flex:1;background:#FFFFFF;color:#7A4300;border:2px solid #FDEBD0;padding:14px;border-radius:999px;font-weight:800;font-size:20px;text-align:center;">
            Menipis (1)
          </div>
          <div style="flex:1;background:#FFFFFF;color:#9E2229;border:2px solid #FBE1E2;padding:14px;border-radius:999px;font-weight:800;font-size:20px;text-align:center;">
            Kosong (1)
          </div>
        </div>

        <div style="background:#FFFFFF;border-radius:28px;padding:20px 24px;display:flex;align-items:center;gap:20px;box-shadow:0 10px 30px rgba(20,24,14,0.08);border-left:8px solid #5FA515;">
          <div style="width:72px;height:72px;border-radius:20px;background:#F2F4EC;display:grid;place-items:center;font-size:32px;">🛏️</div>
          <div style="flex:1;">
            <div style="font-size:26px;font-weight:800;color:#14180E;">Sprei Katun Queen</div>
            <div style="font-size:18px;color:#6C7360;font-family:var(--mono);margin-top:2px;">200 × 160 cm • 450 g</div>
            <div style="font-size:18px;color:#6C7360;margin-top:4px;display:flex;align-items:center;gap:8px;">
              <span style="width:14px;height:14px;border-radius:50%;background:#FFFFFF;border:1px solid #CCC;display:inline-block;"></span>
              Putih Polos
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:34px;font-weight:900;color:#14180E;font-family:var(--mono);">25 <small style="font-size:18px;color:#6C7360;">pcs</small></div>
            <span style="display:inline-block;margin-top:6px;background:#E2F1CB;color:#47800A;padding:4px 14px;border-radius:999px;font-size:16px;font-weight:800;">✓ AMAN</span>
          </div>
        </div>

        <div style="background:#FFFFFF;border-radius:28px;padding:20px 24px;display:flex;align-items:center;gap:20px;box-shadow:0 10px 30px rgba(20,24,14,0.08);border-left:8px solid #F59E0B;">
          <div style="width:72px;height:72px;border-radius:20px;background:#F2F4EC;display:grid;place-items:center;font-size:32px;">🧶</div>
          <div style="flex:1;">
            <div style="font-size:26px;font-weight:800;color:#14180E;">Selimut Tebal Navy</div>
            <div style="font-size:18px;color:#6C7360;font-family:var(--mono);margin-top:2px;">220 × 180 cm • 900 g</div>
            <div style="font-size:18px;color:#6C7360;margin-top:4px;display:flex;align-items:center;gap:8px;">
              <span style="width:14px;height:14px;border-radius:50%;background:#1F3A5F;display:inline-block;"></span>
              Navy Polos
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:34px;font-weight:900;color:#B45309;font-family:var(--mono);">3 <small style="font-size:18px;color:#6C7360;">pcs</small></div>
            <span style="display:inline-block;margin-top:6px;background:#FEF3C7;color:#B45309;padding:4px 14px;border-radius:999px;font-size:16px;font-weight:800;">⚠️ MENIPIS</span>
          </div>
        </div>

        <div style="background:#FFFFFF;border-radius:28px;padding:20px 24px;display:flex;align-items:center;gap:20px;box-shadow:0 10px 30px rgba(20,24,14,0.08);border-left:8px solid #E5484D;">
          <div style="width:72px;height:72px;border-radius:20px;background:#F2F4EC;display:grid;place-items:center;font-size:32px;">🌸</div>
          <div style="flex:1;">
            <div style="font-size:26px;font-weight:800;color:#14180E;">Sarung Bantal Floral</div>
            <div style="font-size:18px;color:#6C7360;font-family:var(--mono);margin-top:2px;">70 × 50 cm • 120 g</div>
            <div style="font-size:18px;color:#6C7360;margin-top:4px;display:flex;align-items:center;gap:8px;">
              <span style="width:14px;height:14px;border-radius:50%;background:#D9A5A8;display:inline-block;"></span>
              Pink dusty Floral
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:34px;font-weight:900;color:#E5484D;font-family:var(--mono);">0 <small style="font-size:18px;color:#6C7360;">pcs</small></div>
            <span style="display:inline-block;margin-top:6px;background:#FEE2E2;color:#991B1B;padding:4px 14px;border-radius:999px;font-size:16px;font-weight:800;">✕ KOSONG</span>
          </div>
        </div>

        <div style="background:#14180E;color:#FFFFFF;border-radius:32px;padding:28px 32px;box-shadow:0 24px 60px rgba(0,0,0,0.35);margin-top:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
            <div>
              <div style="font-size:26px;font-weight:800;color:#FFFFFF;">Catat Barang Mudah & Cepat</div>
              <div style="font-size:18px;color:#A0A894;">Pilih aksi langsung dari tombol navigasi tengah</div>
            </div>
            <div style="width:56px;height:56px;border-radius:50%;background:#8FD02F;color:#16210A;display:grid;place-items:center;font-size:32px;font-weight:900;">+</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
            <div style="background:rgba(255,255,255,0.08);border:1.5px solid rgba(143,208,47,0.4);border-radius:20px;padding:18px;display:flex;align-items:center;gap:14px;">
              <span style="width:42px;height:42px;border-radius:50%;background:#E2F1CB;color:#47800A;display:grid;place-items:center;font-weight:900;font-size:20px;">↓</span>
              <div>
                <div style="font-size:20px;font-weight:800;color:#FFF;">Barang Masuk</div>
                <div style="font-size:15px;color:#A0A894;">Tambah ke stok</div>
              </div>
            </div>
            <div style="background:rgba(255,255,255,0.08);border:1.5px solid rgba(47,127,209,0.4);border-radius:20px;padding:18px;display:flex;align-items:center;gap:14px;">
              <span style="width:42px;height:42px;border-radius:50%;background:#DCEAF9;color:#2F7FD1;display:grid;place-items:center;font-weight:900;font-size:20px;">↑</span>
              <div>
                <div style="font-size:20px;font-weight:800;color:#FFF;">Barang Keluar</div>
                <div style="font-size:15px;color:#A0A894;">Kurangi dari stok</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style="position:relative;z-index:5;text-align:center;font-size:24px;font-weight:700;color:#47800A;">
        Pencatatan real-time tanpa ribet, langsung dari HP Anda
      </div>
    </div>
  `);

  // ==========================================
  // SCENE 5: REPORTS & EXCEL (17-23s)
  // ==========================================
  await renderHTML('scene5_report_excel.png', `
    <div style="width:1080px;height:1920px;background:#EDEFE8;display:flex;flex-direction:column;justify-content:space-between;padding:100px 60px 80px;position:relative;">
      <div style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:5;">
        <div style="display:inline-flex;align-items:center;gap:10px;background:#CDE8A4;color:#16210A;padding:12px 28px;border-radius:999px;font-size:22px;font-weight:800;margin-bottom:20px;">
          REKAP OTOMATIS & EKSPOR EXCEL
        </div>
        <h1 style="font-size:68px;font-weight:900;text-align:center;line-height:1.15;letter-spacing:-0.03em;color:#14180E;margin-bottom:12px;">
          Laporan stok<br><span style="color:#47800A;">lebih terstruktur.</span>
        </h1>
        <p style="font-size:28px;font-weight:600;color:#6C7360;text-align:center;">
          Pantau aktivitas harian dan unduh rekap Excel dengan 1 klik.
        </p>
      </div>

      <div style="position:relative;z-index:2;width:840px;margin:0 auto;display:flex;flex-direction:column;gap:24px;">
        <div style="background:#FFFFFF;border-radius:36px;padding:32px;box-shadow:0 24px 60px rgba(20,24,14,0.1);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
            <div>
              <div style="font-size:26px;font-weight:800;color:#14180E;">Laporan Mutasi Mingguan</div>
              <div style="font-size:18px;color:#6C7360;font-weight:600;">Perbandingan Barang Masuk vs Keluar</div>
            </div>
            <div style="display:flex;gap:16px;font-size:18px;font-weight:700;">
              <span style="display:flex;align-items:center;gap:6px;"><span style="width:14px;height:14px;border-radius:4px;background:#5FA515;"></span> Masuk</span>
              <span style="display:flex;align-items:center;gap:6px;"><span style="width:14px;height:14px;border-radius:4px;background:#2F7FD1;"></span> Keluar</span>
            </div>
          </div>

          <div style="height:260px;display:flex;align-items:flex-end;justify-content:space-around;border-bottom:2px solid #E3E7DA;padding-bottom:14px;gap:16px;">
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              <div style="display:flex;align-items:flex-end;gap:6px;">
                <div style="width:24px;height:140px;background:#5FA515;border-radius:8px 8px 0 0;"></div>
                <div style="width:24px;height:90px;background:#2F7FD1;border-radius:8px 8px 0 0;"></div>
              </div>
              <span style="font-size:16px;font-weight:700;color:#6C7360;">Sen</span>
            </div>
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              <div style="display:flex;align-items:flex-end;gap:6px;">
                <div style="width:24px;height:180px;background:#5FA515;border-radius:8px 8px 0 0;"></div>
                <div style="width:24px;height:110px;background:#2F7FD1;border-radius:8px 8px 0 0;"></div>
              </div>
              <span style="font-size:16px;font-weight:700;color:#6C7360;">Sel</span>
            </div>
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              <div style="display:flex;align-items:flex-end;gap:6px;">
                <div style="width:24px;height:220px;background:#5FA515;border-radius:8px 8px 0 0;"></div>
                <div style="width:24px;height:160px;background:#2F7FD1;border-radius:8px 8px 0 0;"></div>
              </div>
              <span style="font-size:16px;font-weight:700;color:#6C7360;">Rab</span>
            </div>
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              <div style="display:flex;align-items:flex-end;gap:6px;">
                <div style="width:24px;height:120px;background:#5FA515;border-radius:8px 8px 0 0;"></div>
                <div style="width:24px;height:70px;background:#2F7FD1;border-radius:8px 8px 0 0;"></div>
              </div>
              <span style="font-size:16px;font-weight:700;color:#6C7360;">Kam</span>
            </div>
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              <div style="display:flex;align-items:flex-end;gap:6px;">
                <div style="width:24px;height:160px;background:#5FA515;border-radius:8px 8px 0 0;"></div>
                <div style="width:24px;height:130px;background:#2F7FD1;border-radius:8px 8px 0 0;"></div>
              </div>
              <span style="font-size:16px;font-weight:700;color:#6C7360;">Jum</span>
            </div>
            <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
              <div style="display:flex;align-items:flex-end;gap:6px;">
                <div style="width:26px;height:240px;background:#8FD02F;border:2px solid #47800A;border-radius:8px 8px 0 0;box-shadow:0 0 16px rgba(143,208,47,0.5);"></div>
                <div style="width:26px;height:150px;background:#2F7FD1;border-radius:8px 8px 0 0;"></div>
              </div>
              <span style="font-size:18px;font-weight:800;color:#47800A;">Sab (Hari Ini)</span>
            </div>
          </div>
        </div>

        <div style="background:#107C41;color:#FFFFFF;border-radius:36px;padding:32px;box-shadow:0 24px 60px rgba(16,124,65,0.3);position:relative;overflow:hidden;">
          <div style="position:absolute;right:-20px;bottom:-30px;font-size:160px;font-weight:900;color:rgba(255,255,255,0.08);line-height:1;pointer-events:none;">XLSX</div>
          
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
            <div style="display:flex;align-items:center;gap:18px;">
              <div style="width:64px;height:64px;background:#FFFFFF;border-radius:18px;display:grid;place-items:center;font-size:36px;box-shadow:0 8px 20px rgba(0,0,0,0.15);">📊</div>
              <div>
                <div style="font-size:28px;font-weight:800;color:#FFFFFF;">Unduh Rekap Excel (.xlsx)</div>
                <div style="font-size:18px;color:#D1FAE5;font-weight:500;">Format terstandarisasi siap dibagikan ke tim</div>
              </div>
            </div>
            <div style="background:#FFFFFF;color:#107C41;padding:10px 24px;border-radius:999px;font-size:18px;font-weight:800;">
              1 Klik Unduh
            </div>
          </div>

          <div style="background:rgba(0,0,0,0.18);border-radius:20px;padding:16px 20px;display:flex;flex-wrap:wrap;gap:10px;font-family:var(--mono);font-size:16px;">
            <span style="background:rgba(255,255,255,0.22);padding:6px 14px;border-radius:8px;font-weight:700;">📄 Sheet 1: Stok Barang</span>
            <span style="background:rgba(255,255,255,0.22);padding:6px 14px;border-radius:8px;font-weight:700;">📥 Sheet 2: Barang Masuk</span>
            <span style="background:rgba(255,255,255,0.22);padding:6px 14px;border-radius:8px;font-weight:700;">📤 Sheet 3: Barang Keluar</span>
            <span style="background:rgba(255,255,255,0.22);padding:6px 14px;border-radius:8px;font-weight:700;">📅 Sheet 4: Ringkasan Harian</span>
            <span style="background:rgba(255,255,255,0.22);padding:6px 14px;border-radius:8px;font-weight:700;">📦 Sheet 5: Arsip</span>
          </div>
        </div>
      </div>

      <div style="position:relative;z-index:5;text-align:center;font-size:24px;font-weight:700;color:#47800A;">
        Tidak ada lagi rekap manual yang menyita waktu setiap sore
      </div>
    </div>
  `);

  // ==========================================
  // SCENE 6: REMINDER & ARCHIVE (23-26s)
  // ==========================================
  await renderHTML('scene6_reminder.png', `
    <div style="width:1080px;height:1920px;background:#EDEFE8;display:flex;flex-direction:column;justify-content:space-between;padding:100px 60px 100px;position:relative;">
      <div style="display:flex;flex-direction:column;align-items:center;position:relative;z-index:5;">
        <div style="display:inline-flex;align-items:center;gap:10px;background:#CDE8A4;color:#16210A;padding:12px 28px;border-radius:999px;font-size:22px;font-weight:800;margin-bottom:20px;">
          PENGINGAT & ARSIP HISTORI
        </div>
        <h1 style="font-size:68px;font-weight:900;text-align:center;line-height:1.15;letter-spacing:-0.03em;color:#14180E;margin-bottom:12px;">
          Lebih teratur.<br><span style="color:#47800A;">Lebih mudah dipantau.</span>
        </h1>
        <p style="font-size:28px;font-weight:600;color:#6C7360;text-align:center;">
          Notifikasi pengingat sore dan histori barang aman tersimpan.
        </p>
      </div>

      <div style="position:relative;z-index:2;width:840px;margin:0 auto;display:flex;flex-direction:column;gap:26px;">
        <div style="background:#FFFFFF;border-radius:36px;padding:36px;border:3px solid #8FD02F;box-shadow:0 30px 80px rgba(143,208,47,0.22);position:relative;">
          <div style="position:absolute;top:-18px;right:36px;background:#8FD02F;color:#16210A;padding:6px 20px;border-radius:999px;font-size:16px;font-weight:900;">
            OTOMATIS SETIAP HARI
          </div>
          <div style="display:flex;gap:24px;align-items:flex-start;">
            <div style="width:80px;height:80px;border-radius:50%;background:#CDE8A4;color:#16210A;display:grid;place-items:center;font-size:40px;flex:none;">
              ⏰
            </div>
            <div style="flex:1;">
              <div style="font-size:32px;font-weight:900;color:#14180E;margin-bottom:10px;">
                Pukul 18.00, saatnya cek laporan
              </div>
              <div style="font-size:24px;font-weight:600;color:#6C7360;line-height:1.45;">
                Hari ini <b style="color:#14180E;">3 barang masuk (35 unit)</b> dan <b style="color:#14180E;">2 barang keluar (18 unit)</b>.
              </div>
              <div style="margin-top:20px;display:flex;gap:14px;">
                <button style="background:#8FD02F;color:#16210A;border:0;padding:12px 28px;border-radius:999px;font-size:20px;font-weight:800;">
                  Lihat Detail Hari Ini →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div style="background:#FFFFFF;border-radius:36px;padding:32px;box-shadow:0 20px 50px rgba(20,24,14,0.08);display:flex;align-items:center;gap:24px;">
          <div style="width:72px;height:72px;border-radius:24px;background:#F2F4EC;color:#47800A;display:grid;place-items:center;font-size:36px;flex:none;">
            📦
          </div>
          <div style="flex:1;">
            <div style="font-size:26px;font-weight:800;color:#14180E;margin-bottom:4px;">Arsip Stok & Histori Aman</div>
            <div style="font-size:20px;color:#6C7360;font-weight:600;">
              Barang yang stoknya habis tidak langsung hilang. Data riwayat tetap tersimpan rapi untuk pembukuan.
            </div>
          </div>
        </div>
      </div>

      <div style="position:relative;z-index:5;text-align:center;font-size:24px;font-weight:700;color:#47800A;">
        Pengawasan inventaris bisnis Anda menjadi tenang dan terkontrol
      </div>
    </div>
  `);

  // ==========================================
  // SCENE 7: FINAL BRAND & CTA (26-30s)
  // ==========================================
  await renderHTML('scene7_brand_cta.png', `
    <div style="width:1080px;height:1920px;background:#EDEFE8;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:120px 60px 120px;position:relative;">
      <div style="position:absolute;width:950px;height:950px;border-radius:50%;background:radial-gradient(circle, rgba(143,208,47,0.3) 0%, rgba(205,232,164,0.12) 50%, transparent 70%);top:420px;left:65px;pointer-events:none;"></div>

      <div style="position:relative;z-index:2;text-align:center;">
        <h2 style="font-size:42px;font-weight:800;color:#6C7360;margin-bottom:12px;letter-spacing:-0.01em;">
          Saatnya kelola stok dengan lebih rapi.
        </h2>
      </div>

      <div style="position:relative;z-index:2;width:680px;height:980px;background:#14180E;border-radius:56px;padding:14px;box-shadow:0 40px 100px rgba(20,24,14,0.32), 0 0 0 4px #2A3022;">
        <div style="position:absolute;top:26px;left:50%;transform:translateX(-50%);width:140px;height:28px;background:#000;border-radius:18px;z-index:10;"></div>
        <div style="width:100%;height:100%;border-radius:44px;background:#EDEFE8;overflow:hidden;position:relative;">
          <img src="${homeDataUrl}" style="width:100%;height:auto;display:block;" />
        </div>
      </div>

      <div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;gap:18px;">
        <div style="display:flex;align-items:center;gap:16px;">
          <div style="width:68px;height:68px;border-radius:50%;background:#8FD02F;color:#16210A;display:grid;place-items:center;font-size:36px;font-weight:900;box-shadow:0 8px 24px rgba(143,208,47,0.4);">N</div>
          <div style="font-size:52px;font-weight:900;letter-spacing:-0.03em;color:#14180E;">NAMORASTORAGE</div>
        </div>
        <div style="font-size:26px;font-weight:600;color:#6C7360;">
          Kelola stok barang dalam satu tempat.
        </div>

        <div style="margin-top:14px;background:#8FD02F;color:#16210A;font-size:32px;font-weight:900;padding:24px 64px;border-radius:999px;box-shadow:0 16px 40px rgba(143,208,47,0.45);display:inline-flex;align-items:center;gap:16px;letter-spacing:-0.01em;">
          <span>Kunjungi Website Sekarang</span>
          <span style="font-size:36px;">→</span>
        </div>
      </div>
    </div>
  `);

  await browser.close();
  console.log('All 7 video scene plates rendered successfully!');
}

renderPlates().catch(console.error);
