// A small window around the game. It reads only the files shipped with it and never goes online.
const { app, BrowserWindow, Menu, protocol, session } = require('electron'), fs = require('fs'), path = require('path');
const GAME = app.isPackaged ? path.join(process.resourcesPath, 'game') : path.join(__dirname, '..', 'web', 'public', 'game');
const TYPES = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2', webmanifest: 'application/manifest+json' };
// The Windows version keeps the game's state in a folder beside the program, so the two can be moved together.
const beside = process.env.PORTABLE_EXECUTABLE_DIR; if (beside) { const d = path.join(beside, 'Astra-G Game State'); try { fs.mkdirSync(d, { recursive: true }); fs.accessSync(d, fs.constants.W_OK); app.setPath('userData', d); } catch { } }
for (const x of ['disable-component-update', 'disable-background-networking', 'disable-domain-reliability', 'no-pings']) app.commandLine.appendSwitch(x);   // the browser inside would otherwise look for its own updates
app.on('session-created', s => { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); s.setSpellCheckerDictionaryDownloadURL('game://none/'); });   // or a new profile fetches a spelling dictionary
protocol.registerSchemesAsPrivileged([{ scheme: 'game', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
let win; app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  protocol.handle('game', async q => {
    const u = new URL(q.url), f = path.normalize(path.join(GAME, u.pathname === '/' ? 'index.html' : decodeURIComponent(u.pathname))), type = TYPES[path.extname(f).slice(1)];
    if (!f.startsWith(GAME + path.sep) || !type) return new Response('Not found', { status: 404 }); try { return new Response(await fs.promises.readFile(f), { headers: { 'content-type': type } }); } catch { return new Response('Not found', { status: 404 }); }
  });
  const s = session.defaultSession; s.setPermissionRequestHandler((_, name, ok) => ok(name === 'fullscreen')); s.webRequest.onBeforeRequest((d, ok) => ok({ cancel: !/^(game|data|blob|devtools):/.test(d.url) }));
  const mac = process.platform === 'darwin'; Menu.setApplicationMenu(Menu.buildFromTemplate([...(mac ? [{ role: 'appMenu' }] : []), { label: 'View', submenu: [{ role: 'togglefullscreen' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, ...(mac ? [] : [{ type: 'separator' }, { role: 'quit' }])] }]));
  win = new BrowserWindow({ width: 1280, height: 800, minWidth: 380, minHeight: 600, backgroundColor: '#020205', autoHideMenuBar: true, title: 'Astra-G', webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false, spellcheck: false } });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' })); win.webContents.on('will-navigate', e => e.preventDefault()); win.loadURL('game://astra-g/');
});
app.on('window-all-closed', () => app.quit());
