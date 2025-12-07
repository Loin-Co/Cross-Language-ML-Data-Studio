const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const ScriptExecutionService = require('./ScriptExecutionService');

// Disable hardware acceleration to prevent GPU errors
app.disableHardwareAcceleration();

// Suppress warnings in production
if (process.env.NODE_ENV !== 'development') {
  process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true';
}

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1600,
    height: 900,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
      devTools: true, // Enable DevTools
    },
    backgroundColor: '#111827',
    title: 'Cross-Language ML Data Studio',
    show: false, // Don't show until ready
  });

  // Load the app
  const isDev = process.env.NODE_ENV === 'development' || !app.isPackaged;
  if (isDev) {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../build/index.html'));
  }

  // Show window when ready to prevent white flash
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC Handlers
const scriptService = new ScriptExecutionService();

ipcMain.handle('RUN_PYTHON', async (event, { filepath, plotType, column }) => {
  try {
    return await scriptService.spawnPythonProcess(filepath, plotType, column);
  } catch (error) {
    return { error: error.message };
  }
});

ipcMain.handle('RUN_R', async (event, { filepath, plotType, column }) => {
  try {
    return await scriptService.spawnRProcess(filepath, plotType, column);
  } catch (error) {
    return { error: error.message };
  }
});

ipcMain.handle('RUN_ANOVA', async (event, { filepath }) => {
  try {
    return await scriptService.runAnovaTest(filepath);
  } catch (error) {
    return { error: error.message };
  }
});

ipcMain.handle('TRAIN_MODEL', async (event, { filepath }) => {
  try {
    return await scriptService.trainModelProgressive(filepath, (progress) => {
      // Send progress updates to the renderer
      event.sender.send('TRAINING_PROGRESS', progress);
    });
  } catch (error) {
    return { error: error.message };
  }
});

ipcMain.handle('TRAIN_R_MODEL', async (event, { filepath }) => {
  try {
    return await scriptService.trainRModelProgressive(filepath, (progress) => {
      // Send progress updates to the renderer
      event.sender.send('TRAINING_PROGRESS', progress);
    });
  } catch (error) {
    return { error: error.message };
  }
});
