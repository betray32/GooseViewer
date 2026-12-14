const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('library',{
  choose:()=>ipcRenderer.invoke('choose'),
  scan:(nested,images)=>ipcRenderer.invoke('scan',nested,images),
  clear:()=>ipcRenderer.invoke('clear-folder'),
  reveal:id=>ipcRenderer.invoke('reveal',id),
  openFolder:()=>ipcRenderer.invoke('open-folder'),
  trashFile:id=>ipcRenderer.invoke('trash-file',id),
  deleteFiles:ids=>ipcRenderer.invoke('delete-files',ids),
  duration:id=>ipcRenderer.invoke('duration',id),
  reset:()=>ipcRenderer.invoke('reset'),
  initialFolder:()=>ipcRenderer.invoke('initial-folder'),
  windowMemory:enabled=>ipcRenderer.invoke('window-memory',enabled),
  onScanProgress:callback=>ipcRenderer.on('scan-progress',(_event,count)=>callback(count))
});

