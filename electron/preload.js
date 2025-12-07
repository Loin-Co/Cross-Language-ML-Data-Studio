const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  runPython: (filepath, plotType, column) => 
    ipcRenderer.invoke('RUN_PYTHON', { filepath, plotType, column }),
  runR: (filepath, plotType, column) => 
    ipcRenderer.invoke('RUN_R', { filepath, plotType, column }),
  runAnova: (filepath) =>
    ipcRenderer.invoke('RUN_ANOVA', { filepath }),
  trainModel: (filepath) =>
    ipcRenderer.invoke('TRAIN_MODEL', { filepath }),
  trainRModel: (filepath) =>
    ipcRenderer.invoke('TRAIN_R_MODEL', { filepath }),
  onTrainingProgress: (callback) => {
    ipcRenderer.on('TRAINING_PROGRESS', (event, data) => callback(data));
    return () => ipcRenderer.removeAllListeners('TRAINING_PROGRESS');
  },
});
