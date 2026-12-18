const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('library',{
  choose:()=>ipcRenderer.invoke('choose'),
  pathOf:file=>{try{return webUtils.getPathForFile(file)||'';}catch{return '';}},   // a file or folder dropped from Windows Explorer
  dropFolder:folder=>ipcRenderer.invoke('drop-folder',folder),
  appInfo:()=>ipcRenderer.invoke('app-info'),
  miniFullscreen:(want,name)=>ipcRenderer.invoke('mini-fullscreen',want,name),
  openExternal:url=>ipcRenderer.invoke('open-external',url),
  scanPhotos:nested=>ipcRenderer.invoke('scan-photos',nested),
  scan:(nested,images,token)=>ipcRenderer.invoke('scan',nested,images,token),
  clear:()=>ipcRenderer.invoke('clear-folder'),
  reveal:id=>ipcRenderer.invoke('reveal',id),
  dragOut:id=>ipcRenderer.send('drag-out',id),
  activate:()=>ipcRenderer.invoke('activate'),
  miniPin:(name,on)=>ipcRenderer.invoke('mini-pin',name,on),
  folderOf:id=>ipcRenderer.invoke('folder-of',id),
  useFolderOf:id=>ipcRenderer.invoke('use-folder-of',id),
  openFolder:()=>ipcRenderer.invoke('open-folder'),
  trashFile:id=>ipcRenderer.invoke('trash-file',id),
  deleteFiles:ids=>ipcRenderer.invoke('delete-files',ids),
  duration:id=>ipcRenderer.invoke('duration',id),
  reset:()=>ipcRenderer.invoke('reset'),
  initialFolder:()=>ipcRenderer.invoke('initial-folder'),
  windowMemory:enabled=>ipcRenderer.invoke('window-memory',enabled),
  onScanBatch:callback=>ipcRenderer.on('scan-batch',(_event,token,batch)=>callback(token,batch)),
  onScanProgress:callback=>ipcRenderer.on('scan-progress',(_event,count)=>callback(count))
});

