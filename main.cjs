const { app, BrowserWindow, Menu, dialog, ipcMain, nativeImage, protocol, screen, shell } = require('electron');
const { createReadStream, open: openFile, read: readFile, close: closeFile, readFileSync, writeFileSync, statSync } = require('node:fs');
const { readdir, stat, realpath } = require('node:fs/promises');
const { join, extname, basename, dirname, isAbsolute, resolve, relative, sep } = require('node:path');
const { randomUUID } = require('node:crypto');
const { spawn } = require('node:child_process');
const { Readable } = require('node:stream');
protocol.registerSchemesAsPrivileged([{scheme:'goose', privileges:{standard:true, secure:true, stream:true, corsEnabled:true, supportFetchAPI:true}}]);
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
const collator = new Intl.Collator(undefined,{numeric:true});
const formats = /^(mp4|m4v|webm|mov|mkv|avi|mpeg|mpg|wmv|flv|m2ts|ogv|3gp|vob|asf|rmvb|gif)$/i;
// code/system folders never hold the user's media; skipping them keeps huge trees (node_modules, .git) fast and clean
const skipDirs = /^(\..+|node_modules|\$RECYCLE\.BIN|System Volume Information|__pycache__|venv|site-packages)$/i;
const images = /^(jpg|jpeg|png|webp|avif|bmp)$/i;
app.commandLine.appendSwitch('disable-http-cache');

async function scan(folder, nested, includeImages, output, progress, isCurrent, onEntry, emit, photosOnly = false) {
  const queue = [];
  const pending = [folder];
  let walking = 0, statting = 0, found = 0, batch = [], lastFlush = 0;
  const flush = force => {
    if (!batch.length) return;
    const now = Date.now();
    if (!force && now - lastFlush < 250) return;
    lastFlush = now;
    emit(batch.splice(0));
  };
  await new Promise(done => {
    const finish = () => { if (!walking && !statting && (!(pending.length || queue.length) || !isCurrent())) { flush(true); done(); } };
    const pump = () => {
      while (walking < 8 && pending.length && isCurrent()) {
        const current = pending.pop();
        walking++;
        readdir(current,{withFileTypes:true}).catch(() => []).then(items => {
          for (const entry of items) {
            const path = join(current,entry.name);
            if (entry.isDirectory()) { if (nested && !skipDirs.test(entry.name)) pending.push(path); continue; }
            if (!entry.isFile()) continue;
            const extension = extname(path).slice(1);
            const photo = images.test(extension);
            if (photosOnly ? photo : (formats.test(extension) || (includeImages && photo))) { queue.push({path,photo}); found++; }
          }
          progress(found);
          walking--;
          pump();drain();
        });
      }
      finish();
    };
    const drain = () => {
      while (statting < 48 && queue.length && isCurrent()) {
        const {path,photo} = queue.pop();
        statting++;
        stat(path).catch(() => null).then(info => {
          // DVD/Blu-ray menu stubs (a few KB of .VOB / .m2ts, under a second) are not videos: skipped
          const stub = info && !photo && info.size < 2*1024*1024 && /\.(vob|m2ts)$/i.test(path);
          if (info && !stub && isCurrent()) {
            const entry = {id:randomUUID(),path,name:basename(path),photo,bytes:info.size,modified:info.mtimeMs,gif:/\.gif$/i.test(path)};
            output.push(entry);onEntry(entry);batch.push(entry);flush(false);
          }
          statting--;
          drain();finish();
        });
      }
      finish();
    };
    pump();
  });
}
const ffmpeg = process.env.GOOSE_FFMPEG || (app.isPackaged ? join(process.resourcesPath, process.platform === 'win32' ? 'ffmpeg.exe' : 'ffmpeg') : 'ffmpeg');
const contentTypes={mp4:'video/mp4',m4v:'video/mp4',webm:'video/webm',mov:'video/quicktime',mkv:'video/x-matroska',ogv:'video/ogg',gif:'image/gif',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',avif:'image/avif',bmp:'image/bmp',ico:'image/x-icon'};
// macOS: the file is read only as the player asks for it: small blocks first (a thumbnail needs little), bigger ones once it keeps reading.
// A Node stream reads about 1 MB ahead on every request, and a wall of thumbnails makes hundreds of requests.
function fileStream(path,start,end,signal){
  let fd=null,at=start,block=65536,busy=false,over=false,idle=0;
  // the descriptor is never closed in the middle of a read: its number could already belong to another file
  const shut=()=>{clearTimeout(idle);if(fd!==null&&!busy){const old=fd;fd=null;closeFile(old,()=>{});}};
  const release=()=>{over=true;shut();};
  signal?.addEventListener('abort',release,{once:true});
  return new ReadableStream({
    pull:controller=>new Promise(resolve=>{
      const finish=error=>{
        busy=false;release();
        try{if(error)controller.error(error);else controller.close();}catch{}   // already cancelled by the page
        resolve();
      };
      const next=()=>{
        if(over)return finish();
        const want=Math.min(block,end-at+1);
        readFile(fd,Buffer.allocUnsafeSlow(want),0,want,at,(error,count,data)=>{
          if(error||over||!count)return finish(over?null:error);
          busy=false;at+=count;block=Math.min(524288,block*2);
          try{controller.enqueue(new Uint8Array(data.buffer,data.byteOffset,count));}catch{return finish();}
          if(at>end)return finish();
          idle=setTimeout(shut,30000);   // a request the page forgot (or a long pause) does not keep the file open; the next read opens it again
          resolve();
        });
      };
      clearTimeout(idle);
      if(over)return finish();
      busy=true;
      if(fd===null)openFile(path,'r',(error,opened)=>{if(error)return finish(error);fd=opened;next();});else next();
    }),
    cancel:release
  },{highWaterMark:0});
}
function fileResponse(entry, request){
  const size=entry.bytes;
  const range=request.headers.get('range');
  const headers={'Accept-Ranges':'bytes','Access-Control-Allow-Origin':'*','Content-Type':contentTypes[extname(entry.path).slice(1).toLowerCase()]||'application/octet-stream'};
  let start=0,end=size-1;
  if(range){
    const match=/^bytes=(\d*)-(\d*)$/.exec(range);
    if(match&&(match[1]||match[2])){
      start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2]));
      if(match[1]&&match[2])end=Math.min(end,Number(match[2]));
    }
    if(!match||!(match[1]||match[2])||!Number.isSafeInteger(start)||start>=size||start>end){
      return new Response(null,{status:416,headers:{...headers,'Content-Range':`bytes */${size}`}});
    }
    headers['Content-Range']=`bytes ${start}-${end}/${size}`;
  }
  headers['Content-Length']=String(Math.max(0,end-start+1));
  if(request.method==='HEAD'||size===0)return new Response(null,{status:range?206:200,headers});
  const stream=process.platform==='darwin'?fileStream(entry.path,start,end,request.signal):Readable.toWeb(createReadStream(entry.path,{start,end,signal:request.signal,highWaterMark:524288}));
  return new Response(stream,{status:range?206:200,headers});
}
// Small JPEG previews of photos (24 MP originals would choke grids). Decoded 3 at a time, cached in memory.
const thumbCache = new Map();
let thumbActive = 0;
const thumbWaiting = [];
// The newest request goes first (what the user is looking at now), and a request the page already gave up on never takes a slot.
const thumbSlot = signal => new Promise(resolve => {
  if (signal?.aborted) return resolve(false);
  if (thumbActive < 4){ thumbActive++; return resolve(true); }
  const turn = ok => resolve(ok);
  thumbWaiting.push(turn);
  signal?.addEventListener('abort',() => { const at = thumbWaiting.indexOf(turn); if (at >= 0){ thumbWaiting.splice(at,1); resolve(false); } },{once:true});
});
const thumbDone = () => { const next = thumbWaiting.pop(); if (next) next(true); else thumbActive--; };
// A still frame for formats the browser cannot decode (VOB, m2ts, ...): ffmpeg grabs one, kept in memory
const frameCache=new Map();let frameBusy=0;const frameWait=[];
async function frameResponse(entry, request){
  let data=frameCache.get(entry.id);
  if(!data){
    if(frameBusy>=3)await new Promise(r=>frameWait.push(r));
    frameBusy++;
    try{
      for(const at of ['2','0']){
        if(request.signal.aborted)return new Response(null,{status:499});
        data=await new Promise(res=>{
          const chunks=[];const c=spawn(ffmpeg,['-nostdin','-loglevel','error','-ss',at,'-i',entry.path,'-an','-frames:v','1','-vf','scale=480:-2','-f','mjpeg','pipe:1'],{windowsHide:true,stdio:['ignore','pipe','ignore']});
          const kill=setTimeout(()=>c.kill(),20000);
          c.stdout.on('data',d=>chunks.push(d));c.on('error',()=>{clearTimeout(kill);res(null);});c.on('close',()=>{clearTimeout(kill);const b=Buffer.concat(chunks);res(b.length>200?b:null);});
        });
        if(data)break;
      }
    }finally{frameBusy--;const n=frameWait.shift();n&&n();}
    if(!data)return new Response(null,{status:404});
    frameCache.set(entry.id,data);
    if(frameCache.size>600)frameCache.delete(frameCache.keys().next().value);
  }
  return new Response(data,{headers:{'Content-Type':'image/jpeg','Cache-Control':'max-age=3600'}});
}
let thumbBytes = 0;
async function thumbResponse(entry, request){
  // the card tells how wide it really is: 420 px previews are right for small cards but look soft on a big one, so larger sizes are made on demand
  const asked = Number(new URL(request.url).searchParams.get('w')) || 420;
  const size = asked <= 420 ? 420 : asked <= 840 ? 840 : 1280;
  const key = entry.id+':'+size;
  let data = thumbCache.get(key);
  if (!data){
    if (!(await thumbSlot(request.signal))) return new Response(null,{status:499});
    try{
      if (request.signal.aborted) return new Response(null,{status:499});
      // Windows/macOS: OS thumbnail provider, exactly as before.
      // Linux has no such API in Electron: decode + downscale ourselves (GOOSE_FORCE_LINUX_THUMBS=1 simulates it for testing).
      const linux = process.platform === 'linux' || process.env.GOOSE_FORCE_LINUX_THUMBS === '1';
      if (!linux){
        const image = await nativeImage.createThumbnailFromPath(entry.path,{width:size,height:size});
        if (!image.isEmpty()) data = image.toJPEG(size > 420 ? 88 : 82);
      }else{
        const full = nativeImage.createFromPath(entry.path);
        if (!full.isEmpty()){
          const {width,height} = full.getSize();
          const scale = Math.min(1,size/Math.max(width,height));
          data = (scale < 1 ? full.resize({width:Math.max(1,Math.round(width*scale)),height:Math.max(1,Math.round(height*scale)),quality:'good'}) : full).toJPEG(82);
        }
      }
    }catch{}
    finally{ thumbDone(); }
    if (!data) return fileResponse(entry,request);
    thumbCache.set(key,data);thumbBytes += data.length;
    while (thumbCache.size > 600 || thumbBytes > 180*1024*1024){ const oldest = thumbCache.keys().next().value; thumbBytes -= thumbCache.get(oldest).length; thumbCache.delete(oldest); }
  }
  return new Response(data,{headers:{'Content-Type':'image/jpeg','Content-Length':String(data.length),'Access-Control-Allow-Origin':'*'}});
}
// Folder passed on the command line (Explorer's "Open with GooseViewer" or `GooseViewer.exe <folder>`).
function folderFromArgs(args, cwd){
  for (const raw of args.slice(app.isPackaged ? 1 : 2)){
    if (!raw || raw.startsWith('-')) continue;
    let path = raw.replace(/"/g,'');
    if (/^[A-Za-z]:$/.test(path)) path += '\\';          // "D:\" arrives as D:" once the quote swallows the slash
    try{
      const full = isAbsolute(path) ? path : resolve(cwd || process.cwd(),path);
      if (statSync(full).isDirectory()) return full;
    }catch{}
  }
  return undefined;
}

// ---- window memory: size/position persisted, always forced onto a visible display ----
const DEFAULT_SIZE = {width:1440,height:950}, MIN_SIZE = {width:660,height:600};
const stateFile = () => join(app.getPath('userData'),'window-state.json');
let winState = {remember:true};
function loadWinState(){
  try{
    const data = JSON.parse(readFileSync(stateFile(),'utf8'));
    if (data && typeof data === 'object') winState = {remember:data.remember !== false, bounds:data.bounds, maximized:!!data.maximized, area:data.area};
  }catch{}
}
function saveWinState(){ try{ writeFileSync(stateFile(),JSON.stringify(winState)); }catch{} }
const finite = value => Number.isFinite(value);
// Returns bounds guaranteed to be on a connected display: fits its work area and its title bar is reachable.
function bandOverlap(bounds,area){
  const w = Math.min(bounds.x+bounds.width,area.x+area.width) - Math.max(bounds.x,area.x);
  const h = Math.min(bounds.y+Math.min(bounds.height,80),area.y+area.height) - Math.max(bounds.y,area.y);   // title-bar band
  return w >= 120 && h >= 30 ? w*h : 0;
}
function visibleBounds(bounds){
  const valid = bounds && [bounds.width,bounds.height].every(finite);
  const hasPos = valid && finite(bounds.x) && finite(bounds.y);
  let width = valid ? bounds.width : DEFAULT_SIZE.width, height = valid ? bounds.height : DEFAULT_SIZE.height;
  let display = screen.getPrimaryDisplay(), best = 0;
  if (hasPos) for (const candidate of screen.getAllDisplays()){
    const overlap = bandOverlap({x:bounds.x,y:bounds.y,width,height},candidate.workArea);
    if (overlap > best){ best = overlap; display = candidate; }
  }
  const area = display.workArea;
  width = Math.max(MIN_SIZE.width,Math.min(width,area.width));
  height = Math.max(MIN_SIZE.height,Math.min(height,area.height));
  if (best) return {
    x:Math.min(Math.max(bounds.x,area.x),area.x+area.width-width),
    y:Math.min(Math.max(bounds.y,area.y),area.y+area.height-height),width,height};
  return {x:area.x+Math.round((area.width-width)/2),y:area.y+Math.round((area.height-height)/2),width,height};
}
// A remembered window that is absurd (huge, tiny, strange shape or off every screen) opens at the default size instead.
function sane(bounds){
  if (!bounds || ![bounds.x,bounds.y,bounds.width,bounds.height].every(finite)) return false;
  if (bounds.width < MIN_SIZE.width || bounds.height < MIN_SIZE.height) return false;
  const ratio = bounds.width/bounds.height;
  if (ratio > 3.2 || ratio < 0.5) return false;
  return screen.getAllDisplays().some(d => bandOverlap(bounds,d.workArea) > 0 && bounds.width <= d.workArea.width+16 && bounds.height <= d.workArea.height+16);
}
// Puts the remembered normal bounds on the monitor it was last on (matters when it was maximized there).
function homeBounds(saved,area){
  const display = area && screen.getAllDisplays().find(d => d.workArea.x === area.x && d.workArea.y === area.y && d.workArea.width === area.width && d.workArea.height === area.height);
  if (!display) return saved;
  const a = display.workArea, width = Math.min(saved.width,a.width), height = Math.min(saved.height,a.height);
  const inside = saved.x >= a.x && saved.y >= a.y && saved.x+width <= a.x+a.width && saved.y+height <= a.y+a.height;
  return inside ? saved : {x:a.x+Math.round((a.width-width)/2),y:a.y+Math.round((a.height-height)/2),width,height};
}
function trackWindow(win){
  let timer;
  const capture = () => {
    if (win.isDestroyed() || win.isMinimized() || win.isFullScreen()) return;
    winState.maximized = win.isMaximized();
    winState.bounds = win.getNormalBounds();
    winState.area = screen.getDisplayMatching(win.getBounds()).workArea;   // which monitor it lives on (a maximized window has no other trace)
  };
  const later = () => { clearTimeout(timer); timer = setTimeout(()=>{ capture(); if (winState.remember) saveWinState(); },400); };
  win.on('resize',later); win.on('move',later);
  win.on('maximize',later); win.on('unmaximize',later);
  win.on('close',()=>{ clearTimeout(timer); capture(); if (winState.remember) saveWinState(); });
}
// If a monitor is unplugged or its resolution changes, pull every window back into view.
function keepWindowsVisible(){
  for (const win of BrowserWindow.getAllWindows()){
    if (win.isMaximized() || win.isFullScreen() || win.isMinimized()) continue;
    const now = win.getBounds(), fixed = visibleBounds(now);
    if (fixed.x !== now.x || fixed.y !== now.y || fixed.width !== now.width || fixed.height !== now.height) win.setBounds(fixed);
  }
}
if (!app.requestSingleInstanceLock()) app.quit();

else app.whenReady().then(() => {
  loadWinState();
  // no File/Edit/View/Window bar. macOS needs one for quit, copy/paste and the window keys; its stock View menu is left out: its Cmd + / − / 0 zoom the page behind the app's own zoom
  Menu.setApplicationMenu(process.platform !== 'darwin' ? null : Menu.buildFromTemplate([{role:'appMenu'},{role:'editMenu'},{role:'windowMenu'}]));
  screen.on('display-removed',keepWindowsVisible);
  screen.on('display-metrics-changed',keepWindowsVisible);
  protocol.handle('goose', request => {
    const url = new URL(request.url);
    const entry = media.get(url.hostname);
    if (!entry) return new Response(null,{status:404});
    if (url.pathname === '/thumb' && entry.photo) return thumbResponse(entry,request);
    if (url.pathname === '/frame') return frameResponse(entry,request);
    if (url.pathname !== '/convert') return fileResponse(entry,request);
    const offset=Math.max(0,Number(url.searchParams.get('start'))||0);
    const child = spawn(ffmpeg,
      ['-nostdin','-loglevel','error','-ss',String(offset),'-i',entry.path,'-map','0:v:0','-map','0:a:0?','-vf','scale=1280:1280:force_original_aspect_ratio=decrease:force_divisible_by=2','-c:v','libx264','-preset','ultrafast','-threads','2','-c:a','aac','-movflags','frag_keyframe+empty_moov+default_base_moof','-f','mp4','pipe:1'],
      {windowsHide:true,stdio:['ignore','pipe','ignore']});
    child.on('error',error => child.stdout.destroy(error));
    child.stdout.on('close',() => { if (child.exitCode === null) child.kill(); });
    request.signal.addEventListener('abort',() => child.kill(),{once:true});
    return new Response(Readable.toWeb(child.stdout),{headers:{'Content-Type':'video/mp4','Access-Control-Allow-Origin':'*'}});
  });
  function ownedEntry(event,id){
    return libraries.get(event.sender.id)?.mediaIds.has(id)?media.get(id):undefined;
  }
  ipcMain.handle('delete-files',async (event,ids)=>{
    const library=libraries.get(event.sender.id);
    if(!library?.target||!Array.isArray(ids))return {deleted:[],failed:[]};
    let root;
    try{root=await realpath(library.target);}catch{return {deleted:[],failed:ids};}
    const deleted=[],failed=[];
    for(const id of new Set(ids)){
      if(typeof id!=='string'||!library.mediaIds.has(id)){failed.push(id);continue;}
      const entry=media.get(id);
      if(!entry){failed.push(id);continue;}
      try{
        const full=await realpath(entry.path);
        const rel=relative(root,full);
        if(!rel||rel==='..'||rel.startsWith('..'+sep)||isAbsolute(rel))throw new Error('outside library');
        if(!(await stat(full)).isFile())throw new Error('not a file');
        await shell.trashItem(full);
        media.delete(id);library.mediaIds.delete(id);deleted.push(id);
      }catch{failed.push(id);}
    }
    return {deleted,failed};
  });
  ipcMain.handle('trash-file',async (event,id)=>{
    const library=libraries.get(event.sender.id);
    if(typeof id!=='string'||!library?.target||!library.mediaIds.has(id))throw new Error('Archivo no válido');
    const entry=media.get(id);
    if(!entry)throw new Error('El archivo ya no está disponible');
    const root=await realpath(library.target);
    const full=await realpath(entry.path);
    const rel=relative(root,full);
    if(!rel||rel==='..'||rel.startsWith('..'+sep)||isAbsolute(rel))throw new Error('El archivo está fuera de la carpeta seleccionada');
    if(!(await stat(full)).isFile())throw new Error('El archivo ya no existe');
    await shell.trashItem(full);
    media.delete(id);library.mediaIds.delete(id);
    return true;
  });
  ipcMain.handle('app-info', () => ({ version: app.getVersion() }));
  ipcMain.handle('open-external', (event,url) => {
    // only the project's own GitHub pages
    if (typeof url === 'string' && url.startsWith('https://github.com/betray32/GooseViewer')) shell.openExternal(url);
  });
  ipcMain.handle('reveal', (event,id)=>{
    const entry=ownedEntry(event,id);
    if(entry)shell.showItemInFolder(entry.path);
  });
  // the folder a video lives in (to offer loading it) and making it the library's folder
  ipcMain.handle('folder-of',(event,id)=>{const entry=ownedEntry(event,id);return entry?require('node:path').dirname(entry.path):null;});
  ipcMain.handle('use-folder-of',(event,id)=>{
    const library=libraries.get(event.sender.id),entry=ownedEntry(event,id);
    if(!library||!entry)return null;
    library.generation++;
    library.target=require('node:path').dirname(entry.path);
    return library.target;
  });
  // a card taken out of the app: the real file is dragged (to the desktop, a chat, a folder...)
  // A new video that arrives after a wait (the dice looking for a tall one...) has lost the click that allowed full screen: a harmless
  // key press that nothing listens to gives the page a fresh one, so the player can carry full screen to the new video
  ipcMain.handle('activate',event=>{
    try{event.sender.sendInputEvent({type:'keyDown',keyCode:'F24'});event.sender.sendInputEvent({type:'keyUp',keyCode:'F24'});}catch{}
    return true;
  });
  ipcMain.on('drag-out',(event,id)=>{
    const entry=ownedEntry(event,id);if(!entry)return;
    try{event.sender.startDrag({file:entry.path,icon:nativeImage.createFromPath(join(__dirname,'build','icon.png')).resize({width:48,height:48})});}catch{}
  });
  ipcMain.handle('open-folder',async event=>{
    const target=libraries.get(event.sender.id)?.target;
    if(target)await shell.openPath(target);
  });
  ipcMain.handle('duration',(event,id)=>{
    const entry=ownedEntry(event,id);
    if(!entry)return null;
    if(entry.duration!==undefined)return entry.duration;
    return entry.durationPending??=new Promise(resolve=>{
      const child=spawn(ffmpeg,['-nostdin','-hide_banner','-i',entry.path],{windowsHide:true,stdio:['ignore','ignore','pipe']});
      let output='';
      child.stderr.on('data',chunk=>{if(output.length<65536)output+=chunk.toString();});
      child.once('error',()=>{delete entry.durationPending;resolve(null);});
      child.once('close',()=>{
        const match=/Duration: (\d+):(\d+):(\d+(?:\.\d+)?)/.exec(output);
        entry.duration=match?Number(match[1])*3600+Number(match[2])*60+Number(match[3]):null;
        delete entry.durationPending;
        resolve(entry.duration);
      });
    });
  });
  ipcMain.handle('choose',async event => {
    const library = libraries.get(event.sender.id);
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!library || !win) return null;
    const result = await dialog.showOpenDialog(win,{properties:['openDirectory'],...(library.target?{defaultPath:library.target}:{})});
    if (result.canceled || win.isDestroyed()) return null;
    library.generation++;
    library.target = result.filePaths[0];
    return library.target;
  });
  // a folder dragged from Explorer onto the window: it becomes the library's folder, same as choosing it
  ipcMain.handle('drop-folder',async (event,folder) => {
    const library = libraries.get(event.sender.id);
    if (!library || typeof folder !== 'string' || !isAbsolute(folder)) return null;
    // a folder opens itself; a file opens the folder it lives in (and tells which file, so it can be shown)
    let dir = folder, file = null;
    try { if (!(await stat(folder)).isDirectory()) { dir = dirname(folder); file = basename(folder); } } catch { return null; }
    library.generation++;
    library.target = dir;
    return { dir, file };
  });
  ipcMain.handle('initial-folder', event => {
    const library = libraries.get(event.sender.id);
    const folder = library?.pendingFolder;
    if (library) library.pendingFolder = undefined;
    return folder ?? null;
  });
  ipcMain.handle('clear-folder', event => {
    const library = libraries.get(event.sender.id);
    if (library) resetLibrary(library);
  });
  ipcMain.handle('window-memory',(event,enabled)=>{
    if (typeof enabled === 'boolean'){
      winState.remember = enabled;
      const win = BrowserWindow.fromWebContents(event.sender);
      if (enabled && win){ winState.maximized = win.isMaximized(); winState.bounds = win.getNormalBounds(); }
      saveWinState();
    }
    return winState.remember;
  });
  ipcMain.handle('reset', async event => {
    const library = libraries.get(event.sender.id);
    if (library) resetLibrary(library);
    await event.sender.session.clearCache();
  });
  ipcMain.handle('scan',async (event,nested,includeImages,token) => {
    const senderId = event.sender.id;
    const library = libraries.get(senderId);
    if (!library?.target) return [];
    const scanGeneration = ++library.generation;
    const entries = [];
    clearLibraryMedia(library);
    let last = 0;
    const progress = count => {
      const now = Date.now();
      if (now - last < 150 || event.sender.isDestroyed()) return;
      last = now;
      event.sender.send('scan-progress',count);
    };
    const slim = ({id,name,gif,photo,bytes,modified}) => ({id,name,gif,photo,bytes,modified});
    const current = () => libraries.has(senderId) && scanGeneration === library.generation;
    const onEntry = entry => { media.set(entry.id,entry); library.mediaIds.add(entry.id); };
    const emit = batch => { if (!event.sender.isDestroyed()) event.sender.send('scan-batch',token,batch.map(slim)); };
    await scan(library.target,nested,includeImages,entries,progress,current,onEntry,emit);
    if (!current()) return [];
    return entries.sort((a,b)=>collator.compare(a.path,b.path)).map(slim);
  });
  // Photos only, on demand (the GIF/photo wall when "Include images" is off): they join the library without touching the rest
  ipcMain.handle('scan-photos',async (event,nested) => {
    const senderId = event.sender.id;
    const library = libraries.get(senderId);
    if (!library?.target) return [];
    const generation = library.generation;
    const entries = [];
    const current = () => libraries.has(senderId) && generation === library.generation;
    const onEntry = entry => { media.set(entry.id,entry); library.mediaIds.add(entry.id); };
    await scan(library.target,nested,true,entries,() => {},current,onEntry,() => {},true);
    if (!current()) return [];
    return entries.sort((a,b)=>collator.compare(a.path,b.path)).map(({id,name,gif,photo,bytes,modified})=>({id,name,gif,photo,bytes,modified}));
  });
  // detached players belong to the window that opened them; these answer whichever main window asks
  const minisOf=new Map();
  const livesOf=sender=>[...(minisOf.get(sender.id)||[])].filter(m=>!m.isDestroyed());
  ipcMain.handle('mini-pin',(event,name,on)=>{
    const m=livesOf(event.sender).find(x=>x._gvName===name);
    if(!m)return false;
    m._gvPin=!!on;
    try{m.setAlwaysOnTop(!!on||m.isFullScreen(),m.isFullScreen()?'screen-saver':'floating');}catch{}
    return !!on;
  });
  ipcMain.handle('mini-fullscreen',(event,want,name)=>{
    // the window that asked (by its name), not whichever one happens to be focused: a double click on a player acts on that player's window
    const live=livesOf(event.sender);
    const miniWindow=(name&&live.find(m=>m._gvName===name))||live.find(m=>m.isFocused())||live[live.length-1];
    if(!miniWindow)return false;
    const on=typeof want==='boolean'?want:!miniWindow.isFullScreen();
    miniWindow.setFullScreen(on);
    try{if(on)miniWindow.setAlwaysOnTop(true,'screen-saver');else miniWindow.setAlwaysOnTop(!!miniWindow._gvPin,'floating');}catch{}   // above the Windows taskbar only while in full screen; otherwise it is a normal window
    return on;
  });
  const open = folder => {
    const others = BrowserWindow.getAllWindows().length;
    const saved = winState.remember && sane(winState.bounds) ? homeBounds(winState.bounds,winState.maximized?winState.area:undefined) : undefined;
    const base = saved ? {...saved,x:saved.x+30*others,y:saved.y+30*others} : DEFAULT_SIZE;
    const win = new BrowserWindow({...visibleBounds(base),minWidth:MIN_SIZE.width,minHeight:MIN_SIZE.height,backgroundColor:'#111519',icon:join(__dirname,'build','icon.png'),
      webPreferences:{preload:join(__dirname,'preload.cjs'),sandbox:true,contextIsolation:true}});
    if (saved && winState.maximized && !others) win.maximize();
    trackWindow(win);
    const id = win.webContents.id;
    const library = {target:undefined,generation:0,mediaIds:new Set()};
    libraries.set(id,library);
    if (folder){ library.target = folder; library.pendingFolder = folder; }
    win.on('closed',()=>{
      clearLibraryMedia(library);
      libraries.delete(id);
    });
    // the only window the page may open is the detached mini player (a real window: it can go to another screen and stays on top)
    win.webContents.setWindowOpenHandler(({frameName,features})=>/^gv-mini/.test(frameName)
      ?{action:'allow',overrideBrowserWindowOptions:{...(()=>{const f={};for(const part of String(features||'').split(',')){const [k,v]=part.split('=');if(k&&v!==undefined&&Number.isFinite(Number(v)))f[k.trim()]=Number(v);}return {width:f.width||640,height:f.height||520,...(f.left!==undefined?{x:f.left}:{}),...(f.top!==undefined?{y:f.top}:{})};})(),minWidth:440,minHeight:300,autoHideMenuBar:true,backgroundColor:'#0b0912',title:'GooseViewer',titleBarStyle:'hidden',titleBarOverlay:{color:'#14101f',symbolColor:'#ffffff',height:34},icon:join(__dirname,'build','icon.png')}}
      :{action:'deny'});
    // the detached player is a window of its own: its full screen is the window's (the page API does not work well in a popup)
    const miniWindows=new Set();minisOf.set(id,miniWindows);win.on('closed',()=>minisOf.delete(id));
    win.webContents.on('did-create-window',(child,details)=>{child._gvName=details&&details.frameName;miniWindows.add(child);child.webContents.on('will-navigate',event=>event.preventDefault());
      // in full screen the window covers the taskbar only while you are in it: click any other window and that one can go over it (unless it is pinned)
      child.on('blur',()=>{if(!child.isDestroyed()&&child.isFullScreen()&&!child._gvPin){try{child.setAlwaysOnTop(false);}catch{}}});
      child.on('focus',()=>{if(!child.isDestroyed()&&child.isFullScreen()){try{child.setAlwaysOnTop(true,'screen-saver');}catch{}}});child.on('closed',()=>miniWindows.delete(child));});
    // "always on top" is the user's choice, window by window (off by default: other windows can go over it)
    win.webContents.on('will-navigate',event=>event.preventDefault());
    win.loadFile(join(__dirname,'index.html'));
  };
  open(folderFromArgs(process.argv));
  app.on('second-instance',(event,argv,cwd)=>open(folderFromArgs(argv,cwd)));
  app.on('activate',()=>{if (!BrowserWindow.getAllWindows().length) open();});
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin') app.quit();});



