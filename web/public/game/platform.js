// The few things that differ between a web page, an installed web app and the Android app.
const onWeb = /^https?:$/.test(location.protocol) && location.hostname !== 'appassets.androidplatform.net';
if (onWeb && 'serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('../sw.js').catch(() => { });
// The Android back button calls window.astraGBack, which lives in main.js beside the keyboard shortcuts.
