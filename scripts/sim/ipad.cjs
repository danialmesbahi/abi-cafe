// iPad simulator: a chromeless Chromium window that draws an iPad and shows the site inside it.
// Sibling of phone.cjs. The mouse acts as a finger (drag to scroll, tap); the page gets touch,
// devicePixelRatio 2 and the user agent iPadOS Safari really sends (a Mac one: since iPadOS 13
// Safari asks for desktop sites, so a real iPad is told apart only by touch, not by its UA).
// Presets: iPad mini, iPad Air / 10th gen, iPad Pro 12.9; portrait and landscape.
// Usage: node scripts/sim/ipad.cjs [url] [--mini|--air|--pro] [--landscape] [--ipad-ua] [--test]
//   --ipad-ua  sends the old "iPad; CPU OS" UA instead (iPadOS with "Request Mobile Website").
//   --test     headless check: prints the frame's viewport, DPR and touch flags, writes ipad-test.png.
const path = require('path');
const repo = path.resolve(__dirname, '../..');
const { chromium } = require(require.resolve('playwright', { paths: [repo] }));

const args = process.argv.slice(2);
const url = new URL(args.find((a) => a.startsWith('http')) || 'http://localhost:3000/');
const test = args.includes('--test');
const startModel = ['mini', 'air', 'pro'].find((m) => args.includes('--' + m));
const startLandscape = args.includes('--landscape');
const dir = path.join(process.env.LOCALAPPDATA || repo, 'abi-cafe-preview');
const host = `${url.origin}/__ipad__`; // same origin as the site, so X-Frame-Options: SAMEORIGIN allows the frame
const UA = args.includes('--ipad-ua')
  ? 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
  : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15';

const html = (start) => `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><title>آیپد</title>
<style>
  :root { color-scheme: dark; }
  html, body { margin: 0; height: 100%; background: #0d1117; overflow: hidden;
    font: 13px/1.4 system-ui, "Segoe UI", sans-serif; color: #c9d1d9; }
  body { display: grid; grid-template-rows: auto 1fr; }
  .bar { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; padding: 10px 8px 0; direction: ltr; }
  .bar button { background: #161b22; color: #c9d1d9; border: 1px solid #30363d; border-radius: 8px;
    padding: 6px 10px; font: inherit; cursor: pointer; }
  .bar button[aria-pressed="true"] { background: #1f6feb; border-color: #1f6feb; color: #fff; }
  .bar .sep { width: 10px; }
  .bar output { align-self: center; opacity: .7; min-width: 90px; text-align: center; }
  .stage { position: relative; }
  .ipad { position: absolute; top: 50%; left: 50%; transform-origin: center; background: #2c2c2e;
    box-shadow: 0 0 0 2px #48484a, 0 0 0 4px #111, 0 30px 80px rgba(0,0,0,.6); }
  .screen { position: absolute; overflow: hidden; background: #000; display: flex; flex-direction: column; }
  .status { flex: none; height: 24px; display: flex; align-items: center; justify-content: space-between;
    padding: 0 22px; font: 600 12px/1 -apple-system, "Segoe UI", sans-serif; direction: ltr; }
  .status .icons { display: flex; gap: 5px; align-items: center; }
  iframe { flex: 1; border: 0; width: 100%; background: #fff; display: block; }
  .home { position: absolute; bottom: 6px; left: 50%; translate: -50% 0; width: 180px; height: 5px;
    border-radius: 3px; background: rgba(0,0,0,.85); pointer-events: none; }
  .cam { position: absolute; width: 8px; height: 8px; border-radius: 50%; background: #111;
    box-shadow: inset 0 0 0 2px #1d2633; }
</style></head><body>
<div class="bar">
  <button data-d="mini">iPad mini</button><button data-d="air">iPad Air / 10</button><button data-d="pro">iPad Pro 12.9</button>
  <span class="sep"></span>
  <button id="rotate">⟲ چرخش</button><output id="size"></output>
  <span class="sep"></span>
  <button id="back">‹ برگشت</button><button id="reload">⟳ تازه</button>
</div>
<div class="stage"><div class="ipad" id="ipad"><div class="cam" id="cam"></div><div class="screen" id="screen">
  <div class="status" id="status"><span id="clock"></span><span class="icons">
    <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 11.5 5.6 9.1a3.4 3.4 0 0 1 4.8 0zM3.5 7a6.4 6.4 0 0 1 9 0l-1.4 1.4a4.4 4.4 0 0 0-6.2 0zM1.4 4.9a9.4 9.4 0 0 1 13.2 0l-1.4 1.4a7.4 7.4 0 0 0-10.4 0z"/></svg>
    <svg width="26" height="12" viewBox="0 0 26 12"><rect x=".5" y=".5" width="22" height="11" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="1.6" fill="currentColor"/><rect x="24" y="4" width="1.5" height="4" rx=".7" fill="currentColor" opacity=".4"/></svg>
  </span></div>
  <iframe id="app" src="${start}" allow="microphone; camera; clipboard-read; clipboard-write; autoplay"></iframe>
</div><div class="home" id="home"></div></div></div>
<script>
  // Sizes are CSS points (what the page's viewport sees); bezel and corners are drawn to scale.
  const D = {
    mini: { name: 'iPad mini', w: 744,  h: 1133, bezel: 20, radius: 38, inner: 22 },
    air:  { name: 'iPad Air',  w: 820,  h: 1180, bezel: 22, radius: 40, inner: 18 },
    pro:  { name: 'iPad Pro',  w: 1024, h: 1366, bezel: 24, radius: 40, inner: 18 },
  };
  const read = (k, d) => { try { return localStorage.getItem(k) || d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  let cur = ${JSON.stringify(startModel || '')} || read('abi-ipad', 'air');
  let land = ${startLandscape} || read('abi-ipad-land', '0') === '1';
  const $ = (id) => document.getElementById(id);
  function layout() {
    const d = D[cur] || D.air;
    const w = land ? d.h : d.w, h = land ? d.w : d.h, b = d.bezel;
    const pw = w + b * 2, ph = h + b * 2;
    const ipad = $('ipad'), screen = $('screen'), stage = document.querySelector('.stage');
    Object.assign(ipad.style, { width: pw + 'px', height: ph + 'px', borderRadius: d.radius + 'px' });
    Object.assign(screen.style, { left: b + 'px', top: b + 'px', width: w + 'px', height: h + 'px',
      borderRadius: d.inner + 'px' });
    Object.assign($('cam').style, { top: (b - 8) / 2 + 'px', left: '50%', translate: '-50% 0' });
    const s = Math.min(1, (stage.clientWidth - 24) / pw, (stage.clientHeight - 24) / ph);
    ipad.style.transform = 'translate(-50%, -50%) scale(' + s + ')';
    $('size').textContent = w + ' × ' + h + (s < 1 ? '  (' + Math.round(s * 100) + '%)' : '');
    document.querySelectorAll('[data-d]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.d === cur));
    $('rotate').setAttribute('aria-pressed', land);
  }
  document.querySelectorAll('[data-d]').forEach((x) => x.onclick = () => { cur = x.dataset.d; save('abi-ipad', cur); layout(); });
  $('rotate').onclick = () => { land = !land; save('abi-ipad-land', land ? '1' : '0'); layout(); };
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
      const [r, g, bl] = getComputedStyle(probe).color.match(/\\d+/g).map(Number); probe.remove();
      const dark = (r * 299 + g * 587 + bl * 114) / 1000 < 140;
      st.style.color = dark ? '#fff' : '#000';
      $('home').style.background = dark ? 'rgba(255,255,255,.8)' : 'rgba(0,0,0,.85)';
      document.title = 'آیپد • ' + doc.title;
    } catch {}
  }
  $('app').addEventListener('load', () => { tint(); setTimeout(tint, 600); });
</script></body></html>`;

(async () => {
  const ctx = await chromium.launchPersistentContext(path.join(dir, 'ipad-profile'), {
    headless: test,
    viewport: test ? { width: 1300, height: 1100 } : null,
    userAgent: UA,
    hasTouch: true,
    serviceWorkers: 'block', // a service worker on the origin would bypass page.route and hide the frame
    locale: 'fa-IR',
    timezoneId: 'Asia/Tehran',
    args: test ? [] : ['--app=about:blank', '--window-size=1180,1040', '--window-position=620,10'],
  });
  await ctx.grantPermissions(['microphone', 'camera', 'clipboard-read', 'clipboard-write'], { origin: url.origin });
  const page = ctx.pages()[0] || (await ctx.newPage());
  await page.route(host, (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: html(url.pathname + url.search) }));
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await cdp.send('Emulation.setEmitTouchEventsForMouse', { enabled: true, configuration: 'mobile' });
  // Retina: every iPad has devicePixelRatio 2. Width/height 0 keep the window's own size.
  const dpr = () => cdp.send('Emulation.setDeviceMetricsOverride', { width: 0, height: 0, deviceScaleFactor: 2, mobile: false });
  await dpr();
  await page.goto(host);
  console.log('ipad open ->', url.href);
  if (test) {
    await page.frameLocator('#app').locator('body').waitFor();
    const frame = page.frames().find((x) => x !== page.mainFrame());
    console.log('frame', !!frame);
    await frame.waitForLoadState('domcontentloaded');
    const info = await frame.evaluate(() => ({
      w: innerWidth, h: innerHeight, dpr: devicePixelRatio, mac: navigator.userAgent.includes('Macintosh'),
      coarse: matchMedia('(pointer: coarse)').matches, hoverNone: matchMedia('(hover: none)').matches,
      touch: navigator.maxTouchPoints,
    }));
    console.log(JSON.stringify(info));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(dir, 'ipad-test.png') });
    await ctx.close();
    return;
  }
  page.on('close', () => process.exit(0));
})();
