const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('library',{
  choose:()=>ipcRenderer.invoke('choose'),
  scan:(nested,images)=>ipcRenderer.invoke('scan',nested,images),
  clear:()=>ipcRenderer.invoke('clear-folder'),
  reset:()=>ipcRenderer.invoke('reset')
});

