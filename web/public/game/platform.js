// The few things that differ between a web page, an installed web app and the Android app.
const onWeb = /^https?:$/.test(location.protocol) && location.hostname !== 'appassets.androidplatform.net';
if (onWeb && 'serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('../sw.js').catch(() => { });
// Every ten minutes, and when you come back to the tab, ask the server this game came from whether it has a newer build.
// The new one is fetched in the background first, so pressing Reload is quick. main.js shows the prompt.
if (onWeb) {
  const { BUILD } = await import('./version.js'), EVERY = 6e5, EACH = 12e4; let last = Date.now(), told = '';
  const ready = async () => { const r = isSecureContext && await navigator.serviceWorker?.getRegistration(); if (!r) return; await r.update(); const w = r.installing || r.waiting; if (w && w.state !== 'activated') await new Promise(k => { w.addEventListener('statechange', () => /activated|redundant/.test(w.state) && k()); setTimeout(k, 3e4); }); };
  const look = async () => { last = Date.now(); try { const r = await fetch('version.js?fresh', { cache: 'no-store' }), now = r.ok && (await r.text()).match(/BUILD = '(\w+)'/)?.[1]; if (!now || now === BUILD || now === told) return; await ready(); told = now; window.astraGNew?.(now, () => location.reload()); } catch { } };   // offline, or the server is restarting: try again next time
  setInterval(() => { if (!document.hidden && Date.now() - last > EVERY) look(); }, 3e4); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - last > EACH) look(); }); addEventListener('astra-look', look); setTimeout(look, 15e3);
}
// The Android back button calls window.astraGBack, which lives in main.js beside the keyboard shortcuts.
