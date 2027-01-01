// The few things that differ between a web page, an installed web app and the Android app.
const onWeb = /^https?:$/.test(location.protocol) && location.hostname !== 'appassets.androidplatform.net';
if (onWeb && 'serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('../sw.js').catch(() => { });
// Just after you start, every few minutes, and when you come back to the tab, ask the server this game came from whether it has a newer build.
// The new one is fetched in the background first, so pressing Reload is quick. main.js shows the prompt.
if (onWeb) {
  const { VERSION, BUILD } = await import('./version.js'), EVERY = 3e5, EACH = 6e4, sw = isSecureContext && navigator.serviceWorker, reg = async () => sw ? sw.getRegistration() : null, slow = (p, ms) => Promise.race([p, new Promise(k => setTimeout(k, ms))]); let last = Date.now(), told = '';
  // Wait for the new files to be on the device, but never let a hiccup there keep the news from you.
  const fetched = async () => { const r = await reg(); if (!r) return; await r.update(); const w = r.installing || r.waiting; if (w) await new Promise(k => { if (w.state === 'activated') k(); w.addEventListener('statechange', () => /activated|redundant/.test(w.state) && k()); }); };
  const go = async () => { try { const r = await reg(), keys = await caches.keys(); if (r && !keys.some(k => k.includes(told))) { await Promise.all(keys.filter(k => k.startsWith('astra-g-')).map(k => caches.delete(k))); await r.unregister(); } } catch { } location.reload(); };   // if the new copy never arrived, clear the old one and start clean
  // A different address each time, so nothing between here and the server can answer from memory.
  const look = async () => { last = Date.now(); try { const r = await fetch('version.js?fresh=' + last, { cache: 'no-store' }), t = r.ok ? await r.text() : '', now = t.match(/BUILD = '(\w+)'/)?.[1]; if (!now) return 'lost'; if (now === BUILD) return 'same'; if (now !== told) { told = now; await slow(fetched().catch(() => { }), 2e4); window.astraGNew?.(now, go, t.match(/VERSION = '([\w.-]+)'/)?.[1]); } return 'new'; } catch { return 'lost'; } };   // offline, or the server is restarting: try again next time
  window.astraGLook = look; setInterval(() => { if (!document.hidden && Date.now() - last > EVERY) look(); }, 2e4); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > EACH) look(); }); addEventListener('online', look); setTimeout(look, 3e3);
  // This copy is up and running, so older ones can go.
  sw && sw.ready.then(r => r.active?.postMessage({ running: BUILD })).catch(() => { });
}
// The Android back button calls window.astraGBack, which lives in main.js beside the keyboard shortcuts.
