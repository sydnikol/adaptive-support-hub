const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electron', {
  platform: () => ipcRenderer.invoke('get-platform'),

  window: {
    minimize: () => ipcRenderer.invoke('minimize-window'),
    maximize: () => ipcRenderer.invoke('maximize-window'),
    close: () => ipcRenderer.invoke('close-window')
  },

  notification: {
    show: (options) => ipcRenderer.invoke('show-notification', options)
  },

  navigation: {
    onNavigate: (callback) => {
      ipcRenderer.on('navigate', (event, path) => callback(path));
    }
  },

  updater: {
    onUpdateAvailable: (callback) => {
      ipcRenderer.on('update-available', callback);
    },
    onUpdateDownloaded: (callback) => {
      ipcRenderer.on('update-downloaded', callback);
    },
    installUpdate: () => ipcRenderer.invoke('install-update')
  },

  external: {
    open: (url) => ipcRenderer.invoke('open-external', url)
  }
});
