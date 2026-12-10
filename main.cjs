const { app, BrowserWindow, dialog, ipcMain, protocol, net } = require('electron');
const { readdir, stat } = require('node:fs/promises');
const { join, extname, basename } = require('node:path');
const { pathToFileURL } = require('node:url');
const { randomUUID } = require('node:crypto');
const { spawn } = require('node:child_process');
const { Readable } = require('node:stream');
protocol.registerSchemesAsPrivileged([{scheme:'goose', privileges:{standard:true, secure:true, stream:true}}]);
const media = new Map();
const formats = /^(mp4|m4v|webm|mov|mkv|avi|mpeg|mpg|wmv|flv|ts|m2ts|ogv|3gp|vob|asf|rmvb|gif)$/i;
const images = /^(jpg|jpeg|png|webp|avif|bmp|ico)$/i;
app.commandLine.appendSwitch('disable-http-cache');
let target;
let generation = 0;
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
app.whenReady().then(() => {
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
  ipcMain.handle('choose',async () => {
    const result = await dialog.showOpenDialog({properties:['openDirectory']});
    if (!result.canceled) target = result.filePaths[0];
    return result.canceled ? null : target;
  });
  ipcMain.handle('clear-folder', () => {
    generation++;
    target = undefined;
    media.clear();
  });
  ipcMain.handle('reset', async event => {
    generation++;
    target = undefined;
    media.clear();
    await event.sender.session.clearCache();
  });
  ipcMain.handle('scan',async (_,nested,includeImages) => {
    const scanGeneration = ++generation;
    if (!target) return [];
    const entries = [];
    await scan(target,nested,includeImages,entries);
    if (scanGeneration !== generation) return [];
    media.clear();
    for (const entry of entries) media.set(entry.id,entry);
    return entries.sort((a,b)=>a.path.localeCompare(b.path,undefined,{numeric:true})).map(({id,name,gif,photo,bytes,modified})=>({id,name,gif,photo,bytes,modified}));
  });
  const open = () => {
    const win = new BrowserWindow({width:1440,height:950,minWidth:560,minHeight:420,backgroundColor:'#111519',icon:join(__dirname,'build','icon.png'),
      webPreferences:{preload:join(__dirname,'preload.cjs'),sandbox:true,contextIsolation:true}});
    win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
    win.webContents.on('will-navigate',event=>event.preventDefault());
    win.loadFile('index.html');
  };
  open();
  app.on('activate',()=>{if (!BrowserWindow.getAllWindows().length) open();});
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin') app.quit();});


