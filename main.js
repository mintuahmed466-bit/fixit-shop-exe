const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
const URL_APP = 'https://mintuahmed466-bit.github.io/fixit-shop/';

if (!app.requestSingleInstanceLock()) app.quit();

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 800, autoHideMenuBar: true, title: 'দোকান হিসাব',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: { contextIsolation: true }
  });
  win.setMenu(null);
  win.maximize();
  win.loadURL(URL_APP);
  win.webContents.on('did-fail-load', (e, code, desc, url, isMain) => {
    if (isMain && code !== -3) win.loadFile(path.join(__dirname, 'offline.html'));
  });
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
