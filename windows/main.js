const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1280, height: 720, minWidth: 800, minHeight: 500, autoHideMenuBar: true, backgroundColor: '#0b1f4d' });
  win.removeMenu();
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') win.setFullScreen(!win.isFullScreen());
  });
  win.loadFile('game/index.html');
});
app.on('window-all-closed', () => app.quit());
