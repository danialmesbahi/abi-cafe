// Phone simulator: a chromeless Chromium window that draws an iPhone and shows the site inside it.
// The mouse acts as a finger (drag to scroll, tap), the page gets an iPhone user agent and touch.
// Usage: node scripts/sim/phone.cjs [url] [--test]   (--test writes phone-test.png beside the profile, in %LOCALAPPDATA%/abi-cafe-preview)
const path = require('path');
const repo = path.resolve(__dirname, '../..');
const dir = path.join(process.env.LOCALAPPDATA || repo, 'abi-cafe-preview');
const { chromium } = require(require.resolve('playwright', { paths: [repo] }));

const url = new URL(process.argv.find((a) => a.startsWith('http')) || 'http://localhost:3000/');
const test = process.argv.includes('--test');
const host = `${url.origin}/__phone__`; // same origin as the site, so X-Frame-Options: SAMEORIGIN allows the frame
const UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';

const html = (start) => `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>آیفون</title>
<style>
  :root { color-scheme: dark; }
  html, body { margin: 0; height: 100%; background: #0d1117; overflow: hidden;
    font: 13px/1.4 system-ui, "Segoe UI", sans-serif; color: #c9d1d9; }
  body { display: grid; grid-template-rows: auto 1fr; }
  .bar { display: flex; gap: 6px; justify-content: center; padding: 10px 8px 0; direction: ltr; }
  .bar button { background: #161b22; color: #c9d1d9; border: 1px solid #30363d; border-radius: 8px;
    padding: 6px 10px; font: inherit; cursor: pointer; }
  .bar button[aria-pressed="true"] { background: #1f6feb; border-color: #1f6feb; color: #fff; }
  .stage { position: relative; }
  .phone { position: absolute; top: 50%; left: 50%; transform-origin: center; background: #1c1c1e;
    box-shadow: 0 0 0 2px #3a3a3c, 0 0 0 4px #111, 0 30px 80px rgba(0,0,0,.6); }
  .screen { position: absolute; overflow: hidden; background: #000; display: flex; flex-direction: column; }
  .status { flex: none; display: flex; align-items: center; justify-content: space-between;
    padding: 0 28px; font: 600 15px/1 -apple-system, "Segoe UI", sans-serif; direction: ltr; position: relative; }
  .status .icons { display: flex; gap: 5px; align-items: center; }
  .island { position: absolute; top: 11px; left: 50%; translate: -50% 0; width: 124px; height: 36px;
    border-radius: 20px; background: #000; }
  iframe { flex: 1; border: 0; width: 100%; background: #fff; display: block; }
  .home { position: absolute; bottom: 8px; left: 50%; translate: -50% 0; width: 134px; height: 5px;
    border-radius: 3px; background: rgba(0,0,0,.85); pointer-events: none; }
  .homebtn { position: absolute; left: 50%; translate: -50% 0; width: 54px; height: 54px; border-radius: 50%;
    border: 2px solid #3a3a3c; }
</style></head><body>
<div class="bar">
  <button data-d="se">iPhone SE</button><button data-d="15">iPhone 15</button><button data-d="max">15 Pro Max</button>
  <button id="back">‹ برگشت</button><button id="reload">⟳ تازه</button>
</div>
<div class="stage"><div class="phone" id="phone"><div class="screen" id="screen">
  <div class="status" id="status"><span id="clock"></span><span class="icons">
    <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
    <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="1.6" fill="currentColor"/><rect x="24" y="4" width="1.5" height="4" rx=".7" fill="currentColor" opacity=".4"/></svg>
  </span><div class="island" id="island"></div></div>
  <iframe id="app" src="${start}" allow="microphone; camera; clipboard-read; clipboard-write; autoplay"></iframe>
</div><div class="home" id="home"></div></div></div>
<script>
  const D = {
    se:  { w: 375, h: 667, status: 20, island: false, bezel: [14, 64], radius: 46, inner: 0 },
    15:  { w: 393, h: 852, status: 54, island: true,  bezel: [12, 12], radius: 58, inner: 47 },
    max: { w: 430, h: 932, status: 54, island: true,  bezel: [12, 12], radius: 62, inner: 55 },
  };
  let cur = localStorage.getItem('abi-phone') || '15';
  const $ = (id) => document.getElementById(id);
  function layout() {
    const d = D[cur] || D[15]; const [bx, by] = d.bezel;
    const pw = d.w + bx * 2, ph = d.h + by * 2;
    const phone = $('phone'), screen = $('screen'), stage = document.querySelector('.stage');
    Object.assign(phone.style, { width: pw + 'px', height: ph + 'px', borderRadius: d.radius + 'px' });
    Object.assign(screen.style, { left: bx + 'px', top: by + 'px', width: d.w + 'px', height: d.h + 'px',
      borderRadius: d.inner + 'px' });
    $('status').style.height = d.status + 'px';
    $('status').style.fontSize = d.island ? '15px' : '12px';
    $('island').style.display = d.island ? '' : 'none';
    $('home').style.display = d.island ? '' : 'none';
    let hb = document.querySelector('.homebtn');
    if (!d.island && !hb) { hb = document.createElement('div'); hb.className = 'homebtn'; phone.append(hb); }
    if (hb) { hb.style.display = d.island ? 'none' : ''; hb.style.bottom = (by - 54) / 2 + 'px'; }
    const s = Math.min(1, (stage.clientWidth - 24) / pw, (stage.clientHeight - 24) / ph);
    phone.style.transform = 'translate(-50%, -50%) scale(' + s + ')';
    document.querySelectorAll('[data-d]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.d === cur));
  }
  document.querySelectorAll('[data-d]').forEach((b) => b.onclick = () => {
    cur = b.dataset.d; try { localStorage.setItem('abi-phone', cur); } catch {} layout();
  });
  $('back').onclick = () => $('app').contentWindow.history.back();
  $('reload').onclick = () => $('app').contentWindow.location.reload();
  addEventListener('resize', layout); layout();
  const clock = () => { const t = new Date(); $('clock').textContent = t.getHours() + ':' + String(t.getMinutes()).padStart(2, '0'); };
  clock(); setInterval(clock, 10000);
  // The status bar takes the page's own colour, like Safari does.
  function tint() {
    try {
      const doc = $('app').contentDocument;
      const meta = doc.querySelector('meta[name="theme-color"]');
      let c = meta && meta.content;
      if (!c) c = getComputedStyle(doc.body).backgroundColor;
      if (!c || c === 'rgba(0, 0, 0, 0)') c = '#ffffff';
      const st = $('status'); st.style.background = c;
      const probe = document.createElement('i'); probe.style.color = c; document.body.append(probe);
      const [r, g, b] = getComputedStyle(probe).color.match(/\\d+/g).map(Number); probe.remove();
      const dark = (r * 299 + g * 587 + b * 114) / 1000 < 140;
      st.style.color = dark ? '#fff' : '#000';
      $('home').style.background = dark ? 'rgba(255,255,255,.8)' : 'rgba(0,0,0,.85)';
      document.title = 'آیفون • ' + doc.title;
    } catch {}
  }
  $('app').addEventListener('load', () => { tint(); setTimeout(tint, 600); });
</script></body></html>`;

(async () => {
  const ctx = await chromium.launchPersistentContext(path.join(dir, 'phone-profile'), {
    headless: test,
    viewport: test ? { width: 520, height: 1000 } : null,
    userAgent: UA,
    hasTouch: true,
    serviceWorkers: 'block', // a service worker on the origin would bypass page.route and hide the frame
    locale: 'fa-IR',
    timezoneId: 'Asia/Tehran',
    args: test ? [] : ['--app=about:blank', '--window-size=560,1040', '--window-position=40,10'],
  });
  await ctx.grantPermissions(['microphone', 'camera', 'clipboard-read', 'clipboard-write'], { origin: url.origin });
  const page = ctx.pages()[0] || (await ctx.newPage());
  await page.route(host, (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: html(url.pathname + url.search) }));
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await cdp.send('Emulation.setEmitTouchEventsForMouse', { enabled: true, configuration: 'mobile' });
  await page.goto(host);
  console.log('phone open ->', url.href);
  if (test) {
    const f = page.frameLocator('#app');
    await f.locator('body').waitFor();
    const frame = page.frames().find((x) => x !== page.mainFrame());
    console.log('frame', !!frame); await frame.waitForLoadState('domcontentloaded');
    const info = await frame.evaluate(() => ({
      w: innerWidth, h: innerHeight, ua: navigator.userAgent.includes('iPhone'),
      coarse: matchMedia('(pointer: coarse)').matches, hoverNone: matchMedia('(hover: none)').matches,
      touch: navigator.maxTouchPoints,
    }));
    console.log(JSON.stringify(info)); await page.waitForTimeout(1500); await page.screenshot({ path: path.join(dir, 'phone-test.png') }); await ctx.close(); return; const box = await page.locator('#app').boundingBox();
    const x = box.x + box.width / 2, y = box.y + box.height * 0.8;
    await page.mouse.move(x, y); await page.mouse.down();
    for (let i = 1; i <= 10; i++) await page.mouse.move(x, y - i * 40);
    await page.mouse.up(); console.log('dragged'); await page.waitForTimeout(800);
    info.scrolledBy = await frame.evaluate(() => scrollY);
    console.log(JSON.stringify(info));
    await page.screenshot({ path: path.join(dir, 'phone-test.png') });
    await ctx.close();
    return;
  }
  page.on('close', () => process.exit(0));
})();
