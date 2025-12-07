/**
 * IPC Channel Constants
 * These constants define the communication channels between
 * the Electron main process and renderer process
 */

const IPC_CHANNELS = {
  RUN_PYTHON: 'RUN_PYTHON',
  RUN_R: 'RUN_R',
};

module.exports = IPC_CHANNELS;
