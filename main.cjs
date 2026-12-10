const { app, BrowserWindow, dialog, ipcMain, protocol, net } = require('electron');
const { readdir, stat } = require('node:fs/promises');
const { join, extname, basename } = require('node:path');
const { pathToFileURL } = require('node:url');
const { randomUUID } = require('node:crypto');
const { spawn } = require('node:child_process');
const { Readable } = require('node:stream');
protocol.registerSchemesAsPrivileged([{scheme:'goose', privileges:{standard:true, secure:true, stream:true}}]);
const media = new Map();
const libraries = new Map();

function clearLibraryMedia(library) {
  for (const id of library.mediaIds) media.delete(id);
  library.mediaIds.clear();
}

function resetLibrary(library) {
  library.generation++;
  library.target = undefined;
  clearLibraryMedia(library);
}
const formats = /^(mp4|m4v|webm|mov|mkv|avi|mpeg|mpg|wmv|flv|ts|m2ts|ogv|3gp|vob|asf|rmvb|gif)$/i;
const images = /^(jpg|jpeg|png|webp|avif|bmp|ico)$/i;
app.commandLine.appendSwitch('disable-http-cache');

async function scan(folder, nested, includeImages, output) {
  for (const entry of await readdir(folder,{withFileTypes:true})) {
    const path = join(folder,entry.name);
    if (entry.isDirectory() && nested) await scan(path,nested,includeImages,output);
    const extension = extname(path).slice(1);
    const photo = images.test(extension);
    if (!entry.isFile() || !(formats.test(extension) || (includeImages && photo))) continue;
    const id = randomUUID();
    const info = await stat(path).catch(() => null);
    if (!info) continue;
    output.push({id,path,name:basename(path),photo,bytes:info.size,modified:info.mtimeMs,gif:/\.gif$/i.test(path)});
  }
}
if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(() => {
  protocol.handle('goose', request => {
    const url = new URL(request.url);
    const entry = media.get(url.hostname);
    if (!entry) return new Response(null,{status:404});
    if (url.pathname !== '/convert') return net.fetch(pathToFileURL(entry.path).href,{headers:request.headers});
    const child = spawn(process.env.GOOSE_FFMPEG || (app.isPackaged && process.platform === 'win32' ? join(process.resourcesPath,'ffmpeg.exe') : 'ffmpeg'),
      ['-nostdin','-loglevel','error','-i',entry.path,'-map','0:v:0','-map','0:a:0?','-vf','scale=1280:1280:force_original_aspect_ratio=decrease:force_divisible_by=2','-c:v','libx264','-preset','ultrafast','-threads','2','-c:a','aac','-movflags','frag_keyframe+empty_moov+default_base_moof','-f','mp4','pipe:1'],
      {windowsHide:true,stdio:['ignore','pipe','ignore']});
    child.on('error',error => child.stdout.destroy(error));
    child.stdout.on('close',() => { if (child.exitCode === null) child.kill(); });
    request.signal.addEventListener('abort',() => child.kill(),{once:true});
    return new Response(Readable.toWeb(child.stdout),{headers:{'Content-Type':'video/mp4'}});
  });
  ipcMain.handle('choose',async event => {
    const library = libraries.get(event.sender.id);
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!library || !win) return null;
    const result = await dialog.showOpenDialog(win,{properties:['openDirectory']});
    if (result.canceled || win.isDestroyed()) return null;
    library.generation++;
    library.target = result.filePaths[0];
    return library.target;
  });
  ipcMain.handle('clear-folder', event => {
    const library = libraries.get(event.sender.id);
    if (library) resetLibrary(library);
  });
  ipcMain.handle('reset', async event => {
    const library = libraries.get(event.sender.id);
    if (library) resetLibrary(library);
    await event.sender.session.clearCache();
  });
  ipcMain.handle('scan',async (event,nested,includeImages) => {
    const senderId = event.sender.id;
    const library = libraries.get(senderId);
    if (!library?.target) return [];
    const scanGeneration = ++library.generation;
    const entries = [];
    await scan(library.target,nested,includeImages,entries);
    if (!libraries.has(senderId) || scanGeneration !== library.generation) return [];
    clearLibraryMedia(library);
    for (const entry of entries) {
      media.set(entry.id,entry);
      library.mediaIds.add(entry.id);
    }
    return entries.sort((a,b)=>a.path.localeCompare(b.path,undefined,{numeric:true})).map(({id,name,gif,photo,bytes,modified})=>({id,name,gif,photo,bytes,modified}));
  });
  const open = () => {
    const win = new BrowserWindow({width:1440,height:950,minWidth:560,minHeight:420,backgroundColor:'#111519',icon:join(__dirname,'build','icon.png'),
      webPreferences:{preload:join(__dirname,'preload.cjs'),sandbox:true,contextIsolation:true}});
    const id = win.webContents.id;
    const library = {target:undefined,generation:0,mediaIds:new Set()};
    libraries.set(id,library);
    win.on('closed',()=>{
      clearLibraryMedia(library);
      libraries.delete(id);
    });
    win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
    win.webContents.on('will-navigate',event=>event.preventDefault());
    win.loadFile('index.html');
  };
  open();
  app.on('second-instance',open);
  app.on('activate',()=>{if (!BrowserWindow.getAllWindows().length) open();});
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin') app.quit();});


