// The few things that differ between a web page, an installed web app and the Android app.
const onWeb = /^https?:$/.test(location.protocol) && location.hostname !== 'appassets.androidplatform.net';
if (onWeb && 'serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('../sw.js').catch(() => { });
// The Android back button. Closes whatever is on top, and answers false when nothing is left to close.
window.astraGBack = () => {
  const open = [...document.querySelectorAll('.sheet:not([hidden]), #tk:not([hidden]), #mk:not([hidden])')].at(-1);
  if (open) { const b = open.id === 'en' ? null : [...open.querySelectorAll('button')].find(b => /^(Done|Close|Keep playing|Cancel|Back)$/.test(b.textContent.trim())); if (b) { b.click(); return true; } return false; }
  const back = document.getElementById('mapB'); if (back && !back.hidden && back.textContent.trim() === 'Back') { back.click(); return true; }
  const tab = document.querySelector('#tabs [aria-expanded=true]'); if (tab) { tab.click(); return true; }
  return false;
};
