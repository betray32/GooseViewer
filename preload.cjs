const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('library',{
  choose:()=>ipcRenderer.invoke('choose'),
  scan:nested=>ipcRenderer.invoke('scan',nested)
});

