const { app, BrowserWindow } = require('electron');

// Add or remove URLs to cycle through
const SCREEN_URLS = [
  'https://autotext-psi.vercel.app/mission-display',
   'https://nu-mega-app-zcp4.vercel.app',
  // 'https://example.com/screen-3',
];

// Set to 0 to disable auto-cycling; otherwise milliseconds between screens
const AUTO_CYCLE_MS = 600001;

let currentIndex = 0;
let win;
let cycleTimer = null;

function loadScreen(index) {
  currentIndex = ((index % SCREEN_URLS.length) + SCREEN_URLS.length) % SCREEN_URLS.length;
  const url = SCREEN_URLS[currentIndex];
  win.loadURL(url);
  console.log(`[${currentIndex + 1}/${SCREEN_URLS.length}] ${url}`);
}

function nextScreen() {
  loadScreen(currentIndex + 1);
  if (cycleTimer) resetCycleTimer();
}

function prevScreen() {
  loadScreen(currentIndex - 1);
  if (cycleTimer) resetCycleTimer();
}

function startCycleTimer() {
  if (AUTO_CYCLE_MS <= 0) return;
  cycleTimer = setInterval(() => loadScreen(currentIndex + 1), AUTO_CYCLE_MS);
}

function resetCycleTimer() {
  clearInterval(cycleTimer);
  startCycleTimer();
}

function createWindow() {
  win = new BrowserWindow({
    width: 1920,
    height: 1080,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.setMenuBarVisibility(false);
  loadScreen(0);

  win.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error(`Failed to load ${SCREEN_URLS[currentIndex]}: ${errorDescription} (${errorCode})`);
  });

  win.webContents.on('before-input-event', (event, input) => {
    if (input.type !== 'keyDown') return;
    switch (input.key) {
      case 'F11':
        win.setFullScreen(!win.isFullScreen());
        break;
      case 'ArrowRight':
      case 'n':
        nextScreen();
        break;
      case 'ArrowLeft':
      case 'p':
        prevScreen();
        break;
    }
  });

  startCycleTimer();
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  clearInterval(cycleTimer);
  app.quit();
});
