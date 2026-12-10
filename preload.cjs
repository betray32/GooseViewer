const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('library',{
  choose:()=>ipcRenderer.invoke('choose'),
  scan:(nested,images)=>ipcRenderer.invoke('scan',nested,images),
  clear:()=>ipcRenderer.invoke('clear-folder'),
  reveal:id=>ipcRenderer.invoke('reveal',id),
  duration:id=>ipcRenderer.invoke('duration',id),
  reset:()=>ipcRenderer.invoke('reset'),
  onScanProgress:callback=>ipcRenderer.on('scan-progress',(_event,count)=>callback(count))
});

