const $ = id => document.getElementById(id);
const words = {
 es:['Carpeta de destino','Buscar en subcarpetas','Individual','Mosaico','Repetir lista','Miniaturas animadas','Buscar archivos','Elige una carpeta','Arrastra un vídeo aquí','No se pudo reproducir','Limpiar carpeta','Restablecer app','Incluir imágenes','Se restablecerán las preferencias (skin, diseño, volumen, idioma…) y se limpiará la caché. Tus archivos no se tocan.','Pantalla completa','Cancelar','Biblioteca','Nombre','Más recientes','Más antiguos','Mayor tamaño','Menor tamaño','Todo tamaño','Toda fecha','Todo tipo','Videos','Al azar','Volver arriba','Barajar grilla','← Volver','Tipo → mayor tamaño','Tipo → menor tamaño','Mayor tamaño → tipo','Menor tamaño → tipo','Tipo → fecha','Seleccionar','Seleccionar todo','Quitar selección','¿Enviar a la papelera?','Se moverán','Enviar a papelera','Volumen maestro','Mostrar en carpeta','Girar 90°','Repetir video','Reproducir o pausar','Silenciar o activar audio','Posición','Volumen del reproductor','archivos','Escaneando…','Skins','Ocultar panel','Mostrar panel','Configuración','Diseño de la app','Elige cómo se organizan la biblioteca y el mosaico. Se guarda para la próxima vez.','Cerrar','Velocidad de reproducción','Velocidad normal (1×)','Zoom del video','Restablecer zoom','Rueda: zoom · Arrastrar, minimapa o flechas: mover · Doble clic: alternar · + − 0','¿Estás seguro?','Sí, restablecer','Abrir en individual','Añadir al mosaico','Quitar de este espacio','Cambiar por otro al azar','Copiar nombre','Copiar ruta','Diseño del mosaico','Copiado','Añadido al mosaico','Información del video','Marca lo que quieres ver discretamente en el pie del video. Todo está apagado por defecto.','Nombre','Fecha','Tamaño','Formato','Resolución','Duración','Bitrate','Carpeta','Ventana','Recordar tamaño y posición de la ventana','Al reabrir, la ventana vuelve a donde y como la dejaste. Si esa pantalla ya no está, aparece siempre visible.','Atajos de teclado','Funcionan en el reproductor individual. En mosaico: N / P cambian los videos y M silencia todo.','Reproducir / pausar','Retroceder / avanzar 5 s (Shift: 10 s)','Retroceder / avanzar 10 s','Subir / bajar volumen','Video siguiente','Video anterior','Saltar al 10 % … 90 %','Inicio / final','Fotograma anterior / siguiente (en pausa)','Velocidad − / +','Velocidad normal','Zoom + / −','Zoom normal','Con zoom: las flechas mueven la imagen','Cerrar panel o menú','Mostrar este mapa de atajos','Mostrar / ocultar el panel de biblioteca','seleccionados','¿Enviar este archivo a la papelera?','Enviar a papelera','Archivo movido a la papelera','Ir a Biblioteca','Ir a Individual','Ir a Mosaico','Ir a','Cambiar este video por otro al azar','Cambiar todo al azar','Zoom de la app + / −','Zoom de la app automático','Apariencia e idioma','Los cambios se aplican al instante y se guardan para la próxima vez.','Idioma'],
 en:['Target folder','Include subfolders','Single','Mosaic','Loop playlist','Animated thumbnails','Search files','Choose a folder','Drag a video here','Could not play','Clear folder','Reset app','Include images','Preferences (skin, layout, volume, language…) will be reset and the cache cleared. Your files are not touched.','Fullscreen','Cancel','Library','Name','Newest','Oldest','Largest','Smallest','Any size','Any date','Any type','Videos','Shuffle','Back to top','Shuffle grid','← Back','Type → largest','Type → smallest','Largest → type','Smallest → type','Type → date','Select','Select all','Clear selection','Move to Recycle Bin?','These files will be moved:','Move to Recycle Bin','Master volume','Show in folder','Rotate 90°','Repeat video','Play or pause','Mute or unmute','Position','Player volume','files','Scanning…','Skins','Hide panel','Show panel','Settings','App layout','Choose how the library and the mosaic are arranged. It is remembered next time.','Close','Playback speed','Normal speed (1×)','Video zoom','Reset zoom','Wheel: zoom · Drag, mini-map or arrow keys: move · Double-click: toggle · + − 0','Are you sure?','Yes, reset','Open in single view','Add to mosaic','Remove from this slot','Swap for a random one','Copy name','Copy path','Mosaic layout','Copied','Added to mosaic','Video information','Tick what you want to see discreetly in the video footer. Everything is off by default.','Name','Date','Size','Format','Resolution','Duration','Bitrate','Folder','Window','Remember window size and position','On reopening, the window returns where and how you left it. If that screen is gone, it always appears on a visible one.','Keyboard shortcuts','They work in the single player. In mosaic: N / P change the videos and M mutes everything.','Play / pause','Back / forward 5 s (Shift: 10 s)','Back / forward 10 s','Volume up / down','Next video','Previous video','Jump to 10 % … 90 %','Start / end','Previous / next frame (when paused)','Speed − / +','Normal speed','Zoom + / −','Normal zoom','When zoomed: arrows pan the image','Close panel or menu','Show this shortcut map','Show / hide the library panel','selected','Move this file to the recycle bin?','Move to Recycle Bin','File moved to Recycle Bin','Go to Library','Go to Single','Go to Mosaic','Go to','Swap this video for another at random','Reroll everything','App zoom + / −','Automatic app zoom','Appearance and language','Changes apply right away and are remembered next time.','Language'],
 pt:['Pasta de destino','Incluir subpastas','Individual','Mosaico','Repetir lista','Miniaturas animadas','Buscar arquivos','Escolha uma pasta','Arraste um vídeo aqui','Não foi possível reproduzir','Limpar pasta','Redefinir app','Incluir imagens','As preferências (skin, layout, volume, idioma…) serão redefinidas e o cache limpo. Seus arquivos não são alterados.','Tela cheia','Cancelar','Biblioteca','Nome','Mais recentes','Mais antigos','Maior tamanho','Menor tamanho','Qualquer tamanho','Qualquer data','Qualquer tipo','Vídeos','Aleatório','Voltar ao topo','Embaralhar grade','← Voltar','Tipo → maior tamanho','Tipo → menor tamanho','Maior tamanho → tipo','Menor tamanho → tipo','Tipo → data','Selecionar','Selecionar tudo','Limpar seleção','Mover para a lixeira?','Estes arquivos serão movidos:','Mover para lixeira','Volume mestre','Mostrar na pasta','Girar 90°','Repetir vídeo','Reproduzir ou pausar','Ativar ou silenciar áudio','Posição','Volume do player','arquivos','Escaneando…','Skins','Ocultar painel','Mostrar painel','Configurações','Layout do app','Escolha como a biblioteca e o mosaico são organizados. Fica salvo para a próxima vez.','Fechar','Velocidade de reprodução','Velocidade normal (1×)','Zoom do vídeo','Redefinir zoom','Roda: zoom · Arrastar, minimapa ou setas: mover · Clique duplo: alternar · + − 0','Tem certeza?','Sim, redefinir','Abrir no individual','Adicionar ao mosaico','Remover deste espaço','Trocar por outro aleatório','Copiar nome','Copiar caminho','Layout do mosaico','Copiado','Adicionado ao mosaico','Informações do vídeo','Marque o que deseja ver discretamente no rodapé do vídeo. Tudo vem desligado por padrão.','Nome','Data','Tamanho','Formato','Resolução','Duração','Bitrate','Pasta','Janela','Lembrar tamanho e posição da janela','Ao reabrir, a janela volta onde e como você a deixou. Se essa tela não existir mais, ela aparece sempre visível.','Atalhos de teclado','Funcionam no player individual. No mosaico: N / P trocam os vídeos e M silencia tudo.','Reproduzir / pausar','Voltar / avançar 5 s (Shift: 10 s)','Voltar / avançar 10 s','Aumentar / diminuir volume','Próximo vídeo','Vídeo anterior','Pular para 10 % … 90 %','Início / fim','Quadro anterior / seguinte (em pausa)','Velocidade − / +','Velocidade normal','Zoom + / −','Zoom normal','Com zoom: as setas movem a imagem','Fechar painel ou menu','Mostrar este mapa de atalhos','Mostrar / ocultar o painel da biblioteca','selecionados','Mover este arquivo para a lixeira?','Mover para a lixeira','Arquivo movido para a lixeira','Ir para Biblioteca','Ir para Individual','Ir para Mosaico','Ir para','Trocar este vídeo por outro ao acaso','Sortear tudo de novo','Zoom do app + / −','Zoom automático do app','Aparência e idioma','As mudanças são aplicadas na hora e ficam salvas para a próxima vez.','Idioma']
};
const keys=['folder','nested','single','mosaic','loop','preview','search','empty','drop','error','clear','reset','images','confirm','fullscreen','cancel','browse','name','new','old','large','small','size','date','type','videos','dice','top','shuffleGrid','back','typeLarge','typeSmall','largeType','smallType','typeNew','select','selectAll','deleteSelected','deleteTitle','deleteMessage','delete','master','reveal','rotate','repeatVideo','play','mute','position','volume','files','scanning','skins','hidePanel','showPanel','settings','layoutTitle','layoutHint','close','speed','speedReset','zoom','zoomReset','zoomHint','sure','resetYes','ctxOpen','ctxAdd','ctxRemove','ctxSwap','ctxCopyName','ctxCopyPath','mosaicLayout','copied','added','info','infoHint','fName','fDate','fSize','fFormat','fRes','fDur','fBitrate','fPath','windowTitle','rememberWin','rememberWinHint','hkTitle','hkHint','hkPlay','hkSeek5','hkSeek10','hkVol','hkNext','hkPrev','hkPct','hkEnds','hkFrame','hkSpeed','hkSpeedReset','hkZoom','hkZoomReset','hkPan','hkClose','hkMap','hkPanel','selectedItems','trashConfirm','trashOne','trashSuccess','hkGoLibrary','hkGoSingle','hkGoMosaic','hkGoMode','hkRerollOne','hkRerollAll','hkAppZoom','hkAppZoomReset','lookTitle','lookHint','langLabel'];
const t = key => words[$('language').value][keys.indexOf(key)];
const ICONS={
 play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
 pause:'<rect x="6" y="4.5" width="4" height="15" rx="1.2" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1.2" fill="currentColor"/>',
 volume:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9.5 9.5 0 0 1 0 13"/>',
 mute:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
 repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
 rotate:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
 folder:'<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
 dice:'<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.2" cy="8.2" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.8" cy="8.2" r="1.3" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="8.2" cy="15.8" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.8" cy="15.8" r="1.3" fill="currentColor" stroke="none"/>',
 expand:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
 shrink:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',
 zoomOut:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/>',
 zoomIn:'<circle cx="10.5" cy="10.5" r="6.6" fill="currentColor" fill-opacity=".16"/><path d="m20.2 20.2-4.9-4.9" stroke-width="2.6"/><path d="M10.5 7.6v5.8M7.6 10.5h5.8" stroke-width="2"/>',
 open:'<path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
 skip:'<path d="M5 5v14l10-7z" fill="currentColor"/><path d="M19 5v14" stroke-width="2.6"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7"/>',
 photo:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.6"/><path d="m21 15-5-5L5 21"/>',
 gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
 detach:'<rect x="3" y="4" width="13" height="10" rx="2"/><rect x="10" y="11" width="11" height="9" rx="2" fill="currentColor" fill-opacity=".22"/>',
 close:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
 trash:'<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/>',
 updown:'<path d="M12 5v14M7 15l5 5 5-5M7 9l5-5 5 5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r=".7" fill="currentColor"/>',
 up:'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
 plus:'<path d="M12 5v14"/><path d="M5 12h14"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'
};
function icon(name,size=18){
  return '<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICONS[name]+'</svg>';
}
function setIcon(el,name,size){
  const key=name+(size||'');
  if(el.dataset.shown===key)return;
  el.dataset.shown=key;el.innerHTML=icon(name,size);
}
for(const el of document.querySelectorAll('[data-icon]'))setIcon(el,el.dataset.icon);
const skins=[['neon',['Neón','Neon','Neon']],['electric',['Azul eléctrico','Electric blue','Azul elétrico']],['midnight',['Medianoche','Midnight','Meia-noite']],['code',['Código','Code','Código']],['dark',['Oscuro','Dark','Escuro']],['teal',['Turquesa','Teal','Turquesa']],['gold',['Dorado','Gold','Dourado']],['light',['Claro','Light','Claro']],['reddit',['Reddit','Reddit','Reddit']]];
let skin=skins.some(item=>item[0]===localStorage.skin)?localStorage.skin:'neon';
document.documentElement.dataset.skin=skin;
function setSkin(id){
  skin=id;document.documentElement.dataset.skin=id;localStorage.skin=id;buildSkinMenu();
  for(const w of (typeof miniWins!=='undefined'?miniWins:[]))if(w.os&&!w.os.closed)w.os.document.documentElement.dataset.skin=id;   // detached windows wear it too
}
// a group of cards of which one is chosen: arrows move between them; repainting keeps the focus where it was
function paintChoices(grid,items){
  const at=[...grid.children].indexOf(document.activeElement);
  grid.replaceChildren(...items);
  const chosen=Math.max(0,items.findIndex(item=>item.getAttribute('aria-checked')==='true'));
  items.forEach((item,i)=>{item.tabIndex=i===chosen?0:-1;});
  if(at>=0&&items[at])items[at].focus({preventScroll:true});
  grid.onkeydown=event=>{
    const step=event.key==='ArrowRight'||event.key==='ArrowDown'?1:event.key==='ArrowLeft'||event.key==='ArrowUp'?-1:0;
    if(!step)return;
    event.preventDefault();event.stopPropagation();
    const all=[...grid.children],next=(all.indexOf(document.activeElement)+step+all.length)%all.length;
    all[next].focus();all[next].click();
  };
}
function buildSkinMenu(){
  const column=Math.max(0,['es','en','pt'].indexOf($('language').value));
  $('skinGrid').setAttribute('aria-label',t('skins'));
  paintChoices($('skinGrid'),skins.map(([id,names])=>{
    const item=document.createElement('button');
    item.type='button';item.className='skin-card';item.setAttribute('role','radio');item.setAttribute('aria-checked',id===skin);
    // a tiny window of the app: data-skin gives it the real colours of that skin
    item.innerHTML='<span class="skin-prev" data-skin="'+id+'" aria-hidden="true"><i class="sp-bar"><b></b><u></u><u></u></i><i class="sp-stage"><b></b></i><i class="sp-side"><u></u><u></u><u></u></i></span><span class="skin-name"><span></span><i class="tick" aria-hidden="true">✓</i></span>';
    item.querySelector('.skin-name span').textContent=names[column];
    item.onclick=()=>setSkin(id);
    return item;
  }));
}
let entries=[], slots=[], index=0, mosaic=false, browsing=true;
// The label shows zoom relative to a comfortable base: shown 100 % is the old 120 % (internal value).
const ZOOM_BASE=1.2;
const autoZoom=()=>innerWidth>=3400?200:innerWidth>=2300?150:120;
let zoom=localStorage.zoomSet?Number(localStorage.zoom)||autoZoom():autoZoom();
const resolutionScale=()=>Math.max(1,Math.min(2.4,innerWidth/1600));

function source(entry){return 'goose://'+entry.id+'/media';}
// A card whose video the browser cannot decode (DVD .VOB, Blu-ray .m2ts...) would stay black: it shows a frame ffmpeg grabs instead
document.addEventListener('error',event=>{
  const v=event.target;
  if(!v||v.tagName!=='VIDEO'||v.poster)return;
  const m=/^goose:\/\/([^/]+)\/media/.exec(v.getAttribute('src')||'');
  if(m&&v.preload!=='auto'&&!v.controls)v.poster='goose://'+m[1]+'/frame';
},true);
// Photos and GIFs: wheel = zoom toward the pointer (1x-8x), drag to pan while zoomed. Used by the Masonry viewer and Individual.
const photoZooms=new Map();   // id -> {z,nx,ny}: the zoom of a photo follows it between the Masonry viewer and Individual (pan stored as a fraction of the picture)
function attachPhotoZoom(host,img,entry){
  const v={z:1,x:0,y:0};
  img.draggable=false;img.style.transformOrigin='50% 50%';
  // how much of the picture's real size is on screen (100 % = one picture pixel per screen pixel): the number rises as you zoom in
  const badge=document.createElement('div');badge.className='photo-pct';badge.setAttribute('aria-hidden','true');
  badge.innerHTML='<b></b><i>%</i><em>1:1</em>';host.append(badge);
  const num=badge.firstChild;let shown=0,goal=0,pctRaf=0,hideT=0;
  const pctNow=()=>{const nw=img.naturalWidth||img.videoWidth||0,nh=img.naturalHeight||img.videoHeight||0;if(!nw||!nh||!img.clientWidth)return 0;return Math.min(img.clientWidth/nw,img.clientHeight/nh)*v.z*100;};
  const tick=()=>{pctRaf=0;shown+=(goal-shown)*.35;if(Math.abs(goal-shown)<.5)shown=goal;num.textContent=Math.round(shown);if(shown!==goal)pctRaf=requestAnimationFrame(tick);};
  const showPct=(flash)=>{
    const p=pctNow();if(!p)return;
    goal=p;if(!pctRaf)pctRaf=requestAnimationFrame(tick);
    badge.classList.toggle('exact',Math.abs(p-100)<1.5);
    badge.classList.add('on');clearTimeout(hideT);
    if(v.z<=1.001||flash)hideT=setTimeout(()=>badge.classList.remove('on'),v.z>1.001?1600:1100);
  };
  const first=()=>requestAnimationFrame(()=>showPct(true));   // opening a picture shows, for a moment, how much of it fits
  if(img.complete&&img.naturalWidth)first();else img.addEventListener('load',first,{once:true});
  const paint=()=>{
    img.style.transform=v.z>1.001?'translate('+v.x+'px,'+v.y+'px) scale('+v.z+')':'';host.classList.toggle('photo-zoomed',v.z>1.001);
    showPct(false);
    if(entry){if(v.z>1.001&&img.clientWidth&&img.clientHeight)photoZooms.set(entry.id,{z:v.z,nx:v.x/img.clientWidth,ny:v.y/img.clientHeight});else if(v.z<=1.001)photoZooms.delete(entry.id);}
  };
  const clamp=()=>{const mx=Math.max(0,(v.z-1)*img.clientWidth/2),my=Math.max(0,(v.z-1)*img.clientHeight/2);v.x=Math.max(-mx,Math.min(mx,v.x));v.y=Math.max(-my,Math.min(my,v.y));};
  const reset=()=>{v.z=1;v.x=0;v.y=0;paint();};
  host.addEventListener('wheel',event=>{
    if(event.target.closest('button,.player-pop,.x-lb-fit,.ctxmenu'))return;
    event.preventDefault();
    const r=img.getBoundingClientRect();
    const cx=r.left+r.width/2-v.x,cy=r.top+r.height/2-v.y;
    const ax=event.clientX-cx,ay=event.clientY-cy;
    const z=Math.max(1,Math.min(8,Math.round(v.z*Math.exp(-event.deltaY*.0018)*100)/100));
    const k=z/v.z;
    v.x=ax-(ax-v.x)*k;v.y=ay-(ay-v.y)*k;v.z=z;
    if(z<=1.001){v.z=1;v.x=0;v.y=0;}else clamp();
    paint();
  },{passive:false});
  let drag=null;
  img.addEventListener('pointerdown',event=>{if(event.button!==0||v.z<=1.001)return;drag={id:event.pointerId,x:event.clientX,y:event.clientY};try{img.setPointerCapture(event.pointerId);}catch{}host.classList.add('photo-panning');event.preventDefault();});
  img.addEventListener('pointermove',event=>{if(!drag||event.pointerId!==drag.id)return;v.x+=event.clientX-drag.x;v.y+=event.clientY-drag.y;drag.x=event.clientX;drag.y=event.clientY;clamp();paint();});
  const end=()=>{drag=null;host.classList.remove('photo-panning');};
  img.addEventListener('pointerup',end);img.addEventListener('pointercancel',end);
  img.ondblclick=event=>{if(v.z>1.001){event.stopPropagation();reset();}};
  img._zoomReset=reset;
  const saved=entry&&photoZooms.get(entry.id);
  if(saved){
    const restore=()=>{if(!img.clientWidth)return requestAnimationFrame(restore);v.z=saved.z;v.x=saved.nx*img.clientWidth;v.y=saved.ny*img.clientHeight;clamp();paint();};
    if(img.complete&&img.naturalWidth)requestAnimationFrame(restore);else img.addEventListener('load',()=>requestAnimationFrame(restore),{once:true});
  }
}
function makeMedia(entry, preview=false){
  const el=document.createElement(entry.gif||entry.photo?'img':'video');
  if(!preview&&!entry.gif&&!entry.photo)el.crossOrigin='anonymous';
  el.src=preview&&entry.photo?'goose://'+entry.id+'/thumb':source(entry);
  if(entry.gif||entry.photo) return el;
  el.muted=preview||mosaic;
  if(!preview&&!mosaic){el._solo=true;el._entry=entry;}   // a single-video player: its progress is remembered when it goes away
  el.playsInline=true;
  el.preload=preview?'none':'metadata';
  el.loop=mosaic||preview;
  el.controls=!preview;
  el.autoplay=!preview;
  if(!preview&&mosaic) el.addEventListener('error',()=>{
    if(!el.dataset.convert){el.dataset.convert='1';el.src='goose://'+entry.id+'/convert';}
    else el.closest('.tile').querySelector('.caption').append(' · '+t('error'));
  });
  return el;
}
function advance(step,manual=true){
  if(browsing||!entries.length)return;
  let ordered=filteredEntries().map(match=>match.entry);
  // the mosaic holds videos only (as when it is filled or re-rolled); GIFs and photos come in only if the folder has no videos
  if(mosaic){const videos=ordered.filter(entry=>!entry.gif&&!entry.photo);if(videos.length)ordered=videos;}
  if(!ordered.length)return;
  const current=ordered.indexOf(mosaic?slots[0]:entries[index]);
  const next=current<0?(step>0?0:ordered.length-1):current+step;
  if(!manual&&!$('loop').checked&&next>=ordered.length)return;
  const start=(next+ordered.length)%ordered.length;
  index=entries.indexOf(ordered[start]);
  if(mosaic)slots=ordered.slice(start,start+Number($('count').value));
  render();
}

let audio,masterGain,compressor,limiter;
let playerVolume=(v=>Number.isFinite(v)?Math.max(0,Math.min(1.25,v)):1)(Number(localStorage.playerVolume??1));   // a damaged saved value falls back to 100 %, not to silence   // 0 to 125 %: above 100 % the sound is boosted through the audio graph (video.volume itself stops at 1)
let playerMuted=localStorage.playerMuted==='true';
let repeatVideo=localStorage.repeatVideo==='true';
const rotations=new Map();
const zooms=new Map();
let playerSpeed=1;
// How much decoding a preview costs (a 4K clip is several times a small one): previews share a budget instead of all playing at once
const xPreviewCost=v=>{const w=v.videoWidth||0;return w>=3000?5:w>=1900?2:1;};
const X_PREVIEW_BUDGET=8;
let playerKeys=null;
function showHotkeys(){
  window.focus();
  $('settings').click();
  setTimeout(()=>$('hotkeysTitle').scrollIntoView({block:'start'}),60);
}
// Space on a focused button would also "click" it on key-up: swallow that while the player owns the keyboard.
document.addEventListener('keyup',event=>{if(playerKeys&&event.code==='Space'&&event.target.tagName==='BUTTON')event.preventDefault();});
let releasePlayer=()=>{};
if(localStorage.masterVolumeScale!=='10'){
  const oldMaster=Number(localStorage.masterVolume);
  localStorage.masterVolume=Number.isFinite(oldMaster)?String(Math.min(12.5,oldMaster*10)):'10';
  localStorage.masterVolumeScale='10';
}
$('master').value=localStorage.masterVolume??'10';
let masterMuted=localStorage.masterMuted==='true';
const masterLevel=()=>masterMuted?0:Number($('master').value)/10;
function paintMaster(){
  const value=Number($('master').value),shown=masterMuted?0:value;
  $('master').style.setProperty('--fill',(value/12.5*100)+'%');   // the slider runs 0 - 12.5 (0 - 125 %)
  $('masterPct').textContent=Math.round(shown*10)+'%';
  $('masterLabel').classList.toggle('muted',masterMuted||value===0);
  $('masterMute').innerHTML=icon(masterMuted||value===0?'mute':'volume',18);
  $('masterMute').setAttribute('aria-pressed',masterMuted);
  $('masterMute').title=$('masterMute').ariaLabel=t('mute');
  $('master').ariaLabel=t('master');
  $('masterLabel').title=$('master').title=t('master')+': '+Math.round(shown*10)+'%';   // tells it apart from the player's own volume
  if(masterGain)masterGain.gain.value=masterLevel();
}
$('master').ondblclick=()=>{$('master').value='10';$('master').oninput();};   // double click: back to 100 %
$('master').oninput=()=>{
  localStorage.masterVolume=$('master').value;
  if(masterMuted&&Number($('master').value)>0){masterMuted=false;localStorage.masterMuted='false';}
  paintMaster();
};
$('masterMute').onclick=()=>{
  if(!masterMuted&&Number($('master').value)===0){$('master').value='10';localStorage.masterVolume='10';}
  else{masterMuted=!masterMuted;localStorage.masterMuted=String(masterMuted);}
  paintMaster();
};

function audioFor(video){
  if(!audio){
    audio=new AudioContext();
    compressor=audio.createDynamicsCompressor();
    compressor.threshold.value=-22;
    compressor.ratio.value=4;
    masterGain=audio.createGain();
    masterGain.gain.value=masterLevel();
    limiter=audio.createDynamicsCompressor();   // a fast brick-wall at the end so the boost never clips
    limiter.threshold.value=-2;limiter.knee.value=0;limiter.ratio.value=20;limiter.attack.value=.003;limiter.release.value=.12;
    compressor.connect(masterGain).connect(limiter).connect(audio.destination);
  }
  const node=audio.createMediaElementSource(video);
  const boost=audio.createGain();
  node.connect(boost).connect(compressor);
  audio.resume().catch(()=>{});
  const off=()=>{node.disconnect();boost.disconnect();};
  off.boost=gain=>{boost.gain.value=gain;};
  return off;
}

const CONTROL_KEYS={play:'Space',mute:'M',rotate:'O',repeatVideo:'T',ctxSwap:'R',fullscreen:'F',info:'I',speed:'[  ]',zoom:'+  −'};   // shown in the tooltip, next to the name
function control(tag,label,text){
  const el=document.createElement(tag);
  el.title=t(label)+(CONTROL_KEYS[label]?'  ('+CONTROL_KEYS[label]+')':'');
  el.setAttribute('aria-label',t(label));
  if(text)el.textContent=text;
  return el;
}

const fmt=n=>String(+Number(n).toFixed(2));
const playerKeyActions={Space:'playPause',KeyK:'playPause',MediaPlayPause:'playPause',KeyJ:'back10',KeyL:'fwd10',KeyM:'mute',KeyN:'next',PageDown:'next',MediaTrackNext:'next',KeyP:'prev',PageUp:'prev',MediaTrackPrevious:'prev',Home:'toStart',End:'toEnd',Comma:'framePrev',Period:'frameNext',KeyR:'dice',KeyO:'rotate',KeyT:'loop',KeyH:'help',BracketLeft:'slower',BracketRight:'faster',Backslash:'resetSpeed',Equal:'zoomIn',NumpadAdd:'zoomIn',Minus:'zoomOut',NumpadSubtract:'zoomOut',Digit0:'resetZoom',Numpad0:'resetZoom',KeyF:'fullscreen',KeyI:'info'};
// a card dropped on the player area (Individual, Carousel, Feed...) plays there; Masonry cards and Mosaic tiles take drops on their own
{
  const st=$('stage');
  const droppable=event=>!mosaic&&!browsing&&extraMode!=='masonry'&&extraMode!=='wall'&&xDragHas(event)&&!event.target.closest?.('.x-strip');
  st.addEventListener('dragover',event=>{if(droppable(event)){event.preventDefault();event.dataTransfer.dropEffect='copy';st.classList.add('stage-drop');}});
  st.addEventListener('dragleave',event=>{if(!event.relatedTarget||!st.contains(event.relatedTarget))st.classList.remove('stage-drop');});
  st.addEventListener('drop',event=>{
    st.classList.remove('stage-drop');
    if(!droppable(event))return;
    const d=xDragText(event);if(!d.startsWith('entry:'))return;
    const e=entries.find(x=>x.id===d.slice(6));if(!e)return;
    event.preventDefault();event.stopPropagation();
    index=entries.indexOf(e);render();
    try{markCurrent();}catch{}
  });
}
// Alt+1 Library, Alt+2 Single, Alt+3 Mosaic, Alt+4 Masonry
document.addEventListener('keydown',event=>{
  if(!event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.repeat)return;
  const digit=(event.code.match(/^(?:Digit|Numpad)(\d)$/)||[])[1];
  if(digit===undefined)return;
  const go=digit==='1'?'library':digit==='2'?'single':digit==='3'?'mosaic':(typeof MODES!=='undefined'&&MODES[X_MODE_KEYS.indexOf(digit)]||{}).id;
  if(!go)return;
  if($('settingsDialog').open||$('resetDialog').open||$('mosaicLayoutDialog').open||$('deleteDialog').open||$('trashCurrentDialog').open)return;
  event.preventDefault();event.stopPropagation();
  if(go==='library'){if(!browsing)$('browse').click();}
  else if(go==='single'){if(browsing||mosaic||extraMode)$('single').click();}
  else if(go==='mosaic'){if(browsing||!mosaic)$('mosaic').click();}
  else if(browsing||mosaic||extraMode!==go)setMode(go);
},true);
document.addEventListener('keydown',event=>{
  if(event.ctrlKey||event.metaKey||event.altKey||event.defaultPrevented)return;
  const target=event.target,tag=target.tagName;
  const typing=(tag==='INPUT'&&target.type!=='range')||tag==='SELECT'||tag==='TEXTAREA'||target.isContentEditable;
  const dialogOpen=$('settingsDialog').open||$('resetDialog').open||$('mosaicLayoutDialog').open||$('deleteDialog').open||$('trashCurrentDialog').open;
  if(event.code==='KeyB'&&!typing&&!dialogOpen&&!browsing&&!event.repeat){event.preventDefault();toggleAside();return;}
  const miniEl=target.closest&&target.closest('.mini-win'),miniOwner=miniEl&&[...miniWins].find(w=>w.el===miniEl),keys=miniOwner?miniOwner.keys:playerKeys;   // a detached player in the page answers to its own keys
  if(!keys){
    if(typing||dialogOpen||browsing)return;
    if(event.key==='?'||event.code==='KeyH'){event.preventDefault();showHotkeys();return;}
    if(!mosaic&&!extraMode){   // a photo or GIF in Individual has no video player: the same keys still move through the library
      const other=()=>{const list=filteredEntries().map(m=>m.entry).filter(e=>e!==entries[index]);if(list.length){index=entries.indexOf(list[Math.floor(Math.random()*list.length)]);render();try{markCurrent();}catch{}}};
      const step={ArrowRight:()=>advance(1),KeyN:()=>advance(1),PageDown:()=>advance(1),ArrowLeft:()=>advance(-1),KeyP:()=>advance(-1),PageUp:()=>advance(-1),KeyR:()=>event.shiftKey?$('dice').click():other(),KeyF:()=>xPlayerFullscreen()}[event.code];
      if(step&&!event.repeat){event.preventDefault();step();}
      return;
    }
    if(!mosaic)return;
    const mosaicAction={KeyR:()=>{
      // R: the card under the mouse is swapped for another; Shift+R (or no card under the mouse): the whole mosaic
      const over=!event.shiftKey&&[...document.querySelectorAll('#stage .tile-dice')].find(b=>b.parentElement.matches(':hover'));
      if(over){over.click();return;}
      const b=$('mosaicDice');if(b&&!b.hidden&&!b.disabled)b.click();},KeyN:()=>advance(1),PageDown:()=>advance(1),MediaTrackNext:()=>advance(1),KeyP:()=>advance(-1),PageUp:()=>advance(-1),MediaTrackPrevious:()=>advance(-1),KeyM:()=>$('masterMute').click()}[event.code];
    if(mosaicAction&&!event.repeat){event.preventDefault();mosaicAction();}
    return;
  }
  if((tag==='INPUT'&&target.type!=='range')||tag==='SELECT'||tag==='TEXTAREA'||$('settingsDialog').open||$('resetDialog').open||$('mosaicLayoutDialog').open)return;
  runPlayerKey(event,keys,tag);
});
// + − [ ] \ go by what the key types, not by where it sits on a US keyboard (on a Latin American one "+" sits where the US has "]")
const playerSymbols={'+':'zoomIn','-':'zoomOut','−':'zoomOut','[':'slower','{':'slower',']':'faster','}':'faster','\\':'resetSpeed','|':'resetSpeed'};
function playerActionFor(event){
  const key=event.key,code=event.code;
  if(playerSymbols[key])return playerSymbols[key];
  // the position only counts for the US "=" and "_" keys and for alphabets without these signs (Cyrillic, Greek...)
  if(/^(Equal|Minus|Bracket(Left|Right)|Backslash)$/.test(code)&&!(code==='Equal'&&key==='=')&&!(code==='Minus'&&key==='_')&&(key==='Dead'||key.length===1&&key.charCodeAt(0)<0x250))return null;
  return playerKeyActions[code];
}
function runPlayerKey(event,keys,tag){
  if(event.key==='Escape'){if(keys.escape())event.preventDefault();return;}
  if(event.key==='?'){event.preventDefault();showHotkeys();return;}
  if(event.code.startsWith('Arrow')&&tag!=='SELECT'){
    if(keys.zoomed()){
      const step=event.shiftKey?240:90;
      keys.pan(event.code==='ArrowLeft'?step:event.code==='ArrowRight'?-step:0,event.code==='ArrowUp'?step:event.code==='ArrowDown'?-step:0);
    }else if(event.code==='ArrowLeft'||event.code==='ArrowRight')keys.seekBy((event.code==='ArrowLeft'?-1:1)*(event.shiftKey?10:5));
    else keys.volumeBy(event.code==='ArrowUp'?.05:-.05);
    event.preventDefault();return;
  }
  const digit=!playerSymbols[event.key]&&/^(?:Digit|Numpad)([1-9])$/.exec(event.code);
  if(digit){event.preventDefault();keys.seekPct(Number(digit[1])/10);return;}
  if(event.code==='KeyR'&&event.shiftKey){event.preventDefault();if(!event.repeat)$('dice').click();return;}   // Shift+R: reroll everything
  const action=playerActionFor(event);
  if(!action||typeof keys[action]!=='function')return;
  if(event.repeat&&!['framePrev','frameNext','slower','faster','zoomIn','zoomOut','back10','fwd10'].includes(action)){event.preventDefault();return;}
  event.preventDefault();keys[action]();
}
function individualPlayer(video,entry,tile,opts={}){
  const doc=tile.ownerDocument;   // the detached player lives in a window of its own: its full screen, clicks and listeners belong to that document
  video.controls=false;
  video.volume=Math.min(1,playerVolume);
  let level=playerVolume;   // 0 - 1.25: the part above 1 is gain
  video.muted=playerMuted;
  video.loop=repeatVideo;
  video.defaultPlaybackRate=video.playbackRate=playerSpeed;
  const disconnect=audioFor(video);
  disconnect.boost(Math.max(1,level));
  const viewport=document.createElement('div');
  viewport.className='video-viewport';
  viewport.append(video);
  tile.append(viewport);
  const bar=document.createElement('div');
  bar.className='player-controls';
  const play=control('button','play');
  const mute=control('button','mute');
  const rotate=control('button','rotate');setIcon(rotate,'rotate',16);
  const repeat=control('button','repeatVideo');setIcon(repeat,'repeat',16);
  const diceBtn=control('button','ctxSwap');diceBtn.classList.add('dice-btn');setIcon(diceBtn,'dice',16);
  diceBtn.onclick=()=>opts.dice?opts.dice():playerDice();
  const orientGroup=buildDiceOrient();
  const reveal=control('button','reveal');setIcon(reveal,'folder',16);
  const trash=control('button','trashOne');setIcon(trash,'trash',16);trash.classList.add('danger');
  const infoBtn=control('button','info');infoBtn.classList.add('info-btn');setIcon(infoBtn,'info',16);
  const fsBtn=control('button','fullscreen');fsBtn.classList.add('fs-btn');setIcon(fsBtn,'expand',16);
  const speedBtn=control('button','speed');speedBtn.classList.add('speed-btn');speedBtn.setAttribute('aria-haspopup','true');
  const speedReset=control('button','speedReset');speedReset.classList.add('reset-chip');speedReset.hidden=true;
  speedReset.innerHTML=icon('reset',14)+'<span>1×</span>';
  const zoomBtn=control('button','zoom');zoomBtn.classList.add('zoom-btn');zoomBtn.setAttribute('aria-haspopup','true');
  zoomBtn.innerHTML=icon('zoomIn',16)+'<span></span>';
  const zoomReset=control('button','zoomReset');zoomReset.classList.add('reset-chip','icon-only');zoomReset.hidden=true;
  zoomReset.innerHTML=icon('reset',14);
  trash.onclick=()=>{
    pendingTrashId=entry.id;
    const updateSummary=()=>{if($('trashCurrentDialog').open&&pendingTrashId===entry.id)renderTrashSummary($('trashCurrentMessage'),[entry],video);};
    renderTrashSummary($('trashCurrentMessage'),[entry],video);
    if(video.readyState<1)video.addEventListener('loadedmetadata',updateSummary,{once:true});
    $('trashCurrentDialog').returnValue='';$('trashCurrentDialog').showModal();
  };
  const stored=zooms.get(entry.id);
  let view=stored?{...stored}:{z:1,x:0,y:0};
  const position=control('input','position');
  const volume=control('input','volume');
  const volPct=document.createElement('output');volPct.className='vol-pct';volPct.setAttribute('aria-hidden','true');   // the volume as a number, next to the slider
  const time=document.createElement('output');
  position.type=volume.type='range';
  position.min=volume.min='0';
  position.step='.1';position.max='0';position.value='0';position.disabled=true;
  volume.step='.01';volume.max='1.25';volume.value=level;volume.classList.toggle('boost',level>1);
  function paintVol(){
    const muted=video.muted||level===0;
    volPct.textContent=(muted?0:Math.round(level*100))+'%';
    volPct.classList.toggle('boost',!muted&&level>1);volPct.classList.toggle('muted',muted);
    volume.style.setProperty('--fill',(muted?0:level/1.25*100)+'%');
    volume.title=volume.ariaLabel=t('volume')+': '+volPct.textContent;
  }
  function setLevel(v){
    level=Math.max(0,Math.min(1.25,Math.round(v*100)/100));
    video.volume=Math.min(1,level);disconnect.boost(Math.max(1,level));
    volume.value=level;volume.classList.toggle('boost',level>1);
    playerVolume=level;localStorage.playerVolume=level;
    paintVol();
  }
  paintVol();
  position.className='position';volume.className='volume';
  const tools=document.createElement('div');tools.className='player-tools';
  const grp=(cls,...items)=>{const g=document.createElement('span');g.className='pg '+cls;g.append(...items);return g;};   // related controls share a soft capsule
  const sep=document.createElement('i');sep.className='pg-sep';sep.setAttribute('aria-hidden','true');
  tools.append(grp('pg-view',speedBtn,speedReset,zoomBtn,zoomReset),grp('pg-vol',mute,volume,volPct),grp('pg-act',repeat,rotate,diceBtn),orientGroup,grp('pg-file',reveal,infoBtn),sep,trash,fsBtn);
  bar.append(play,position,time,tools);
  const pop=document.createElement('div');pop.className='player-pop';pop.hidden=true;
  viewport.append(pop);
  const infoLine=infoOverlay(entry,video);viewport.append(infoLine);
  const panel=infoPanel(entry,video);viewport.append(panel);
  infoBtn.onclick=()=>panel.toggle();
  const outsideInfo=event=>{if(!panel.hidden&&!panel.contains(event.target)&&!infoBtn.contains(event.target))panel.toggle(false);};
  doc.addEventListener('pointerdown',outsideInfo,true);
  const menu=document.createElement('button');
  menu.className='reveal-menu';menu.hidden=true;menu.textContent=t('reveal');
  viewport.append(menu);
  tile.append(bar);
  // the playing video can be taken with the hand and dropped on a detached player (it carries its progress)
  if(opts.drag!==false){
    let down=null;tile.addEventListener('pointerdown',e=>{down=e.target;},true);
    tile.draggable=true;
    tile.addEventListener('dragstart',event=>{
      if(event.target!==tile)return;
      if(!down||!down.closest||down.closest('input,button,select,textarea,.player-controls,.tile-progress,.player-pop,.ctl-fold,.info-panel')||(typeof keysObj!=='undefined'&&keysObj.zoomed&&keysObj.zoomed())){event.preventDefault();return;}
      xSaveProgress(entry,video);
      xDragOut(event,entry.id);   // the real file: it also goes out of the app
    });
  }
  // full screen: a small tab folds the controls away at once (and brings them back); it follows the skin colours
  {
    const fold=document.createElement('button');fold.type='button';fold.className='ctl-fold';
    const paintFold=()=>{
      const hidden=tile.classList.contains('ctl-hidden');
      fold.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(hidden?'m6 15 6-6 6 6':'m6 9 6 6 6-6')+'"/></svg>';
      fold.title=fold.ariaLabel=hidden?loaderText('Mostrar los controles','Show the controls','Mostrar os controles'):loaderText('Ocultar los controles','Hide the controls','Ocultar os controles');
      fold.setAttribute('aria-pressed',hidden);

    };
    fold.onclick=event=>{event.stopPropagation();tile.classList.toggle('ctl-hidden');paintFold();};
    for(const target of [doc,document])target.addEventListener('fullscreenchange',()=>{if(!target.fullscreenElement&&tile.classList.contains('ctl-hidden')){tile.classList.remove('ctl-hidden');paintFold();}});   // leaving full screen brings the controls back
    fold.ondblclick=event=>event.stopPropagation();fold.onkeydown=event=>event.stopPropagation();
    paintFold();tile.append(fold);
    // the tab sits right above the controls, whatever their height
    // measured from the top of whatever sits at the bottom (progress bar, controls, name strip), so it never rests on the progress line
    const measure=()=>{
      if(tile.classList.contains('ctl-hidden')||!bar.offsetHeight)return;
      const tb=tile.getBoundingClientRect().bottom;let top=tb;
      for(const el of tile.querySelectorAll(':scope .player-controls,:scope .tile-progress,:scope > .caption')){const r=el.getBoundingClientRect();if(r.height>0&&r.bottom>tb-200)top=Math.min(top,r.top);}
      tile.style.setProperty('--ctl-h',Math.round(tb-top)+'px');
    };
    if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(measure);ro.observe(bar);ro.observe(tile);}
    for(const ev of ['fullscreenchange','gv-pfull'])doc.addEventListener(ev,()=>requestAnimationFrame(measure));
    fold.addEventListener('pointerenter',measure);
  }
  let fallback=false,offset=0,total=null,closed=false,wanted=null;
  function duration(){return fallback?total:video.duration;}
  function clock(seconds){
    const value=Math.floor(seconds||0);
    return [Math.floor(value/60),String(value%60).padStart(2,'0')].join(':');
  }
  function refresh(){
    const length=duration();
    const elapsed=wanted??(offset+video.currentTime);
    position.disabled=!Number.isFinite(length)||length<=0;
    if(!position.disabled){position.max=length;position.value=elapsed;position.style.setProperty('--fill',Math.min(100,elapsed/length*100)+'%');}
    time.textContent=clock(elapsed)+' / '+clock(Number.isFinite(length)?length:0);
    setIcon(play,video.paused?'play':'pause',16);
    setIcon(mute,video.muted?'mute':'volume',16);
    mute.setAttribute('aria-pressed',video.muted);
    repeat.setAttribute('aria-pressed',repeatVideo);
    const rate=video.playbackRate,rateText=fmt(rate)+'×';
    if(speedBtn.textContent!==rateText)speedBtn.textContent=rateText;
    const normal=Math.abs(rate-1)<.001;
    speedReset.hidden=normal;speedBtn.setAttribute('aria-pressed',!normal);
    const zoomed=view.z>1.001,label=zoomBtn.lastChild;
    const zoomText=zoomed?Math.round(view.z*100)+'%':'';
    if(label.textContent!==zoomText)label.textContent=zoomText;
    zoomReset.hidden=!zoomed;zoomBtn.setAttribute('aria-pressed',zoomed);
    syncPop();
  }
  function convert(start,autoplay){
    fallback=true;
    offset=start;
    video.loop=false;
    video.autoplay=autoplay;
    video.src='goose://'+entry.id+'/convert?start='+encodeURIComponent(start);
    refresh();
  }
  video.addEventListener('error',async()=>{
    if(fallback){
      position.disabled=true;
      time.textContent=t('error');
      return;
    }
    convert(wanted??0,true);
    total=await window.library.duration(entry.id).catch(()=>null);
    if(!closed)refresh();
  });
  function seek(value){
    const length=duration();
    if(!Number.isFinite(length))return;
    const start=Math.max(0,Math.min(value,length-.1));
    if(fallback)convert(start,!video.paused);
    else video.currentTime=start;
  }
  position.oninput=()=>{wanted=Number(position.value);position.style.setProperty('--fill',(position.max>0?wanted/position.max*100:0)+'%');refresh();};
  position.onchange=()=>{const value=Number(position.value);wanted=null;seek(value);refresh();};
  video.addEventListener('ended',()=>{
    if(repeatVideo&&fallback){convert(0,true);return;}
    if(!repeatVideo)(opts.step||advance)(1,false);
  });
  play.onclick=()=>{audio.resume().catch(()=>{});if(video.paused)video.play().catch(()=>{});else video.pause();};
  mute.onclick=()=>{video.muted=!video.muted;};
  volume.oninput=()=>setLevel(Number(volume.value));
  volume.ondblclick=event=>{event.stopPropagation();if(video.muted)video.muted=false;setLevel(1);say('🔊 100 %');};   // double click: back to 100 %
  video.addEventListener('volumechange',()=>{
    if(Math.abs(video.volume-Math.min(1,level))>.001){level=video.volume;disconnect.boost(1);volume.value=level;volume.classList.remove('boost');}   // changed from outside: follows it
    playerVolume=level;playerMuted=video.muted;
    localStorage.playerVolume=playerVolume;localStorage.playerMuted=playerMuted;
    paintVol();refresh();
  });
  repeat.onclick=()=>{
    repeatVideo=!repeatVideo;localStorage.repeatVideo=repeatVideo;
    video.loop=repeatVideo&&!fallback;refresh();
  };
  reveal.onclick=menu.onclick=()=>{menu.hidden=true;window.library.reveal(entry.id);};
  // right click on the video: the app's own context menu, right under the pointer
  viewport.oncontextmenu=event=>{
    if(event.target.closest('.player-pop,.info-panel'))return;
    const label=(es,en,pt)=>xt(es,en,pt);
    showCtx(event,entry.name,[
      {icon:video.paused?'play':'pause',label:video.paused?label('Reproducir','Play','Reproduzir'):label('Pausar','Pause','Pausar'),run:()=>play.onclick()},
      {icon:doc.documentElement.classList.contains('os-full')?'shrink':'expand',label:doc.documentElement.classList.contains('os-full')?label('Salir de pantalla completa','Exit full screen','Sair da tela cheia'):t('fullscreen'),run:()=>fsBtn.click()},
      {icon:'zoomIn',label:label('Zoom','Zoom','Zoom'),run:()=>zoomBtn.click()},
      ...(extraMode==='carousel'&&tile.closest('.x-main')?[{icon:'open',label:label('Abrir en Individual','Open in Individual','Abrir em Individual'),run:()=>openSingle(entry)},{icon:'plus',label:t('ctxAdd'),run:()=>addToMosaic(entry)}]:[]),
      ...(view.z>1.001?[{icon:'reset',label:t('zoomReset'),run:()=>zoomTo(1)}]:[]),
      {icon:'rotate',label:t('rotate'),run:()=>rotate.click()},
      {icon:'repeat',label:t('repeatVideo')+(repeatVideo?' ✓':''),run:()=>repeat.click()},
      {icon:'info',label:t('info'),run:()=>infoBtn.click()},
      ...commonItems(entry),
      {icon:'trash',label:t('trashOne'),run:()=>trash.click()}]);
  };
  menu.onblur=()=>{menu.hidden=true;};
  const SPEEDS=[.25,.5,.75,1,1.25,1.5,2,3,4];
  const ZOOMS=[1,1.5,2,3,4,6,8];
  let popKind=null,sync=()=>{};
  function syncPop(){if(popKind)sync();}
  function closePop(){pop.hidden=true;popKind=null;sync=()=>{};speedBtn.setAttribute('aria-expanded','false');zoomBtn.setAttribute('aria-expanded','false');}
  function chip(label,action){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=action;return b;}
  function openPop(kind){
    if(popKind===kind){closePop();return;}
    closePop();popKind=kind;
    const head=document.createElement('strong');
    const chips=document.createElement('div');chips.className='chips';
    const slider=document.createElement('input');slider.type='range';
    const reset=document.createElement('button');reset.type='button';
    const nodes=[head,chips,slider,reset];
    if(kind==='speed'){
      const buttons=SPEEDS.map(s=>[s,chip(fmt(s)+'×',()=>setSpeed(s))]);
      chips.append(...buttons.map(item=>item[1]));
      slider.min='.25';slider.max='4';slider.step='.05';slider.setAttribute('aria-label',t('speed'));
      slider.oninput=()=>setSpeed(Number(slider.value));
      reset.textContent=t('speedReset');reset.onclick=()=>setSpeed(1);
      sync=()=>{
        const rate=video.playbackRate;
        head.textContent=t('speed')+' · '+fmt(rate)+'×';
        for(const [s,b] of buttons)b.setAttribute('aria-pressed',Math.abs(rate-s)<.001);
        if(document.activeElement!==slider)slider.value=rate;
        reset.disabled=Math.abs(rate-1)<.001;
      };
      speedBtn.setAttribute('aria-expanded','true');
    }else{
      const buttons=ZOOMS.map(z=>[z,chip(fmt(z)+'×',()=>zoomTo(z))]);
      chips.append(...buttons.map(item=>item[1]));
      slider.min='1';slider.max='8';slider.step='.05';slider.setAttribute('aria-label',t('zoom'));
      slider.oninput=()=>zoomTo(Number(slider.value));
      reset.textContent=t('zoomReset');reset.onclick=()=>zoomTo(1);
      const hint=document.createElement('small');hint.textContent=t('zoomHint');nodes.push(hint);
      sync=()=>{
        head.textContent=t('zoom')+' · '+Math.round(view.z*100)+'%';
        for(const [z,b] of buttons)b.setAttribute('aria-pressed',Math.abs(view.z-z)<.001);
        if(document.activeElement!==slider)slider.value=view.z;
        reset.disabled=view.z<=1.001;
      };
      zoomBtn.setAttribute('aria-expanded','true');
    }
    pop.replaceChildren(...nodes);pop.hidden=false;sync();
  }
  function setSpeed(value){
    const rate=Math.max(.25,Math.min(4,Math.round(value*20)/20));
    playerSpeed=rate;video.defaultPlaybackRate=rate;video.playbackRate=rate;refresh();
  }
  speedBtn.onclick=()=>openPop('speed');
  zoomBtn.onclick=()=>openPop('zoom');
  speedReset.onclick=()=>setSpeed(1);
  zoomReset.onclick=()=>zoomTo(1);
  video.addEventListener('ratechange',refresh);
  function clampPan(){
    const maxX=Math.max(0,(view.z-1)*viewport.clientWidth/2),maxY=Math.max(0,(view.z-1)*viewport.clientHeight/2);
    view.x=Math.max(-maxX,Math.min(maxX,view.x));
    view.y=Math.max(-maxY,Math.min(maxY,view.y));
  }
  function zoomTo(value,ax=0,ay=0){
    const z=Math.max(1,Math.min(8,Math.round(value*100)/100));
    const k=z/view.z;
    view.x=ax-(ax-view.x)*k;view.y=ay-(ay-view.y)*k;view.z=z;
    if(z<=1.001){view.z=1;view.x=0;view.y=0;zooms.delete(entry.id);}
    else{clampPan();zooms.set(entry.id,{...view});}
    fit();refresh();
  }
  viewport.addEventListener('wheel',event=>{
    if(event.target.closest('.player-pop'))return;
    event.preventDefault();
    const box=viewport.getBoundingClientRect();
    zoomTo(view.z*Math.exp(-event.deltaY*.0018),event.clientX-box.left-box.width/2,event.clientY-box.top-box.height/2);
  },{passive:false});
  let drag=null,dragMoved=false;
  viewport.addEventListener('pointerdown',event=>{
    if(event.button!==0||view.z<=1.001||event.target.closest('.player-pop,.reveal-menu,.zoom-map,.info-panel'))return;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
  });
  viewport.addEventListener('pointermove',event=>{
    if(!drag||event.pointerId!==drag.id)return;
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<4)return;
    if(!drag.moved){drag.moved=true;dragMoved=true;try{viewport.setPointerCapture(event.pointerId);}catch{}viewport.classList.add('panning');}
    drag.x=event.clientX;drag.y=event.clientY;
    view.x+=dx;view.y+=dy;clampPan();fit();
  });
  const endDrag=event=>{
    if(!drag||event.pointerId!==drag.id)return;
    if(drag.moved){zooms.set(entry.id,{...view});viewport.classList.remove('panning');setTimeout(()=>{dragMoved=false;},0);}
    drag=null;
  };
  viewport.addEventListener('pointerup',endDrag);
  viewport.addEventListener('pointercancel',endDrag);
  viewport.onclick=event=>{
    if(event.target.closest('.player-pop,.reveal-menu,.zoom-map,.info-panel'))return;
    if(dragMoved){dragMoved=false;return;}
    if(popKind){closePop();return;}
    play.onclick();
  };
  // double click = full screen (zoom lives in its own button, Ctrl + wheel and the + / - keys)
  viewport.ondblclick=event=>{
    if(event.target.closest('.player-pop,.reveal-menu,.zoom-map,.info-panel'))return;
    event.preventDefault();
    fsBtn.click();
  };
  const map=document.createElement('div');map.className='zoom-map';map.hidden=true;
  const mapView=document.createElement('i');map.append(mapView);viewport.append(map);
  function updateMap(){
    const zoomed=view.z>1.001;map.hidden=!zoomed;
    if(!zoomed)return;
    const w=viewport.clientWidth||1,h=viewport.clientHeight||1;
    map.style.aspectRatio=w+' / '+h;
    const cx=.5-view.x/(view.z*w),cy=.5-view.y/(view.z*h),size=1/view.z;
    mapView.style.left=((cx-size/2)*100)+'%';mapView.style.top=((cy-size/2)*100)+'%';
    mapView.style.width=(size*100)+'%';mapView.style.height=(size*100)+'%';
  }
  function centerFromMap(event){
    const box=map.getBoundingClientRect();
    const cx=Math.max(0,Math.min(1,(event.clientX-box.left)/box.width)),cy=Math.max(0,Math.min(1,(event.clientY-box.top)/box.height));
    view.x=(.5-cx)*view.z*viewport.clientWidth;view.y=(.5-cy)*view.z*viewport.clientHeight;
    clampPan();fit();
  }
  let mapDrag=false;
  map.addEventListener('pointerdown',event=>{event.preventDefault();event.stopPropagation();mapDrag=true;try{map.setPointerCapture(event.pointerId);}catch{}centerFromMap(event);});
  map.addEventListener('pointermove',event=>{if(mapDrag)centerFromMap(event);});
  const endMap=()=>{if(!mapDrag)return;mapDrag=false;zooms.set(entry.id,{...view});};
  map.addEventListener('pointerup',endMap);map.addEventListener('pointercancel',endMap);
  map.addEventListener('wheel',event=>event.stopPropagation());
  const outside=event=>{if(popKind&&!pop.contains(event.target)&&!speedBtn.contains(event.target)&&!zoomBtn.contains(event.target))closePop();};
  doc.addEventListener('pointerdown',outside,true);
  const keysObj=playerKeys={
    slower:()=>setSpeed(video.playbackRate-.25),faster:()=>setSpeed(video.playbackRate+.25),resetSpeed:()=>setSpeed(1),
    zoomIn:()=>zoomTo(view.z*1.25),zoomOut:()=>zoomTo(view.z/1.25),resetZoom:()=>zoomTo(1),
    pan:(dx,dy)=>{view.x+=dx;view.y+=dy;clampPan();zooms.set(entry.id,{...view});fit();},
    zoomed:()=>view.z>1.001,
    escape:()=>{if(!popKind)return false;closePop();return true;}
  };
  // the zoom as a number: how much of the video's real size is on screen (100 % = one video pixel per screen pixel)
  const pctBadge=document.createElement('div');pctBadge.className='photo-pct video-pct';pctBadge.setAttribute('aria-hidden','true');
  pctBadge.innerHTML='<b></b><i>%</i><em>1:1</em>';tile.append(pctBadge);
  let pctShown=0,pctGoal=0,pctRaf=0,pctHide=0,pctLastZ=1;
  const pctTick=()=>{pctRaf=0;pctShown+=(pctGoal-pctShown)*.35;if(Math.abs(pctGoal-pctShown)<.5)pctShown=pctGoal;pctBadge.firstChild.textContent=Math.round(pctShown);if(pctShown!==pctGoal)pctRaf=requestAnimationFrame(pctTick);};
  const pctShow=()=>{
    const vw=video.videoWidth,vh=video.videoHeight,bw=viewport.clientWidth,bh=viewport.clientHeight;
    if(!vw||!vh||!bw||!bh)return;
    const sideways=(rotations.get(entry.id)??0)%180!==0,ew=sideways?bh:bw,eh=sideways?bw:bh;
    const p=Math.min(ew/vw,eh/vh)*view.z*100;
    pctGoal=p;if(!pctRaf)pctRaf=requestAnimationFrame(pctTick);
    pctBadge.classList.toggle('exact',Math.abs(p-100)<1.5);
    pctBadge.classList.add('on');clearTimeout(pctHide);
    if(view.z<=1.001)pctHide=setTimeout(()=>pctBadge.classList.remove('on'),1100);
  };
  function fit(){
    const angle=rotations.get(entry.id)??0;
    const sideways=angle%180!==0;
    video.style.width=(sideways?viewport.clientHeight:viewport.clientWidth)+'px';
    video.style.height=(sideways?viewport.clientWidth:viewport.clientHeight)+'px';
    clampPan();
    video.style.transform='translate(-50%,-50%) translate('+view.x+'px,'+view.y+'px) scale('+view.z+') rotate('+angle+'deg)';
    viewport.classList.toggle('zoomed',view.z>1.001);
    updateMap();
    if(view.z!==pctLastZ){pctLastZ=view.z;pctShow();}
    else if(pctBadge.classList.contains('on'))pctShow();
  }
  // in a detached window the viewport belongs to another document: its own window must do the watching, and a plain resize also refits
  const viewWin=viewport.ownerDocument.defaultView||window;
  const resize=new (viewWin.ResizeObserver||ResizeObserver)(fit);
  resize.observe(viewport);
  if(viewWin!==window){viewWin.addEventListener('resize',fit);viewWin.addEventListener('gv-refit',fit);}
  rotate.onclick=()=>{rotations.set(entry.id,((rotations.get(entry.id)??0)+90)%360);fit();};
  for(const event of ['timeupdate','loadedmetadata','durationchange','play','pause'])video.addEventListener(event,refresh);
  const detached=doc!==document;
  // Full screen belongs to the whole page (never to this tile), and the player just fills it: asking for another video swaps the
  // player inside it without ever leaving full screen, exactly like the detached window
  const fsChange=()=>{const on=doc.documentElement.classList.contains('os-full');setIcon(fsBtn,on?'shrink':'expand',16);fsBtn.setAttribute('aria-pressed',on);};
  fsBtn.onclick=()=>{
    if(detached){window.library.miniFullscreen(undefined,doc.defaultView&&doc.defaultView.name).then(on=>{tile._osFull=on;doc.documentElement.classList.toggle('os-full',on);fsChange();});return;}
    xPlayerFullscreen();
  };
  doc.addEventListener('fullscreenchange',fsChange);doc.addEventListener('gv-pfull',fsChange);fsChange();
  keysObj.fullscreen=()=>fsBtn.click();
  keysObj.info=()=>infoBtn.click();
  const osd=document.createElement('div');osd.className='player-osd';osd.hidden=true;viewport.append(osd);
  let osdTimer=0;
  const say=text=>{osd.textContent=text;osd.hidden=false;clearTimeout(osdTimer);osdTimer=setTimeout(()=>{osd.hidden=true;},900);};
  const elapsed=()=>wanted??(offset+video.currentTime);
  const jump=value=>{const length=duration();if(!Number.isFinite(length))return false;seek(Math.max(0,Math.min(value,length)));refresh();return true;};
  Object.assign(keysObj,{
    playPause:()=>{play.click();say(video.paused?'⏸':'▶');},
    seekBy:seconds=>{if(jump(elapsed()+seconds))say((seconds>0?'+':'−')+Math.abs(seconds)+' s');},
    back10:()=>keysObj.seekBy(-10),fwd10:()=>keysObj.seekBy(10),
    seekPct:fraction=>{const length=duration();if(Number.isFinite(length)&&jump(length*fraction))say(Math.round(fraction*100)+' %');},
    toStart:()=>{if(jump(0))say('0:00');},
    toEnd:()=>{const length=duration();if(Number.isFinite(length)&&jump(length-.2))say(clock(length));},
    framePrev:()=>{if(!video.paused)video.pause();if(jump(elapsed()-1/30))say('◂ 1');},
    frameNext:()=>{if(!video.paused)video.pause();if(jump(elapsed()+1/30))say('1 ▸');},
    volumeBy:delta=>{
      if(video.muted&&delta>0)video.muted=false;
      setLevel(level+delta);
      say('🔊 '+Math.round(level*100)+' %');
    },
    mute:()=>{mute.click();say(video.muted?'🔇':'🔊 '+Math.round(level*100)+' %');},
    next:()=>(opts.step||advance)(1,true),prev:()=>(opts.step||advance)(-1,true),
    dice:()=>tile.querySelector('.dice-btn')?.click(),
    rotate:()=>rotate.click(),loop:()=>{repeat.click();say(repeatVideo?'🔁 ON':'🔁 OFF');},
    help:()=>showHotkeys()
  });
  const baseEscape=keysObj.escape;
  keysObj.escape=()=>{if(!panel.hidden){panel.toggle(false);return true;}return baseEscape();};
  tile._keys=keysObj;
  releasePlayer=()=>{closed=true;try{resize.disconnect();viewWin.removeEventListener('resize',fit);viewWin.removeEventListener('gv-refit',fit);}catch{}doc.removeEventListener('fullscreenchange',fsChange);doc.removeEventListener('gv-pfull',fsChange);doc.removeEventListener('pointerdown',outsideInfo,true);if(!keepFullscreen&&doc.fullscreenElement===tile)doc.exitFullscreen().catch(()=>{});resize.disconnect();disconnect();doc.removeEventListener('pointerdown',outside,true);if(playerKeys===keysObj)playerKeys=null;};
  refresh();
}
const resumeTimes=new Map();
let returnView=null;
function openIndividual(entry,view,time){
  const selected=entries.indexOf(entry);
  if(selected<0)return;
  returnView={view,scroll:$('list').scrollTop};
  if(time>0.3)resumeTimes.set(entry.id,time);
  index=selected;
  extraMode='';
  browsing=false;
  mosaic=false;
  render();
}

$('back').onclick=()=>{
  if(!returnView)return;
  const {view,scroll,shown}=returnView;
  returnView=null;
  if(view!=='library'&&view!=='mosaic'&&view!=='single'&&typeof goBackToMode==='function'){goBackToMode(view,scroll,shown);return;}
  browsing=view==='library';
  mosaic=view==='mosaic';
  render();
  if(browsing){
    renderList();
    $('list').scrollTop=scroll;
  }
};


/* video info: popup + discreet footer overlay (all off by default) */
const INFO_FIELDS=['name','date','size','format','resolution','duration','bitrate','path'];
const INFO_KEYS={name:'fName',date:'fDate',size:'fSize',format:'fFormat',resolution:'fRes',duration:'fDur',bitrate:'fBitrate',path:'fPath'};
let infoOn=new Set();
try{infoOn=new Set(JSON.parse(localStorage.infoFields||'[]').filter(key=>INFO_FIELDS.includes(key)));}catch{}
function bytesLabel(bytes){
  return bytes>=1073741824?(bytes/1073741824).toFixed(2)+' GB':(bytes/1048576).toFixed(1)+' MB';
}
function renderTrashSummary(target,items,video){
  const total=items.reduce((sum,entry)=>sum+(entry.bytes||0),0);
  const stats=[[t('files'),String(items.length)],[t('fSize'),formatSelectionBytes(total)]];
  const kinds={video:0,photo:0,gif:0};
  for(const entry of items)kinds[entry.photo?'photo':entry.gif?'gif':'video']++;
  if(items.length===1){
    const entry=items[0];
    stats.unshift([t('fName'),entry.name]);
    stats.push([t('fFormat'),(entry.name.split('.').pop()||'').toUpperCase()]);
    stats.push([t('fDate'),new Date(entry.modified).toLocaleString($('language').value,{dateStyle:'medium',timeStyle:'short'})]);
    if(video?.readyState>=1&&video.videoWidth)stats.push([t('fRes'),video.videoWidth+'×'+video.videoHeight]);
    if(video?.readyState>=1&&video.duration>0){
      stats.push([t('fDur'),clock(video.duration)]);
      stats.push([t('fBitrate'),(entry.bytes*8/video.duration/1e6).toFixed(1)+' Mbps']);
    }
  }else{
    const kindsText=[[kinds.video,t('videos')],[kinds.photo,t('images')],[kinds.gif,'GIF']].filter(([count])=>count).map(([count,label])=>count+' '+label).join(' · ');
    stats.push([t('type'),kindsText]);
    const dates=items.map(entry=>entry.modified).filter(Number.isFinite);
    if(dates.length){
      const format=date=>new Date(date).toLocaleDateString($('language').value,{dateStyle:'medium'});
      stats.push([t('fDate'),format(Math.min(...dates))+' — '+format(Math.max(...dates))]);
    }
  }
  target.replaceChildren(...stats.map(([label,value])=>{
    const row=document.createElement('div');row.className='trash-stat';
    const name=document.createElement('span');name.textContent=label;
    const detail=document.createElement('strong');detail.textContent=value;
    row.append(name,detail);return row;
  }));
}
function infoValue(key,entry,video){
  const ready=video&&video.readyState>=1;
  switch(key){
    case 'name':return entry.name;
    case 'date':return new Date(entry.modified).toLocaleString($('language').value,{dateStyle:'medium',timeStyle:'short'});
    case 'size':return bytesLabel(entry.bytes);
    case 'format':return (entry.name.split('.').pop()||'').toUpperCase();
    case 'resolution':return ready&&video.videoWidth?video.videoWidth+'×'+video.videoHeight:'';
    case 'duration':return ready&&video.duration>0?clock(video.duration):'';
    case 'bitrate':return ready&&video.duration>0?(entry.bytes*8/video.duration/1e6).toFixed(1)+' Mbps':'';
    case 'path':return (entry.path||'').split(/[\\/]/).slice(0,-1).slice(-2).join('/');
  }
  return '';
}
function refreshInfo(){
  for(const el of document.querySelectorAll('[data-info]'))el._update?.();
  for(const box of document.querySelectorAll('.info-check'))box.checked=infoOn.has(box.dataset.key);
}
function setInfoField(key,on){
  if(on)infoOn.add(key);else infoOn.delete(key);
  localStorage.infoFields=JSON.stringify([...infoOn]);
  refreshInfo();
}
function infoOverlay(entry,video,inline){
  const el=document.createElement(inline?'span':'div');
  el.dataset.info='1';el.className=inline?'info-inline':'video-info';
  el._update=()=>{
    const parts=INFO_FIELDS.filter(key=>infoOn.has(key)&&!(inline&&key==='name')).map(key=>infoValue(key,entry,video)).filter(Boolean);
    el.textContent=parts.join(' · ');el.hidden=!parts.length;
  };
  video.addEventListener('loadedmetadata',el._update);
  video.addEventListener('durationchange',el._update);
  el._update();
  return el;
}
function infoPanel(entry,video){
  const panel=document.createElement('div');
  panel.className='info-panel';panel.hidden=true;panel.setAttribute('role','dialog');
  panel.setAttribute('aria-label',t('info'));
  const head=document.createElement('div');head.className='info-head';
  const title=document.createElement('strong');
  const close=document.createElement('button');close.type='button';close.className='info-close';setIcon(close,'close',14);
  head.append(title,close);
  const hint=document.createElement('p');hint.className='info-hint';
  const list=document.createElement('div');list.className='info-list';
  const rows={};
  for(const key of INFO_FIELDS){
    const row=document.createElement('label');row.className='info-row';
    const box=document.createElement('input');box.type='checkbox';box.className='info-check';box.dataset.key=key;
    box.onchange=()=>setInfoField(key,box.checked);
    const name=document.createElement('span');name.className='info-name';
    const value=document.createElement('output');value.className='info-value';
    row.append(box,name,value);list.append(row);rows[key]={name,value,box};
  }
  const refresh=()=>{
    title.textContent=t('info');hint.textContent=t('infoHint');close.title=close.ariaLabel=t('close');
    for(const key of INFO_FIELDS){
      rows[key].name.textContent=t(INFO_KEYS[key]);
      const text=infoValue(key,entry,video);
      rows[key].value.textContent=text||'…';rows[key].value.title=text;
      rows[key].box.checked=infoOn.has(key);
    }
  };
  panel.append(head,hint,list);
  panel.refresh=refresh;
  panel.toggle=on=>{panel.hidden=on===undefined?!panel.hidden:!on;if(!panel.hidden)refresh();};
  close.onclick=()=>panel.toggle(false);
  video.addEventListener('loadedmetadata',()=>{if(!panel.hidden)refresh();});
  for(const type of ['pointerdown','click','dblclick','wheel','contextmenu'])panel.addEventListener(type,event=>event.stopPropagation());
  return panel;
}
function buildInfoChecks(){
  $('infoChecks').replaceChildren(...INFO_FIELDS.map(key=>{
    const label=document.createElement('label');label.className='info-setting';
    const box=document.createElement('input');box.type='checkbox';box.className='info-check';box.dataset.key=key;box.checked=infoOn.has(key);
    box.onchange=()=>setInfoField(key,box.checked);
    const span=document.createElement('span');span.textContent=t(INFO_KEYS[key]);
    label.append(box,span);return label;
  }));
}

function clock(seconds){
  if(!Number.isFinite(seconds)||seconds<0)return '0:00';
  const total=Math.floor(seconds),h=Math.floor(total/3600),m=Math.floor(total%3600/60),s=total%60;
  return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0');
}
function progressBar(video,tile){
  const bar=document.createElement('div');
  bar.className='tile-progress';bar.setAttribute('role','slider');bar.setAttribute('aria-label',t('position')||'Position');
  const fill=document.createElement('i');bar.append(fill);
  const paint=()=>{
    const length=video.duration;
    const ratio=length>0?Math.min(1,video.currentTime/length):0;
    fill.style.width=(ratio*100)+'%';
    bar.title=clock(video.currentTime)+' / '+clock(length);
    bar.setAttribute('aria-valuenow',Math.round(ratio*100));
  };
  for(const event of ['timeupdate','loadedmetadata','durationchange','seeked'])video.addEventListener(event,paint);
  const seek=event=>{
    const box=bar.getBoundingClientRect();
    if(!(video.duration>0)||!box.width)return;
    video.currentTime=Math.max(0,Math.min(1,(event.clientX-box.left)/box.width))*video.duration;
    paint();
  };
  let dragging=false;
  bar.addEventListener('pointerdown',event=>{
    if(event.button!==0)return;
    event.stopPropagation();dragging=true;tile.draggable=false;
    try{bar.setPointerCapture(event.pointerId);}catch{}
    seek(event);
  });
  bar.addEventListener('pointermove',event=>{if(dragging)seek(event);});
  const stop=()=>{if(!dragging)return;dragging=false;tile.draggable=true;};
  bar.addEventListener('pointerup',stop);bar.addEventListener('pointercancel',stop);
  bar.addEventListener('click',event=>event.stopPropagation());
  bar.addEventListener('keydown',event=>event.stopPropagation());
  bar.addEventListener('contextmenu',event=>event.stopPropagation());
  return bar;
}
let keepFullscreen=false;
let extraMode='',extraPhotos=false;   // extraPhotos: photos loaded only for the wall while "Include images" is off
const SIDE_VIEWS=['list','compact','details','grid','cards','masonry'];
const sideRatios=new Map();let sideRatioVer=0;   // height/width of every thumbnail seen so far: the side Masonry sizes its cards from it
let sideView=localStorage.getItem('sideView')||(localStorage.getItem('sideGrid')==='true'?'grid':'list');
if(!SIDE_VIEWS.includes(sideView))sideView='list';
// thumbnail size of the side panel's Grid and Cards views (smallest card width in px, remembered)
const SIDE_CELL={grid:{min:56,max:220,def:96},cards:{min:90,max:320,def:150},masonry:{min:44,max:300,def:78}};
function sideCell(name){const c=SIDE_CELL[name],v=Number(localStorage.getItem('xSideCell_'+name));return v?Math.max(c.min,Math.min(c.max,v)):c.def;}
function applySideView(){
  for(const name of SIDE_VIEWS)document.body.classList.toggle('side-'+name,!browsing&&sideView===name);
}
// Full screen of the player in the main window: the whole page goes full screen and the player fills it (class os-full, shared with the
// detached window). The player is rebuilt for every new video, the page is not: nothing leaves full screen.
let xPfullOwns=false;
const XFS_HOLDERS='.individual-player,#stage>.tile:only-child,.x-lightbox';   // what can fill the full screen: a player, a lone photo tile, the Masonry viewer
function xPlayerFullscreen(force){
  const html=document.documentElement,on=force===undefined?!html.classList.contains('os-full'):force;
  if(on){
    const already=Boolean(document.fullscreenElement);
    html.classList.add('os-full');
    if(!already){xPfullOwns=true;html.requestFullscreen().catch(()=>window.library.activate().then(()=>html.requestFullscreen()).catch(()=>{html.classList.remove('os-full');xPfullOwns=false;document.dispatchEvent(new Event('gv-pfull'));}));}
  }else{
    html.classList.remove('os-full');
    if(xPfullOwns&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    xPfullOwns=false;
  }
  document.dispatchEvent(new Event('gv-pfull'));
}
{let misses=0;setInterval(()=>{   // the viewer was closed, or the mode changed: no player left, so no player full screen
  if(document.documentElement.classList.contains('os-full')&&!document.querySelector(XFS_HOLDERS)){if(++misses>=2){misses=0;xPlayerFullscreen(false);}}else misses=0;
},1200);}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&document.documentElement.classList.contains('os-full')){document.documentElement.classList.remove('os-full');xPfullOwns=false;document.dispatchEvent(new Event('gv-pfull'));}});
// full screen of a player follows the video: it is asked again for the new player, and when the click that allowed it is long gone
// (the new video came after a wait) a fresh one is asked from the app first
function xFullscreen(el){
  const again=()=>window.library.activate().then(()=>el.isConnected&&el.requestFullscreen()).catch(()=>{});
  try{return el.requestFullscreen().catch(again);}catch{return again();}
}
function render(){
  const was=document.fullscreenElement,carry=Boolean(was&&was!==document.documentElement&&was!==$('stage')&&$('stage').contains(was));
  renderCore();
  // the full screen of Feed, Slideshow, Compare and Triage (F) ends with the mode: the others have their own
  if(document.fullscreenElement===$('stage')&&(browsing||mosaic||!extraMode||playerKeys))document.exitFullscreen().catch(()=>{});
  // full screen of a player ends when no player is left on screen (another mode)
  setTimeout(()=>{if(document.documentElement.classList.contains('os-full')&&!document.querySelector(XFS_HOLDERS))xPlayerFullscreen(false);},400);
  if(carry)setTimeout(()=>{
    if(document.fullscreenElement)return;
    const next=$('stage').querySelector('.individual-player,.tile');
    if(next)xFullscreen(next);
  },90);
}
const xFolderCache=new Map();   // id -> folder path (asked once to the app)
function xFolderOf(id){if(!xFolderCache.has(id))xFolderCache.set(id,window.library.folderOf(id).catch(()=>null));return xFolderCache.get(id);}
function renderCore(){
  {const wall=$('stage').querySelector('.xmode');if(wall&&wall._memo)xWallMemo[wall._memo.kind]=wall._memo();}
  // Individual player in fullscreen: hand fullscreen to the next tile instead of leaving it.
  const fsTile=document.fullscreenElement;
  const carryFs=Boolean(fsTile&&!mosaic&&!browsing&&fsTile.parentNode===$('stage'));
  keepFullscreen=carryFs;
  // Carousel: going to another video does not rebuild the whole strip
  if(!carryFs&&!mosaic&&!browsing&&extraMode==='carousel'&&typeof window.xCarouselSwap==='function'&&window.xCarouselSwap())return;
  releasePlayer();releasePlayer=()=>{};keepFullscreen=false;
  for(const video of $('stage').querySelectorAll('video')){
    if(video._solo&&typeof xSaveProgress==='function'&&xSaveProgress(video._entry,video))resumeTimes.set(video._entry.id,xProgressMap.get(video._entry.id));
    video.removeAttribute('src');video.load();
  }
  const oldNodes=carryFs?[...$('stage').children]:null;
  if(!carryFs)$('stage').replaceChildren();
  document.body.classList.toggle('browsing',browsing);
  applySideView();
  if(typeof paintModes==='function')paintModes();
  $('browse').setAttribute('aria-pressed',browsing);
  $('total').textContent=entries.length;
  $('single').setAttribute('aria-pressed',!mosaic&&!browsing&&!extraMode);
  $('mosaic').setAttribute('aria-pressed',mosaic&&!browsing);
  const inMosaic=mosaic&&!browsing;
  $('back').hidden=!returnView||browsing||mosaic;
  $('mosaicDice').hidden=!inMosaic;
  try{topOrientMosaic.hidden=!inMosaic;topOrientModes.hidden=inMosaic||browsing||!extraMode;}catch{}
  $('dice').hidden=inMosaic;
  $('gridDice').hidden=false;   // the side panel keeps its dice in Mosaic too (it reshuffles the mosaic)
  $('mosaicDice').disabled=!entries.length;   // videos, or photos when the folder has nothing else
  $('count').disabled=!mosaic;
  document.body.dataset.view=browsing?'library':mosaic?'mosaic':'single';   // CSS shows only the controls this view uses
  applyStrip();
  if(!mosaic&&!browsing&&entries[index]){activeId=entries[index].id;markCurrent();}
  const count=mosaic?Number($('count').value):1;
  const stage=$('stage');
  stage.dataset.count=count;
  stage.dataset.mosaic=mosaic&&!browsing?mosaicLayout:'';
  stage.style.setProperty('--side',Math.max(1,count-1));stage.style.setProperty('--rest',Math.max(1,count-2));stage.style.setProperty('--crow',Math.max(1,Math.ceil((count-1)/2)));stage.style.setProperty('--half',Math.max(1,Math.ceil((count-1)/2)));
  $('mosaicLayoutBtn').hidden=!inMosaic;updateMosaicLayoutButton();
  if(browsing||!entries.length){
    oldNodes?.forEach(node=>node.remove());
    if(browsing)return;
    if(mosaic){for(let i=0;i<count;i++)stage.append(emptyTile(i));fitColumns();}
    else stage.append(emptyStage());
    return;
  }
  if(extraMode&&!mosaic&&typeof renderExtra==='function'){
    oldNodes?.forEach(node=>node.remove());
    stage.dataset.mosaic='';renderExtra(extraMode,stage);return;
  }
  for(let i=0;i<count;i++)stage.append(buildTile(i));
  if(mosaic)mountMosaicSplit(stage,count);
  if(oldNodes){
    const next=stage.lastElementChild;
    if(next)xFullscreen(next);
    oldNodes.forEach(node=>node.remove());
  }
  fitColumns();
}
// Per-tile sound for the mosaic: every tile starts muted; unmute any of them independently.
function tileVolume(media){
  const box=document.createElement('div');box.className='tile-vol';
  const button=document.createElement('button');button.type='button';
  const slider=document.createElement('input');slider.type='range';slider.min='0';slider.max='1';slider.step='.01';
  slider.title=slider.ariaLabel=t('volume');
  const pct=document.createElement('output');pct.className='vol-pct';pct.setAttribute('aria-hidden','true');
  box.append(button,slider,pct);
  let wired=false;
  const wire=()=>{if(wired)return;wired=true;try{audioFor(media);}catch{}};
  const sync=()=>{
    const silent=media.muted||media.volume===0;
    button.innerHTML=icon(silent?'mute':'volume',16);
    button.title=button.ariaLabel=t('mute');
    button.setAttribute('aria-pressed',silent);
    slider.value=silent?0:media.volume;slider.style.setProperty('--v',silent?0:media.volume);
    pct.textContent=Math.round((silent?0:media.volume)*100)+'%';pct.classList.toggle('muted',silent);
    box.classList.toggle('on',!silent);
  };
  button.onclick=event=>{
    event.stopPropagation();wire();
    if(media.muted||media.volume===0){if(media.volume===0)media.volume=.6;media.muted=false;}
    else media.muted=true;
  };
  slider.oninput=()=>{wire();media.volume=Number(slider.value);media.muted=media.volume===0;};
  for(const type of ['click','dblclick','pointerdown','keydown'])box.addEventListener(type,event=>event.stopPropagation());
  box.draggable=false;
  media.addEventListener('volumechange',sync);
  sync();
  return box;
}
const EMPTY_TEXT={
  es:{title:'Nada que reproducir por ahora',sub:'Elige una carpeta con videos y aparecerán aquí.',pick:'Elegir carpeta',slot:'Aquí aparecerá un video'},
  en:{title:'Nothing to play yet',sub:'Pick a folder with videos and they will show up here.',pick:'Choose folder',slot:'A video will show up here'},
  pt:{title:'Nada para reproduzir por enquanto',sub:'Escolha uma pasta com vídeos e eles aparecem aqui.',pick:'Escolher pasta',slot:'Um vídeo vai aparecer aqui'}
};
const HERO_TEXT={
  es:{title:'Abre una carpeta para empezar',sub:'Tus videos y fotos aparecerán aquí, listos para ver.',drag:'o arrastra una carpeta o un archivo a esta ventana'},
  en:{title:'Open a folder to begin',sub:'Your videos and photos will show up here, ready to watch.',drag:'or drag a folder or a file onto this window'},
  pt:{title:'Abra uma pasta para começar',sub:'Seus vídeos e fotos aparecem aqui, prontos para assistir.',drag:'ou arraste uma pasta ou um arquivo para esta janela'}
};
function emptyText(){return EMPTY_TEXT[$('language').value]||EMPTY_TEXT.es;}
// first impression with nothing open: a folder that breathes, one clear action, and the controls that need files sit out
function folderArt(){const a=document.createElement('div');a.className='eh-art';a.setAttribute('aria-hidden','true');a.innerHTML='<i class="eh-back"></i><i class="eh-pic p1"></i><i class="eh-pic p2"></i><i class="eh-pic p3"></i><i class="eh-front"></i>';return a;}
function libraryHero(){
  const h=HERO_TEXT[$('language').value]||HERO_TEXT.es,box=document.createElement('div');box.className='lib-hero';box.setAttribute('role','status');
  const title=document.createElement('h2');title.textContent=h.title;
  const sub=document.createElement('p');sub.textContent=h.sub;
  const hint=document.createElement('span');hint.className='eh-drag';hint.textContent=h.drag;
  box.append(folderArt(),title,sub,pickButton(),hint);return box;
}
const NO_LIB_SEL='#single,#mosaic,#modeWrap,#count,#dice,#previous,#next,#mosaicLayoutBtn,#mosaicDice,nav label,#masterLabel,#status,.filters,#total';
function syncNoLibrary(){
  const on=!($('path').dataset.full||'')&&!entries.length;
  document.body.classList.toggle('no-library',on);
  for(const el of document.querySelectorAll(NO_LIB_SEL))el.inert=on;
}
function pickButton(){const b=document.createElement('button');b.type='button';b.className='es-pick';b.textContent=emptyText().pick;b.onclick=()=>$('choose').click();return b;}
function emptyStage(){
  const box=document.createElement('div');box.className='empty-state';box.setAttribute('role','status');
  const art=($('path').dataset.full||'')?(()=>{const a=document.createElement('div');a.className='es-art';a.innerHTML=icon('play',34);return a;})():folderArt();
  const h=document.createElement('h2');h.textContent=emptyText().title;
  const p=document.createElement('p');p.textContent=emptyText().sub;
  box.append(art,h,p,pickButton());return box;
}
function emptyTile(i){
  const tile=document.createElement('div');tile.className='tile tile-empty';
  const art=document.createElement('div');art.className='es-art small';art.innerHTML=icon('play',22);
  tile.append(art);
  if(i===0){
    const p=document.createElement('p');p.textContent=emptyText().sub;tile.append(p,pickButton());
  }else{const p=document.createElement('p');p.textContent=emptyText().slot;tile.append(p);}
  return tile;
}
function refillSlots(){
  const count=Number($('count').value);
  if(slots.length>=count&&slots.slice(0,count).every(Boolean))return false;
  const used=new Set(slots.filter(Boolean).map(entry=>entry.id));
  const pool=filteredEntries().map(({entry})=>entry).filter(entry=>!used.has(entry.id));
  const next=[];
  for(let i=0;i<count;i++)next[i]=slots[i]||pool.shift();
  const changed=next.some((entry,i)=>entry!==slots[i]);
  slots=next;return changed;
}
const MOSAIC_FEATURED=['focus','stage','hero','center','split','duo','pip'];
function buildTile(i){
  const entry=mosaic?slots[i]:entries[index];
  const tile=document.createElement('div');tile.className='tile';
  if(entry){
    const media=makeMedia(entry);
    const resume=resumeTimes.get(entry.id)||(!mosaic&&typeof xProgressMap!=='undefined'?xProgressMap.get(entry.id):0);
    if(resume){
      resumeTimes.delete(entry.id);
      if(media.tagName==='VIDEO')media.addEventListener('loadedmetadata',()=>{if(media.duration>resume+.5)media.currentTime=resume;},{once:true});
    }
    // a mosaic layout with one big video and smaller ones: the big one has the app's own controls
    const featured=mosaic&&i===0&&MOSAIC_FEATURED.includes(mosaicLayout)&&Number($('count').value)>1&&media.tagName==='VIDEO';
    const individual=(!mosaic&&!entry.gif&&!entry.photo)||featured;
    if(mosaic&&!featured){
      media.controls=false;
      tile.classList.add('open-individual');
      tile.tabIndex=0;
      tile.setAttribute('role','button');
      tile.setAttribute('aria-label',entry.name);
      tile.onclick=()=>openIndividual(entry,'mosaic',tile.querySelector('video')?.currentTime);
      tile.onkeydown=event=>{
        if(event.key!=='Enter'&&event.key!==' ')return;
        event.preventDefault();
        openIndividual(entry,'mosaic',tile.querySelector('video')?.currentTime);
      };
    }
    if(individual){tile.classList.add('individual-player');if(featured)tile.classList.add('featured');individualPlayer(media,entry,tile,featured?{dice:()=>rerollSlot(0),drag:false}:{});}
    else tile.append(media);
    if(!mosaic&&(entry.gif||entry.photo)){tile.style.overflow='hidden';attachPhotoZoom(tile,media,entry);}
    spinWhileLoading(tile,media);
    if(mosaic&&!featured&&media.tagName==='VIDEO'){tile.append(progressBar(media,tile));tile.append(tileVolume(media));}
    const caption=document.createElement('div');caption.className='caption';caption.textContent=entry.name;
    if(!mosaic)xFolderOf(entry.id).then(dir=>{if(!dir||!caption.isConnected&&!tile.isConnected)return;const p=document.createElement('small');p.className='cap-path';p.textContent=dir;caption.append(p);caption.title=dir;});   // the folder it lives in, next to the name
    if(mosaic&&!featured&&media.tagName==='VIDEO')caption.append(infoOverlay(entry,media,true));
    if(!featured)tile.append(caption);
    tile.oncontextmenu=event=>tileMenu(event,tile,entry,i);
  }else tile.textContent=t('drop');
  if(mosaic){
    const dice=document.createElement('button');dice.type='button';dice.className='tile-dice';
    dice.innerHTML=icon('dice',16);dice.title=dice.ariaLabel=t('ctxSwap');
    dice.draggable=false;
    dice.onclick=event=>{event.stopPropagation();rerollSlot(i);};
    dice.onkeydown=event=>event.stopPropagation();
    tile.append(dice);
  }
  if(!mosaic&&!browsing&&entry&&(entry.gif||entry.photo)){
    // dice + the kind of picture wanted next (any / wide / tall); in full screen they wake with the mouse and sleep again
    const tools=document.createElement('div');tools.className='photo-tools';
    const dice=document.createElement('button');dice.type='button';dice.className='tile-dice photo-dice';
    dice.innerHTML=icon('dice',16);dice.title=dice.ariaLabel=t('ctxSwap');
    dice.onclick=event=>{event.stopPropagation();playerDice();};
    dice.onkeydown=event=>event.stopPropagation();
    tools.append(buildDiceOrient(),dice);tile.append(tools);
    let sleepT=0;
    const wake=()=>{tile.classList.add('tools-on');clearTimeout(sleepT);sleepT=setTimeout(()=>tile.classList.remove('tools-on'),2200);};
    tile.addEventListener('pointermove',wake);tile.addEventListener('pointerdown',wake);wake();
  }
  if(mosaic){
    tile.draggable=Boolean(entry);
    tile.ondragstart=event=>event.dataTransfer.setData('text/plain','slot:'+i);
    tile.ondragover=event=>{event.preventDefault();tile.classList.add('drop');};
    tile.ondragleave=()=>tile.classList.remove('drop');
    tile.ondrop=event=>{
      event.preventDefault();
      const [kind,value]=event.dataTransfer.getData('text/plain').split(':');
      if(kind==='slot'&&slots[Number(value)]) [slots[i],slots[Number(value)]]=[slots[Number(value)],slots[i]];
      if(kind==='entry'){const selected=entries.find(item=>item.id===value);if(selected) slots[i]=selected;}
      render();
    };
  }
  return tile;
}

// the panel of small videos next to the big one: take its edge with the hand and move it (never below a quarter, never above 82%)
const SPLIT_LAYOUTS={focus:'col',split:'col',stage:'row'};
function mountMosaicSplit(stage,count){
  stage.querySelector('.mosaic-split')?.remove();
  const dir=SPLIT_LAYOUTS[mosaicLayout];
  if(!dir||browsing||count<2||(mosaicLayout==='focus'&&count>8)||matchMedia('(orientation: portrait)').matches)return;
  const cs=getComputedStyle(stage),tracks=(dir==='col'?cs.gridTemplateColumns:cs.gridTemplateRows).trim().split(/\s+/).length;
  if(tracks!==2)return;
  const MIN=25,MAX=82,def=mosaicLayout==='split'?50:75;
  let v=Number(localStorage['mosaicSplit_'+mosaicLayout]);if(!Number.isFinite(v)||v<MIN||v>MAX)v=def;
  const bar=document.createElement('div');bar.className='mosaic-split mosaic-split-'+dir;bar.tabIndex=0;bar.setAttribute('role','separator');
  bar.setAttribute('aria-orientation',dir==='col'?'vertical':'horizontal');
  const label=loaderText('Mover el panel de los videos pequeños (doble clic: restablecer)','Move the small videos panel (double click: reset)','Mover o painel dos vídeos pequenos (clique duplo: restaurar)');
  bar.title=bar.ariaLabel=label;bar.setAttribute('aria-valuemin',MIN);bar.setAttribute('aria-valuemax',MAX);
  bar.innerHTML='<i></i>';
  const apply=()=>{stage.style.setProperty('--msplit',v+'%');stage.style.setProperty('--msf',v/100);bar.setAttribute('aria-valuenow',Math.round(v));};
  const save=()=>localStorage.setItem('mosaicSplit_'+mosaicLayout,String(Math.round(v*10)/10));
  bar.addEventListener('pointerdown',event=>{
    if(event.button!==0)return;event.preventDefault();bar.setPointerCapture(event.pointerId);bar.classList.add('dragging');stage.classList.add('splitting');
    const move=e=>{const r=stage.getBoundingClientRect();const f=dir==='col'?(e.clientX-r.left-10)/Math.max(1,r.width-20):(e.clientY-r.top-10)/Math.max(1,r.height-20);v=Math.max(MIN,Math.min(MAX,f*100));apply();};
    const up=()=>{bar.removeEventListener('pointermove',move);bar.removeEventListener('pointerup',up);bar.removeEventListener('pointercancel',up);bar.classList.remove('dragging');stage.classList.remove('splitting');save();};
    bar.addEventListener('pointermove',move);bar.addEventListener('pointerup',up);bar.addEventListener('pointercancel',up);
  });
  bar.addEventListener('keydown',event=>{
    const back=dir==='col'?'ArrowLeft':'ArrowUp',fwd=dir==='col'?'ArrowRight':'ArrowDown';
    if(event.key===back||event.key===fwd){event.preventDefault();event.stopPropagation();v=Math.max(MIN,Math.min(MAX,v+(event.key===fwd?2:-2)));apply();save();}
  });
  bar.addEventListener('dblclick',()=>{v=def;apply();save();});
  apply();stage.append(bar);
}
// Re-roll ONE mosaic tile with a random video; the other tiles keep playing untouched.
async function rerollSlot(i){
  const stage=$('stage'),old=stage.children[i];
  if(!mosaic||browsing||!old)return;
  const all=filteredEntries(),noVideos=!all.some(({entry})=>!entry.gif&&!entry.photo);   // a folder of photos only re-rolls with photos
  const pool=all.filter(({entry})=>(noVideos||(!entry.gif&&!entry.photo))&&!slots.includes(entry));
  if(!pool.length){toast(t('empty'));return;}
  const orient=diceOrient();
  let pick;
  if(orient==='all')pick=pool[Math.floor(Math.random()*pool.length)];
  else{
    pick=await pickByOrient(pool,orient);
    if(!mosaic||browsing||stage.children[i]!==old)return;
    if(!pick){toast(orient==='tall'?loaderText('No encontré otro vertical','No other vertical video found','Não achei outro vertical'):loaderText('No encontré otro horizontal','No other horizontal video found','Não achei outro horizontal'));return;}
  }
  for(const video of old.querySelectorAll('video')){video.removeAttribute('src');video.load();}
  const was=slots[i];
  slots[i]=pick.entry;
  if(was&&swapSlots(was.id,slots[i].id)){keepListScroll=true;renderList();}   // the library list swaps just that card too
  old.replaceWith(buildTile(i));
  fitColumns();
}
const MB=1048576;
const SIZE_LIMITS=[30*MB,50*MB,100*MB,300*MB,500*MB,1024*MB,2048*MB,5120*MB];
const FILTER_PREFS=['search','sort','size','sizeMin','sizeMax','date','type','nested','images','shuffleLoad'];
const UNITS={'':MB,k:1024,kb:1024,m:MB,mb:MB,g:1024*MB,gb:1024*MB,t:1024*1024*MB,tb:1024*1024*MB};
function parseSize(text){
  const m=/^\s*(\d+(?:[.,]\d+)?)\s*([a-z]*)\s*$/i.exec(text||'');
  if(!m||!(m[2].toLowerCase() in UNITS))return null;
  return Number(m[1].replace(',','.'))*UNITS[m[2].toLowerCase()];
}
function syncSizeRange(){$('sizeRange').hidden=$('size').value!=='custom';}
function saveFilterPreference(id){
  const control=$(id);
  localStorage.setItem('filter.'+id,control.type==='checkbox'?String(control.checked):control.value);
}
function restoreFilterPreferences(){
  // the filters themselves start clean on every launch (so an old size or date limit never hides videos by surprise); the options (sort, subfolders, shuffle on load...) are remembered
  for(const id of ['search','size','sizeMin','sizeMax','date','type'])localStorage.removeItem('filter.'+id);
  localStorage.removeItem('xDiceOrient');localStorage.removeItem('xOrient');
  for(const id of FILTER_PREFS){
    const saved=localStorage.getItem('filter.'+id);
    if(saved===null)continue;
    const control=$(id);
    if(control.type==='checkbox')control.checked=saved==='true';
    else if(id==='search'||id==='sizeMin'||id==='sizeMax'||[...control.options].some(option=>option.value===saved))control.value=saved;
  }
}
function sizeBand(bytes){let i=0;while(i<SIZE_LIMITS.length&&bytes>=SIZE_LIMITS[i])i++;return i;}
let prepared=null,pairs=[],memoKey='',memoGrid=null,memoResult=[];
function prepare(){
  if(prepared===entries)return;
  prepared=entries;memoKey='';
  pairs=entries.map((entry,i)=>{
    entry.lower=entry.name.toLowerCase();
    entry.kind=entry.photo?'photo':entry.gif?'gif':'video';
    entry.band=sizeBand(entry.bytes);
    return {entry,i};
  });
}
function filteredEntries(){
  prepare();
  const query=$('search').value.toLowerCase();
  const days=Number($('date').value)||0;
  const size=$('size').value;
  const custom=size==='custom';
  const minBytes=custom?parseSize($('sizeMin').value):null,maxBytes=custom?parseSize($('sizeMax').value):null;
  const type=$('type').value;
  const order=$('sort').value;
  // photos found on demand only show in the modes that ask for them: the wall, and Masonry while its "Fotos" toggle is on
  const photoFolder=sessionPhotos!==''&&sessionPhotos===($('path').dataset.full||'');   // a folder of photos only: they are its content, in every mode
  const hidePhotos=extraPhotos&&!$('images').checked&&!photoFolder&&!(!browsing&&!mosaic&&(extraMode==='wall'||(extraMode==='masonry'&&photoWallOn())));
  // Masonry's photo mode (and Individual opened from it) lists and steps through the photos only, the same set the wall shows; the side Library list follows
  const photoOnly=!browsing&&!mosaic&&photoWallOn()&&(extraMode==='masonry'||(!extraMode&&!!returnView&&returnView.view==='masonry'));
  const key=[query,days,days?Math.floor(Date.now()/60000):0,size,minBytes,maxBytes,type,order,gridOrder.size,hidePhotos,photoOnly].join('|');
  if(key===memoKey&&gridOrder===memoGrid)return memoResult;
  const band=size===''||custom?-1:Number(size);
  const ranged=custom&&(minBytes!==null||maxBytes!==null);
  const cutoff=days?Date.now()-days*86400000:0;
  let matches=pairs;
  if(photoOnly)matches=pairs.filter(({entry})=>entry.photo||entry.gif);
  else if(hidePhotos)matches=pairs.filter(({entry})=>!entry.photo);
  if(query||days||band>=0||type||ranged){
    matches=matches.filter(({entry})=>(!query||entry.lower.includes(query))&&(!days||entry.modified>=cutoff)&&(band<0||entry.band===band)&&(!ranged||((minBytes===null||entry.bytes>=minBytes)&&(maxBytes===null||entry.bytes<=maxBytes)))&&(!type||entry.kind===type));
  }
  let result=matches;
  if(order==='typeLarge'||order==='typeSmall'||order==='largeType'||order==='smallType'||order==='typeNew'){
    result=matches===pairs?pairs.slice():matches;
    const sizeDirection=order==='typeSmall'||order==='smallType'?1:-1;
    result.sort(({entry:a},{entry:b})=>{
      const primary=order==='largeType'||order==='smallType'?sizeDirection*(a.bytes-b.bytes):a.kind.localeCompare(b.kind);
      if(primary)return primary;
      if(order==='typeNew')return b.modified-a.modified;
      return order==='largeType'||order==='smallType'?a.kind.localeCompare(b.kind):sizeDirection*(a.bytes-b.bytes);
    });
  }else if(order==='shuffle'){
    const rank=match=>gridOrder.get(match.entry.id)??Infinity;
    result=matches.slice().sort((a,b)=>rank(a)-rank(b));
  }else if(order!=='name'){
    result=matches===pairs?pairs.slice():matches;
    result.sort(({entry:a},{entry:b})=>{
      if(order==='new')return b.modified-a.modified;
      if(order==='old')return a.modified-b.modified;
      if(order==='large')return b.bytes-a.bytes;
      return a.bytes-b.bytes;
    });
  }
  memoKey=key;memoGrid=gridOrder;memoResult=result;
  return result;
}

let gridOrder=new Map();
// two videos trade places in the shuffled order (the library list keeps every other card where it was); false when the order is not a shuffle
function swapSlots(aId,bId){
  if($('sort').value!=='shuffle')return false;
  const ra=gridOrder.get(aId),rb=gridOrder.get(bId);
  if(ra===undefined||rb===undefined)return false;
  gridOrder=new Map(gridOrder);gridOrder.set(aId,rb);gridOrder.set(bId,ra);
  return true;
}
function shuffle(items){
  for(let i=items.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [items[i],items[j]]=[items[j],items[i]];
  }
  return items;
}
const masonryPhotoWall=()=>!browsing&&!mosaic&&extraMode==='masonry'&&photoWallOn();
const diceOrient=()=>localStorage.xDiceOrient||'all';
// the same capsule next to the mosaic dice and next to the top dice of the full-screen modes
const topOrientMosaic=buildDiceOrient(),topOrientModes=buildDiceOrient();
topOrientMosaic.id='mosaicOrient';topOrientModes.id='topOrient';topOrientMosaic.hidden=topOrientModes.hidden=true;
$('mosaicDice').after(topOrientMosaic);$('dice').after(topOrientModes);
// orientation of the next random video: any / horizontal / vertical (remembered), shared by every dice that swaps a single video
function buildDiceOrient(){
  const orientGroup=document.createElement('div');orientGroup.className='dice-orient';orientGroup.setAttribute('role','group');
  orientGroup.setAttribute('aria-label',loaderText('Orientación del próximo video','Orientation of the next video','Orientação do próximo vídeo'));
  const ORIENT=[['all',loaderText('Cualquiera','Any','Qualquer'),'<rect x="2" y="6" width="8" height="12" rx="1.6"/><rect x="12" y="6" width="10" height="12" rx="1.6" opacity=".55"/>'],
    ['wide',loaderText('Horizontal','Horizontal','Horizontal'),'<rect x="3" y="7" width="18" height="10" rx="2"/>'],
    ['tall',loaderText('Vertical','Vertical','Vertical'),'<rect x="7" y="3" width="10" height="18" rx="2"/>']];
  const paintOrient=()=>{for(const b of orientGroup.children)b.setAttribute('aria-pressed',String(b.dataset.v===diceOrient()));};
  for(const [v,label,glyph] of ORIENT){
    const b=document.createElement('button');b.type='button';b.dataset.v=v;b.title=b.ariaLabel=label;
    b.innerHTML='<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">'+glyph+'</svg>';
    b.onclick=event=>{event.stopPropagation();localStorage.xDiceOrient=v;for(const x of orientGroup.children)x.setAttribute('aria-pressed',String(x.dataset.v===v));for(const g of document.querySelectorAll('.dice-orient'))for(const x of g.children)x.setAttribute('aria-pressed',String(x.dataset.v===v));};
    orientGroup.append(b);
  }
  paintOrient();
  return orientGroup;
}
const orientCache=new Map();
function entryRatio(entry){
  if(orientCache.has(entry.id))return Promise.resolve(orientCache.get(entry.id));
  return new Promise(resolve=>{
    const probe=makeMedia(entry,true);let done=false;
    const end=r=>{if(done)return;done=true;clearTimeout(timer);try{probe.removeAttribute('src');probe.load();}catch{}if(r)orientCache.set(entry.id,r);resolve(r||0);};
    const timer=setTimeout(()=>end(0),3000);
    probe.preload='metadata';probe.muted=true;
    if(probe.tagName==='IMG')probe.addEventListener('load',()=>end(probe.naturalWidth?probe.naturalHeight/probe.naturalWidth:0),{once:true});
    else probe.addEventListener('loadedmetadata',()=>end(probe.videoWidth?probe.videoHeight/probe.videoWidth:0),{once:true});
    probe.addEventListener('error',()=>end(0),{once:true});
  });
}
// a random video of the wanted shape (tall: taller than wide); looks at a few candidates and gives up kindly
async function pickByOrient(candidates,orient){
  const pool=candidates.slice();
  for(let tries=0;tries<18&&pool.length;tries++){
    const at=Math.floor(Math.random()*pool.length),match=pool.splice(at,1)[0];
    const entry=match.entry||match,ratio=await entryRatio(entry);
    if(ratio&&(orient==='tall'?ratio>1:ratio<=1))return match;
  }
  return null;
}
let diceBusy=false;
async function playerDice(){
  const orient=diceOrient();
  if(diceBusy)return;
  diceBusy=true;document.querySelector('.dice-btn')?.classList.add('busy');
  try{
    const cur=entries[index],onPhoto=Boolean(cur&&(cur.gif||cur.photo));   // a photo in Individual swaps for another photo
    const pool=filteredEntries().filter(({entry})=>(onPhoto?(entry.gif||entry.photo):(!entry.gif&&!entry.photo))&&entry!==cur);
    const pick=orient==='all'?(pool.length?pool[Math.floor(Math.random()*pool.length)]:null):await pickByOrient(pool,orient);
    if(!pick){toast(orient==='tall'?loaderText('No encontré otro vertical','No other vertical video found','Não achei outro vertical'):loaderText('No encontré otro horizontal','No other horizontal video found','Não achei outro horizontal'));return;}
    const was=entries[index]&&entries[index].id,swapped=was&&swapSlots(was,pick.entry.id);   // the new video takes the place of the old one in the list
    index=pick.i;activeId=pick.entry.id;mosaic=false;browsing=false;render();
    if(swapped){keepListScroll=true;renderList();}else try{markCurrent();}catch{}
  }finally{diceBusy=false;document.querySelector('.dice-btn')?.classList.remove('busy');}
}
$('dice').onclick=()=>{
  // the top dice shuffles everything, the video being watched included (a player's own dice swaps just that video)
  if(!browsing&&!mosaic&&document.querySelector('.x-lightbox')&&window.xLightboxReshuffle&&window.xLightboxReshuffle())return;
  // in Masonry's photo mode the dice picks among the photos (there are no videos in that set)
  const photoWall=masonryPhotoWall();
  const all=filteredEntries(),noVideos=!all.some(({entry})=>!entry.gif&&!entry.photo);
  const pool=all.filter(({entry})=>photoWall||noVideos||(!entry.gif&&!entry.photo));
  if(!pool.length)return;
  if(browsing)returnView={view:'library',scroll:$('list').scrollTop};
  const others=pool.filter(({entry})=>entry!==entries[index]);
  const pick=(others.length?others:pool)[Math.floor(Math.random()*(others.length||pool.length))];
  index=pick.i;
  shuffleLibrary(undefined,pick.entry.id);
  mosaic=false;browsing=false;render();
};
let mosaicSource='';
function syncMosaic(){
  let ordered=filteredEntries().map(match=>match.entry);
  if($('sort').value==='shuffle'){const videos=ordered.filter(entry=>!entry.gif&&!entry.photo);if(videos.length)ordered=videos;}   // a folder with no videos fills the mosaic with its photos
  // a slot holding something the filters no longer allow (photos after turning images off) is emptied
  const allowed=new Set(filteredEntries().map(match=>match.entry.id));
  if(slots.some(entry=>entry&&!allowed.has(entry.id)))slots=slots.map(entry=>entry&&allowed.has(entry.id)?entry:null);
  const source=ordered.map(entry=>entry.id).join(',');
  if(source!==mosaicSource){
    slots=ordered.slice(0,Number($('count').value));
    mosaicSource=source;
  }
  return ordered;
}

// one elegant spinner for anything that is still loading (skin colors, honours reduced motion)
function spinWhileLoading(host,media){
  if(!host||!media||media._spun)return;
  const video=media.tagName==='VIDEO';
  if(video?media.readyState>=2:(media.complete&&media.naturalWidth>0))return;
  media._spun=true;
  const spinner=document.createElement('span');spinner.className='gv-spin';spinner.setAttribute('aria-hidden','true');
  // read the style from the host's own window (a detached player lives in another one); a host not yet in the page is left alone:
  // pinning it to position:relative then overrode the player's full-screen placement until the video loaded (the "closes and reopens" flash)
  const position=host.isConnected?(host.ownerDocument.defaultView||window).getComputedStyle(host).position:'relative';
  const wasStatic=position==='static'||position==='';
  if(wasStatic)host.style.position='relative';
  host.append(spinner);
  const stop=()=>{spinner.remove();if(wasStatic)host.style.position='';for(const ev of events)media.removeEventListener(ev,stop);clearTimeout(timer);};
  const events=video?['loadeddata','seeked','error']:['load','error'];
  for(const ev of events)media.addEventListener(ev,stop);
  const timer=setTimeout(stop,25000);
}
var masonryTopOnce=false;   // the wall was just reshuffled with nobody leading: it opens from the top
function shuffleLibrary(exclude,firstId){
  if(firstId===false)masonryTopOnce=true;
  const ids=shuffle(entries.map(entry=>entry.id));
  // the video in the foreground (or the one just picked) leads the new order everywhere
  // firstId===false: nobody leads (the Masonry wall reshuffles every card, including the highlighted one)
  const lead=firstId===false?null:typeof firstId==='string'?firstId:(!browsing&&!mosaic&&entries[index]?entries[index].id:null);
  if(lead){const at=ids.indexOf(lead);if(at>0){ids.splice(at,1);ids.unshift(lead);}}
  if(typeof exclude==='string'){
    const first=ids.indexOf(exclude);
    if(first>=0){ids.splice(first,1);ids.push(exclude);}
  }
  gridOrder=new Map(ids.map((id,i)=>[id,i]));
  $('sort').value='shuffle';
  saveFilterPreference('sort');
  mosaicSource='';
  syncMosaic();
  if(browsing||mosaic){const first=filteredEntries()[0];if(first)index=first.i;}
  renderList();
  // a reshuffled library starts from its top: now if the list is on screen, otherwise the next time Library is opened
  libraryToTop=!browsing;
  if(browsing)$('list').scrollTop=0;
}
let libraryToTop=false;
// the dice on a library card: just that card trades places with another of its kind, everywhere it shows (list, wall, mosaic); nothing else moves
function rollCard(entry){
  const all=filteredEntries();
  const still=!!(entry.gif||entry.photo);
  const pool=all.filter(match=>match.entry!==entry&&(still?(match.entry.gif||match.entry.photo):(!match.entry.gif&&!match.entry.photo)));
  if(!pool.length){toast(t('empty'));return;}
  const pick=pool[Math.floor(Math.random()*pool.length)];
  if(!swapSlots(entry.id,pick.entry.id)){toast(loaderText('Ordena la biblioteca en modo aleatorio para cambiar una tarjeta','Sort the library as shuffled to swap a card','Ordene a biblioteca como aleatória para trocar um cartão'));return;}
  if(slots.includes(entry))slots=slots.map(slot=>slot===entry?pick.entry:slot);
  if(typeof window.xWallSwap==='function'&&!browsing&&!mosaic)window.xWallSwap(entry,pick.entry);
  const wasCurrent=entry.id===activeId;
  if(wasCurrent){index=pick.i;activeId=pick.entry.id;}
  keepListScroll=true;renderList();
  if(mosaic&&!browsing)render();
}
// the side panel's dice shuffles the panel and the grid (wall, mosaic, strip); the video being watched is left alone
$('gridDice').onclick=()=>{
  if(mosaic||browsing){shuffleLibrary();if(mosaic)render();return;}
  const root=document.querySelector('#stage .xmode');
  const viewing=Boolean(document.querySelector('.x-lightbox'));
  const wholeWall=extraMode==='wall'||(extraMode==='masonry'&&!viewing);   // nothing is being watched there: no card has to lead
  shuffleLibrary(undefined,wholeWall?false:entries[index]?.id);
  masonryTopOnce=false;
  if(root?._reorder)root._reorder();else refreshStage();
};
$('mosaicDice').onclick=async()=>{
  // the library (right panel) and the mosaic itself are both reshuffled: every tile gets a new video of the chosen shape
  shuffleLibrary();
  const orient=diceOrient(),count=Number($('count').value);
  syncMosaic();
  let pool=filteredEntries().filter(({entry})=>!entry.gif&&!entry.photo);
  if(!pool.length)pool=filteredEntries();
  pool=shuffle(pool.slice());
  const picks=[];
  if(orient==='all')for(const m of pool.slice(0,count))picks.push(m.entry);
  else{
    const used=new Set();
    for(let k=0;k<count;k++){
      const left=pool.filter(({entry})=>!used.has(entry.id));
      const pick=await pickByOrient(left,orient);
      if(pick){picks.push(pick.entry);used.add(pick.entry.id);}
    }
    if(!mosaic)return;
  }
  if(picks.length)slots=picks.concat(slots.slice(picks.length));
  render();
};

function formatSelectionBytes(bytes){
  if(bytes<1024)return bytes+' B';
  const units=['KB','MB','GB','TB'];let value=bytes;
  for(const unit of units){value/=1024;if(value<1024||unit==='TB')return value.toFixed(value>=10?1:2)+' '+unit;}
}
function paintSelection(){
  const selected=selectedIds.size;
  $('deleteSelected').disabled=!selected;
  $('deleteSelected').innerHTML=icon('trash',16)+' '+selected;
  $('deleteSelected').title=t('deleteSelected');$('deleteSelected').ariaLabel=t('deleteSelected');
  const selectedBytes=entries.reduce((sum,entry)=>sum+(selectedIds.has(entry.id)?(entry.bytes||0):0),0);
  $('selectionSize').textContent=selected+' '+t('selectedItems')+' · '+formatSelectionBytes(selectedBytes);
  $('selectionSize').hidden=!selectionMode;
  const visible=filteredEntries();
  const all=visible.length>0&&visible.every(({entry})=>selectedIds.has(entry.id));
  $('selectAll').textContent=all?t('deselectAll'):t('selectAll');
  $('selectAll').setAttribute('aria-pressed',all);
}
$('selectMode').onclick=()=>{
  selectionMode=!selectionMode;
  if(!selectionMode)selectedIds.clear();
  renderList();
};
$('selectAll').onclick=()=>{
  const visible=filteredEntries().map(({entry})=>entry.id);
  const all=visible.length>0&&visible.every(id=>selectedIds.has(id));
  for(const id of visible)if(all)selectedIds.delete(id);else selectedIds.add(id);
  renderList();
};
let pendingTrashId='';
$('trashCurrentDialog').addEventListener('close',async()=>{
  if($('trashCurrentDialog').returnValue!=='trash')return;
  const id=pendingTrashId;pendingTrashId='';if(!id)return;
  const orderBefore=filteredEntries().map(({entry})=>entry);
  const removedAt=orderBefore.findIndex(entry=>entry.id===id);
  const watching=entries[index];   // deleting some other file leaves the one on screen alone
  try{
    xGrabProgress(watching);releasePlayer();releasePlayer=()=>{};
    for(const video of $('stage').querySelectorAll('video')){video.pause();video.removeAttribute('src');video.load();}
    const miniHeld=[...miniWins].filter(w=>w.entry&&w.entry.id===id);   // detached players may be holding that very file
    for(const w of miniHeld)for(const video of w.body.querySelectorAll('video')){video.pause();video.removeAttribute('src');video.load();}
    await window.library.trashFile(id);
    entries=entries.filter(entry=>entry.id!==id);
    slots=slots.map(entry=>entry?.id===id?undefined:entry);
    const orderAfter=filteredEntries().map(({entry})=>entry);
    const next=orderAfter[removedAt<0?0:Math.min(removedAt,orderAfter.length-1)];
    index=watching&&watching.id!==id?entries.indexOf(watching):next?entries.indexOf(next):0;
    $('status').textContent=t('trashSuccess');
    render();renderList();
    for(const w of miniHeld){w.entry=null;miniDice(w);}
  }catch(error){$('status').textContent=errorText(error);render();}
});$('deleteSelected').onclick=()=>{
  if(!selectedIds.size)return;
  renderTrashSummary($('deleteMessage'),entries.filter(entry=>selectedIds.has(entry.id)));
  $('deleteDialog').returnValue='';
  $('deleteDialog').showModal();
};
$('deleteDialog').addEventListener('close',async()=>{
  if($('deleteDialog').returnValue!=='delete')return;
  const ids=[...selectedIds];
  $('deleteSelected').disabled=true;
  $('status').textContent=t('deleteSelected');
  try{
    const result=await window.library.deleteFiles(ids);
    const removed=new Set(result.deleted);
    entries=entries.filter(entry=>!removed.has(entry.id));
    for(const id of removed)selectedIds.delete(id);
    slots=slots.filter(entry=>!removed.has(entry.id));
    index=Math.min(index,Math.max(0,entries.length-1));
    $('status').textContent=result.failed.length?String(result.failed.length):entries.length+' '+t('files');
    memoKey='';
    render();renderList();
  }catch(error){$('status').textContent=errorText(error);}
  finally{$('deleteSelected').disabled=!selectedIds.size;}
});
$('top').onclick=()=>$('list').scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
// filters and the order also refresh the Carousel strip (only the strip: the video that is playing is left alone)
function refreshStage(){if(!browsing&&!mosaic&&extraMode==='carousel'&&typeof window.xCarouselSwap==='function')window.xCarouselSwap(true);}
for(const id of ['size','date','type'])$(id).onchange=()=>{saveFilterPreference(id);syncSizeRange();renderList();refreshStage();};
let sizeTimer=0;
for(const id of ['sizeMin','sizeMax'])$(id).oninput=()=>{saveFilterPreference(id);clearTimeout(sizeTimer);sizeTimer=setTimeout(()=>{renderList();refreshStage();},300);};
$('sort').onchange=()=>{
  saveFilterPreference('sort');
  if($('sort').value==='shuffle'&&!gridOrder.size){shuffleLibrary();return;}
  renderList();refreshStage();
};


/* context menu */
let ctxMenu=null,ctxFrom=null;
function closeCtx(){if(ctxMenu){ctxMenu.remove();ctxMenu=null;}}
function toast(text){
  document.querySelector('.toast')?.remove();
  const el=document.createElement('div');el.className='toast';el.textContent=text;document.body.append(el);
  setTimeout(()=>el.classList.add('out'),1400);setTimeout(()=>el.remove(),1800);
}
let ctxDoc=document;   // the window the last menu was opened in (a detached player is its own window)
function showCtx(event,title,items){
  event.preventDefault();event.stopPropagation();closeCtx();
  const menu=document.createElement('div');
  menu.className='ctxmenu';menu.setAttribute('role','menu');
  const head=document.createElement('div');head.className='ctx-title';head.textContent=title;menu.append(head);
  for(const item of items){
    if(item==='-'){const line=document.createElement('hr');menu.append(line);continue;}
    const button=document.createElement('button');
    button.type='button';button.setAttribute('role','menuitem');
    if(item.icon==='trash'){button.className='ctx-danger';menu.append(document.createElement('hr'));}   // set apart: never next to a harmless item
    button.innerHTML=icon(item.icon,16)+'<span></span>';
    button.querySelector('span').textContent=item.label;
    button.onclick=()=>{closeCtx();item.run();};
    menu.append(button);
  }
  // inside a full-screen element only that element is drawn, so the menu has to live there
  const d=(event&&event.target&&event.target.ownerDocument)||document;ctxDoc=d;
  (d.fullscreenElement||d.body).append(menu);
  menu.style.visibility='hidden';
  const dw=d.defaultView||window;
  const vw=d.documentElement.clientWidth||dw.innerWidth,vh=d.documentElement.clientHeight||dw.innerHeight;
  const w=menu.offsetWidth,h=menu.offsetHeight;
  let x=event.clientX,y=event.clientY;
  if(x+w>vw-6)x=Math.max(6,x-w);           // flips to the left of the pointer when it would not fit
  y=Math.max(6,Math.min(y,vh-h-6));        // stays at the pointer; only slides up as far as it needs to fit
  menu.style.left=x+'px';menu.style.top=y+'px';menu.style.visibility='';
  ctxMenu=menu;ctxFrom=event.target;
  menu.querySelector('button')?.focus({preventScroll:true});
}
function bindCtx(d){
  const win=d.defaultView||window;
  let swallow=0;
  d.addEventListener('pointerdown',event=>{if(ctxMenu&&!ctxMenu.contains(event.target)){closeCtx();if(event.button===0)swallow=performance.now();}},true);
  // the click that closes the menu only closes it (it does not also pause, open or select what was under it)
  d.addEventListener('click',event=>{if(swallow&&performance.now()-swallow<600){swallow=0;event.stopPropagation();event.preventDefault();}},true);
  d.addEventListener('contextmenu',event=>{ctxDoc=d;if(ctxMenu&&!ctxMenu.contains(event.target))closeCtx();},true);
  win.addEventListener('blur',closeCtx);win.addEventListener('resize',closeCtx);d.addEventListener('fullscreenchange',closeCtx);
  // only when what was clicked moves away: the side list scrolls by itself and is none of its business
  d.addEventListener('scroll',event=>{if(ctxMenu&&!ctxMenu.contains(event.target)&&(event.target===d||!ctxFrom||event.target.contains?.(ctxFrom)))closeCtx();},true);
  d.addEventListener('wheel',event=>{if(ctxMenu&&!ctxMenu.contains(event.target))closeCtx();},{capture:true,passive:true});
  d.addEventListener('keydown',event=>{
    if(!ctxMenu)return;
    if(event.key==='Escape'){closeCtx();event.preventDefault();event.stopPropagation();return;}
    event.stopPropagation();   // the keys belong to the menu while it is open, not to the player behind it
    if(event.key!=='ArrowDown'&&event.key!=='ArrowUp')return;
    event.preventDefault();
    const buttons=[...ctxMenu.querySelectorAll('button')];
    const at=buttons.indexOf(d.activeElement);
    buttons[(at+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length].focus();
  },true);
}
bindCtx(document);
const copyText=text=>navigator.clipboard.writeText(text).then(()=>toast(t('copied'))).catch(()=>{});
function gvConfirm({title,body,path,ok,cancel,doc=document}){
  return new Promise(resolve=>{
    const dlg=doc.createElement('dialog');dlg.className='gv-confirm';
    dlg.innerHTML='<form method="dialog"><h3></h3><p class="gc-body"></p><code class="gc-path"></code><div class="gc-actions"><button value="cancel" class="gc-cancel"></button><button value="ok" class="gc-ok"></button></div></form>';
    dlg.querySelector('h3').textContent=title;dlg.querySelector('.gc-body').textContent=body;dlg.querySelector('.gc-path').textContent=path||'';
    dlg.querySelector('.gc-path').hidden=!path;
    dlg.querySelector('.gc-cancel').textContent=cancel;dlg.querySelector('.gc-ok').textContent=ok;
    dlg.addEventListener('close',()=>{const yes=dlg.returnValue==='ok';dlg.remove();resolve(yes);});
    (doc.fullscreenElement||doc.body).append(dlg);dlg.showModal();dlg.querySelector('.gc-cancel').focus();   // Enter keeps the current library: the safe choice is the one under the cursor
  });
}
async function loadFolderOf(entry){
  const doc=ctxDoc&&ctxDoc.defaultView&&!ctxDoc.defaultView.closed?ctxDoc:document;
  const dir=await window.library.folderOf(entry.id);
  if(!dir)return;
  const same=($('path').dataset.full||'').replace(/[\\/]+$/,'')===dir.replace(/[\\/]+$/,'');
  const yes=await gvConfirm({
    title:loaderText('Cargar esta carpeta','Load this folder','Carregar esta pasta'),
    body:same?loaderText('Esta ya es la carpeta abierta. Se volverá a leer desde cero.','This is already the open folder. It will be read again from scratch.','Esta já é a pasta aberta. Será lida de novo do zero.'):loaderText('La biblioteca actual se reemplaza por el contenido de esta carpeta ('+entries.length+' archivos ahora).','The current library is replaced by the contents of this folder ('+entries.length+' files now).','A biblioteca atual será substituída pelo conteúdo desta pasta ('+entries.length+' arquivos agora).'),
    path:dir,ok:loaderText('Cargar carpeta','Load folder','Carregar pasta'),cancel:loaderText('Cancelar','Cancel','Cancelar'),doc});
  if(!yes)return;
  const target=await window.library.useFolderOf(entry.id);
  if(!target)return;
  closeAllMinis();
  setPath(target);$('clear').disabled=false;await scan();
}
function closeAllMinis(){if(typeof miniWins!=='undefined')for(const w of [...miniWins])miniClose(w);}
function commonItems(entry){
  const detach=[{icon:'detach',label:loaderText('Desacoplar','Detach','Desacoplar'),run:()=>openMini(entry)}];
  // inside a detached window of its own the menu also offers "always on top" (off by default)
  const own=typeof miniWins!=='undefined'?[...miniWins].find(w=>w.os&&w.os.document===ctxDoc):null;
  if(own)detach.push({icon:'detach',label:(own.pinned?'✓ ':'')+loaderText('Siempre encima','Always on top','Sempre por cima'),run:()=>miniSetPin(own,!own.pinned)});
  return ['-',...detach,
    {icon:'folder',label:entry.gif||entry.photo?loaderText('Cargar la carpeta de esta imagen','Load this image\'s folder','Carregar a pasta desta imagem'):loaderText('Cargar la carpeta de este video','Load this video\'s folder','Carregar a pasta deste vídeo'),run:()=>loadFolderOf(entry)},
    {icon:'folder',label:t('reveal'),run:()=>window.library.reveal(entry.id)},
    {icon:'copy',label:t('ctxCopyName'),run:()=>copyText(entry.name)},
    {icon:'copy',label:t('ctxCopyPath'),run:()=>copyText(entry.path)}];
}
// same wording and same question everywhere; the video is only used for the picture in the question
const trashItem=(entry,video)=>({icon:'trash',label:t('trashOne'),run:()=>askTrash(entry,video)});
function addToMosaic(entry){
  syncMosaic();
  const count=Number($('count').value);
  if(!slots.includes(entry)){
    const free=Array.from({length:count},(_,slot)=>slot).find(slot=>!slots[slot]);
    slots[free??0]=entry;
  }
  if(mosaic&&!browsing)render();
  toast(t('added'));
}
function libraryMenu(event,entry,open){
  showCtx(event,entry.name,[
    {icon:'open',label:t('ctxOpen'),run:open},
    {icon:'plus',label:t('ctxAdd'),run:()=>addToMosaic(entry)},
    ...commonItems(entry),trashItem(entry)]);
}
function tileMenu(event,tile,entry,slot){
  const items=[];
  if(mosaic){
    items.push({icon:'open',label:t('ctxOpen'),run:()=>openIndividual(entry,'mosaic',tile.querySelector('video')?.currentTime)});
    items.push({icon:'dice',label:t('ctxSwap'),run:()=>rerollSlot(slot)});
    items.push({icon:'close',label:t('ctxRemove'),run:()=>{slots[slot]=undefined;render();}});
  }
  items.push({icon:'expand',label:t('fullscreen'),run:()=>xPlayerFullscreen(true)});   // photos and GIFs too: the page goes full screen, never the tile
  showCtx(event,entry.name,[...items,...commonItems(entry),trashItem(entry,tile.querySelector('video,img'))]);
}
let releaseList = () => {};
let selectionMode=false;
const selectedIds=new Set();
let activeId='',centerOnce=false;
let revealRow=()=>{};   // scrolls the side list to a video without rebuilding it (set by renderList)
function markCurrent(){
  for(const row of document.querySelectorAll('#list .entry'))row.classList.toggle('current',row.dataset.id===activeId);
}
let libraryTotal=0;
function renderList(){
  const center=centerOnce;centerOnce=false;
  const keepTop=keepListScroll?$('list').scrollTop:0;keepListScroll=false;
  releaseList();
  const list=$('list');
  const matching=filteredEntries();
  libraryTotal=matching.length;
  $('selectMode').setAttribute('aria-pressed',selectionMode);
  $('selectAll').hidden=!selectionMode;
  $('deleteSelected').hidden=!selectionMode;
  paintSelection();
  $('total').textContent=matching.length;
  if(/^\d+ \S+$/.test($('status').textContent))$('status').textContent=entries.filter(e=>!e.photo||$('images').checked).length+' '+t('files');   // keep the top counter in step when images are toggled without a rescan
  $('top').hidden=true;
  const photoWall=masonryPhotoWall();
  const noVideos=!matching.some(({entry})=>!entry.gif&&!entry.photo);
  const videoCount=matching.filter(({entry})=>photoWall||noVideos||(!entry.gif&&!entry.photo)).length;   // in Masonry's photo mode the dice and shuffle work on the photos
  $('dice').disabled=videoCount===0;
  $('gridDice').disabled=videoCount<2;
  const spacer=document.createElement('div');
  spacer.className='library-spacer';
  list.replaceChildren(spacer);
  list.scrollTop=0;
  const mounted=new Map();
  let frame=0;
  let hovered=null;
  let lastScroll=0,idleTimer=0,spacerHeight=-1,layoutKey='',metrics=null,ratioTimer=0;
  let mPos=[],mKey='',mTotal=0;   // side Masonry: where every card sits (packed into the shortest column)

  function unmount(row){
    if(hovered===row)hovered=null;
    const media=row.querySelector('video,img');
    if(media){
      media.removeAttribute('src');
      if(media.tagName==='VIDEO') media.load();
    }
    row.remove();
  }

  function card(entry,i){
    const row=document.createElement('button');
    row.className='entry';row.draggable=true;row.dataset.id=entry.id;row.title=entry.name;
    row.classList.toggle('selected',selectedIds.has(entry.id));
    if(entry.id===activeId)row.classList.add('current');
    const title=document.createElement('span');
    title.textContent=entry.name;row.append(title);
    const meta=document.createElement('em');meta.textContent=bytesLabel(entry.bytes)+' · '+new Date(entry.modified).toLocaleDateString($('language').value);row.append(meta);
    const roll=document.createElement('span');roll.className='entry-dice';roll.setAttribute('role','button');roll.tabIndex=-1;
    roll.title=loaderText('Cambiar solo esta tarjeta','Swap just this card','Trocar só este cartão');roll.innerHTML=window.icon('dice',14);
    roll.onclick=event=>{event.stopPropagation();event.preventDefault();rollCard(entry);};roll.ondblclick=event=>event.stopPropagation();
    roll.draggable=false;roll.onpointerdown=event=>event.stopPropagation();row.append(roll);
    const badge=document.createElement('small');
    if(entry.gif)badge.textContent='GIF';else{setIcon(badge,entry.photo?'photo':'play',12);if(!entry.photo)badge.className='kind-play';}row.append(badge);
    row.ondragstart=event=>{if(xDragOut(event,entry.id))return;event.dataTransfer.setData('text/plain','entry:'+entry.id);};
    row.oncontextmenu=event=>libraryMenu(event,entry,()=>row.click());
    row.ondblclick=()=>{if(!browsing&&!mosaic&&!selectionMode&&extraMode==='masonry'&&typeof window.xMasonryFocus==='function')window.xMasonryFocus(entry,true);};
    row.onclick=()=>{
      if(selectionMode){if(selectedIds.has(entry.id))selectedIds.delete(entry.id);else selectedIds.add(entry.id);row.classList.toggle('selected',selectedIds.has(entry.id));paintSelection();return;}
      if(browsing){openIndividual(entry,'library');return;}
      if(!mosaic&&extraMode==='masonry'&&typeof window.xMasonryFocus==='function'&&window.xMasonryFocus(entry,false)){document.querySelectorAll('#list .entry.current').forEach(el=>el.classList.remove('current'));row.classList.add('current');return;}
      index=i;
      if(mosaic){
        const count=Number($('count').value);
        const empty=Array.from({length:count},(_,slot)=>slot).find(slot=>!slots[slot]);
        slots[empty??0]=entry;
      }
      render();
    };
    let media=null;
    row.attach=()=>{
      if(media)return media;
      media=makeMedia(entry,true);
      const learn=(w,h)=>{
        if(!w||!h)return;const r=h/w,old=sideRatios.get(entry.id);
        if(old&&Math.abs(old-r)<.02)return;
        sideRatios.set(entry.id,r);
        if(!browsing&&sideView==='masonry'){sideRatioVer++;clearTimeout(ratioTimer);ratioTimer=setTimeout(schedule,160);}
      };
      if(media.tagName==='VIDEO'){
        media.preload='metadata';
        media.addEventListener('loadedmetadata',()=>{
          learn(media.videoWidth,media.videoHeight);
          if(media.paused&&media.duration>0.15)media.currentTime=0.1;
        },{once:true});
      }else{media.decoding='async';media.addEventListener('load',()=>learn(media.naturalWidth,media.naturalHeight),{once:true});}
      row.prepend(media);spinWhileLoading(row,media);
      return media;
    };
    row.addEventListener('pointerenter',event=>{
      if(!browsing||event.pointerType==='touch')return;
      hovered=row;
      const media=row.attach();
      if(media.tagName==='VIDEO'){
        if(media.readyState>=1)media.currentTime=0;
        else media.load();
      }else if(entry.gif){
        media.removeAttribute('src');
        media.src=source(entry);
      }
      schedule();
    });
    row.addEventListener('pointerleave',()=>{
      if(hovered!==row)return;
      hovered=null;
      schedule();
    });
    return row;
  }

  function update(){
    frame=0;
    if(!matching.length) return;
    $('top').hidden=list.scrollTop<160;
    const width=list.clientWidth;
    if(!width) return;
    const gap=!browsing&&sideView==='masonry'?8:12;
    const cfg=layoutCfg();
    const strip=cfg.bottom||portraitWindow.matches;
    const scale=resolutionScale();
    const sv=browsing?'':sideView;
    const columns=sv==='masonry'?Math.max(1,Math.floor((width+gap)/(sideCell('masonry')+gap))):sv==='grid'?Math.max(1,Math.floor((width+gap)/(sideCell('grid')+gap))):sv==='cards'?Math.max(1,Math.floor((width+gap)/(sideCell('cards')+gap))):browsing?Math.max(1,Math.min(Math.round((portraitWindow.matches?cfg.cols[1]:cfg.cols[0])*scale),Math.floor((width+gap)/cfg.minCard))):(strip?Math.max(1,Math.floor((width+gap)/230)):1);
    const cardWidth=(width-gap*(columns-1))/columns;
    const height=sv==='masonry'?100:sv==='grid'?Math.round(cardWidth):sv==='cards'?Math.round(cardWidth*4/3):sv==='compact'?30:sv==='details'?66:browsing?Math.round(Math.min(cardWidth*cfg.ratio,cfg.maxHeight*scale)):52;
    const pitch=height+gap;
    const msn=sv==='masonry';
    if(msn){
      const key=columns+'|'+cardWidth+'|'+sideRatioVer+'|'+matching.length+'|'+(matching[0]?matching[0].entry.id:'');
      if(key!==mKey){
        mKey=key;
        // the wall's mix, in small: tall and wide shapes, some cards spanning two columns, never a hole
        const H=new Array(columns).fill(0),last=new Array(columns).fill(-1);mPos=new Array(matching.length);
        for(let i=0;i<matching.length;i++){
          const id=matching[i].entry.id;let hash=0;for(let k=0;k<id.length;k++)hash+=id.charCodeAt(k);
          const known=sideRatios.get(id),r=known||(1+(hash%7)*.12);   // before its size is known: a believable guess that varies
          const hh=xHash(id);let span=columns>=3&&(i===0||hh%100<34)?2:1,c=0,y=0;
          if(span===2){
            // the lowest pair that ends nearly level (not the most level pair: that one always won and everything piled into it)
            let best=-1,diff=1e9,bestHi=1e9;
            for(let k=0;k<columns-1;k++){const d=Math.abs(H[k]-H[k+1]),hi=Math.max(H[k],H[k+1]);if(d<=56&&hi<bestHi){bestHi=hi;diff=d;best=k;}}
            // a pair far above the shortest column would leave that column behind for good: a single card goes there instead
            if(best>=0&&bestHi-Math.min(...H)>cardWidth*1.4)best=-1;
            if(best<0)span=1;
            else{
              c=best;y=Math.max(H[c],H[c+1]);
              const grown=new Set();for(const k of [c,c+1]){const gapPx=y-H[k];if(gapPx>0&&last[k]>=0&&!grown.has(last[k])){grown.add(last[k]);mPos[last[k]].h+=gapPx;}}
            }
          }
          if(span===1){c=0;for(let k=1;k<columns;k++)if(H[k]<H[c])c=k;y=H[c];}
          const jit=.78+((hh>>>8)%100)/100*.62,jr=r<1.1?jit:.86+(jit-.78)/.62*.34;   // horizontal cards get a random height too: no tidy checkerboard
          const w=span===2?cardWidth*2+gap:cardWidth,ratio=span===2?Math.min(r,.8)*Math.min(jr,1.12):r*jr,h=Math.max(36,Math.round(w*ratio));
          mPos[i]={x:c*(cardWidth+gap),y,h,w};
          for(let k=c;k<c+span;k++){H[k]=y+h+gap;last[k]=i;}
        }
        // the end of the list: the last card of each short column stretches to end level with the tallest one
        {const top=Math.max(...H);for(let k=0;k<columns;k++){const i=last[k];if(i<0)continue;const p=mPos[i],extra=top-H[k];if(extra>0&&Math.abs(p.w-cardWidth)<1&&extra<=p.h*.9){p.h+=extra;H[k]=top;}}}
        mTotal=Math.max(0,Math.max(...H)-gap);
      }
    }
    metrics={columns,pitch,pos:msn?mPos:null};
    const rows=Math.ceil(matching.length/columns);
    const total=msn?mTotal:Math.max(0,rows*pitch-gap);
    if(total!==spacerHeight){spacerHeight=total;spacer.style.height=total+'px';}
    const nextKey=columns+'|'+cardWidth+'|'+height+'|'+(msn?mKey:'');
    const relayout=nextKey!==layoutKey;layoutKey=nextKey;
    const previews=$('preview').checked,scrolling=performance.now()-lastScroll<100;
    let pending=false,budget=6;
    const firstRow=Math.floor(list.scrollTop/pitch);
    const endRow=Math.ceil((list.scrollTop+list.clientHeight)/pitch);
    const start=firstRow*columns,end=Math.min(matching.length,endRow*columns);
    const visible=[];
    if(msn){const top=list.scrollTop,bottom=top+list.clientHeight;for(let i=0;i<mPos.length;i++){const p=mPos[i];if(p.y+p.h>=top&&p.y<=bottom)visible.push(i);}}   // half-cut cards count
    else for(let i=start;i<end;i++)visible.push(i);
    const want=new Set(visible);
    for(const [i,row] of mounted){
      if(!want.has(i)){unmount(row);mounted.delete(i);}
    }
    let playing=hovered&&browsing&&hovered.querySelector('video')?1:0,spend=0;
    for(const i of visible){
      let row=mounted.get(i);
      if(!row){
        const match=matching[i];
        row=card(match.entry,match.i);spacer.append(row);mounted.set(i,row);row.fresh=true;
      }
      if(row.fresh||relayout){
        row.fresh=false;
        if(msn){const p=mPos[i];Object.assign(row.style,{left:p.x+'px',top:p.y+'px',width:p.w+'px',height:p.h+'px'});}
        else Object.assign(row.style,{left:(i%columns)*(cardWidth+gap)+'px',top:Math.floor(i/columns)*pitch+'px',width:cardWidth+'px',height:height+'px'});
      }
      if(sv==='compact')continue;
      if(!row.querySelector('video,img')){
        if(scrolling||budget<=0)pending=true;
        else{budget--;row.attach();}
      }
      const video=row.querySelector('video');
      if(!video) continue;
      const priority=browsing&&hovered===row;
      // every card on screen moves, even the half-cut ones, also while scrolling; rows that leave the view are unmounted above, so only the visible ones cost anything
      const animate=!document.hidden&&(priority||previews);
      const cost=xPreviewCost(video);
      if(animate&&(priority||spend+cost<=X_PREVIEW_BUDGET||spend===0)){if(!priority){playing++;spend+=cost;}if(video.paused)video.play().catch(()=>{});}
      else {video.pause();if(video.readyState===1&&video.currentTime===0)video.currentTime=0.05;}
    }
    if(pending){clearTimeout(idleTimer);idleTimer=setTimeout(schedule,scrolling?120:40);}
  }
  function schedule(){
    if(!frame) frame=requestAnimationFrame(update);
  }
  revealRow=id=>{
    if(!metrics)return;
    const at=matching.findIndex(match=>match.entry.id===id);if(at<0)return;
    const p=metrics.pos&&metrics.pos[at],top=p?p.y:Math.floor(at/metrics.columns)*metrics.pitch,h=p?p.h:metrics.pitch;
    if(top<list.scrollTop||top+h>list.scrollTop+list.clientHeight)list.scrollTop=Math.max(0,top-(list.clientHeight-h)/2);
    update();
  };
  function scroll(){lastScroll=performance.now();schedule();}
  const resize=new ResizeObserver(schedule);
  resize.observe(list);
  list.addEventListener('scroll',scroll,{passive:true});
  document.addEventListener('visibilitychange',schedule);
  releaseList=()=>{
    cancelAnimationFrame(frame);clearTimeout(idleTimer);resize.disconnect();
    list.removeEventListener('scroll',scroll);
    document.removeEventListener('visibilitychange',schedule);
    for(const row of mounted.values())unmount(row);
  };
  if(!matching.length){
    const empty=document.createElement('p');
    empty.className='library-empty';empty.textContent=entries.length?'0':t('empty');
    list.replaceChildren(!entries.length&&!($('path').dataset.full||'')?libraryHero():empty);
    syncNoLibrary();
  }else{
    update();
    if(keepTop&&!center){list.scrollTop=keepTop;update();}
    if(center&&activeId){
      // bring the current video into view and highlight it; if the list has no size yet (panel just shown) try again on the next frames
      const reveal=tries=>{
        update();
        if(!metrics){if(tries<12)requestAnimationFrame(()=>reveal(tries+1));return;}
        const at=matching.findIndex(match=>match.entry.id===activeId);
        if(at>=0){
          const top=metrics.pos?(metrics.pos[at]?metrics.pos[at].y:0):Math.floor(at/metrics.columns)*metrics.pitch;
          list.scrollTop=Math.max(0,top-(list.clientHeight-metrics.pitch)/2);
          update();
        }
      };
      reveal(0);
    }
  }
}
window.library.onScanProgress(count=>{if(scanning){$('status').textContent=t('scanning')+' '+count;loaderCount(count);}});
let scanning=false,scanToken=0;
function scanControls(on){$('choose').disabled=false;$('clear').disabled=false;$('nested').disabled=!on;$('images').disabled=!on;$('reset').disabled=!on;}
let streamBuf=[],streamTimer=0,streamed=false,keepListScroll=false,holdForShuffle=false;
function startLoaded(list){
  entries=list;activeId='';
  selectedIds.clear();selectionMode=false;index=0;returnView=null;
  if($('shuffleLoad').checked){$('sort').value='shuffle';saveFilterPreference('sort');}
  reshuffle();
  rotations.clear();zooms.clear();
  const ordered=filteredEntries();
  index=ordered.length?ordered[0].i:0;   // the foreground follows the list order, so a shuffled load starts on a random video
  slots=ordered.slice(0,Number($('count').value)).map(({entry})=>entry);
}
function reshuffle(){
  if($('sort').value==='shuffle')gridOrder=new Map(shuffle(entries.map(entry=>entry.id)).map((id,i)=>[id,i]));
  else gridOrder.clear();
}
function flushStream(){
  streamTimer=0;
  if(!scanning||!streamBuf.length)return;
  const batch=streamBuf;streamBuf=[];
  if(!streamed){
    streamed=true;startLoaded(batch);
    $('status').textContent=entries.length+' '+t('files')+' …';
    render();renderList();if(typeof applySavedMode==='function')applySavedMode();
    loaderHide();
  }else{
    entries=entries.concat(batch);
    $('status').textContent=entries.length+' '+t('files')+' …';
    keepListScroll=true;renderList();
    if(refillSlots()&&mosaic&&!browsing)render();
  }
}
window.library.onScanBatch((token,batch)=>{
  if(!scanning||token!==scanToken||holdForShuffle)return;
  for(const item of batch)streamBuf.push(item);
  if(!streamTimer)streamTimer=setTimeout(flushStream,streamed?600:120);
});
/* ---- folder loading screen: a lens sweeps a field of ghost frames while the folder is read; it goes away when the first results show ---- */
const loader={el:null,num:null,title:null,sub:null,note:null,target:0,shown:0,raf:0,noteTimer:0,keep:()=>{}};
function loaderText(es,en,pt){learnText(es,en,pt);const lang=$('language').value;return lang==='en'?en:lang==='pt'?pt:es;}
// every text the app has shown is remembered in its three languages, so a change of language can translate what is already on screen
// (players, tooltips, detached windows) without building it again, which would restart the videos
const LANG_IDS=['es','en','pt'];
function learnText(...row){
  const maps=learnText.maps||(learnText.maps=[new Map(),new Map(),new Map()]);
  for(let i=0;i<3;i++){const m=maps[i];if(m.size>6000)m.clear();if(!m.has(row[i]))m.set(row[i],row);}
}
// errors of the main process arrive wrapped ("Error invoking remote method…") and always in Spanish
function errorText(error){
  const raw=String(error?.message||error).replace(/^Error invoking remote method '[^']*': (Error: )?/,'');
  return ({'Archivo no válido':loaderText('Archivo no válido','Invalid file','Arquivo inválido'),
    'El archivo ya no está disponible':loaderText('El archivo ya no está disponible','The file is no longer available','O arquivo não está mais disponível'),
    'El archivo ya no existe':loaderText('El archivo ya no existe','The file no longer exists','O arquivo não existe mais'),
    'El archivo está fuera de la carpeta seleccionada':loaderText('El archivo está fuera de la carpeta seleccionada','The file is outside the selected folder','O arquivo está fora da pasta selecionada')})[raw]||raw;
}
let shownLang='';
function translateShown(){
  const to=LANG_IDS.indexOf($('language').value),from=LANG_IDS.indexOf(shownLang);shownLang=LANG_IDS[to];
  if(from<0||from===to)return;
  keys.forEach((key,i)=>learnText(words.es[i],words.en[i],words.pt[i]));
  for(const table of [EMPTY_TEXT,MOSAIC_NAMES])for(const key of Object.keys(table.es))learnText(table.es[key],table.en[key],table.pt[key]);
  const old=learnText.maps[from],now=learnText.maps[to];
  const turn=text=>{
    const row=!now.has(text)&&old.get(text);if(row)return row[to];
    const at=text.indexOf(': '),head=at>0&&!now.has(text)&&old.get(text.slice(0,at));   // "Volume: 40%"
    return head?head[to]+text.slice(at):text;
  };
  const docs=[document];for(const w of (typeof miniWins!=='undefined'?miniWins:[]))if(w.os&&!w.os.closed)docs.push(w.os.document);
  for(const d of docs){
    for(const el of d.querySelectorAll('[title],[aria-label],[placeholder]'))for(const attr of ['title','aria-label','placeholder']){const v=el.getAttribute(attr),next=v&&turn(v);if(next&&next!==v)el.setAttribute(attr,next);}
    const walk=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT);
    for(let n=walk.nextNode();n;n=walk.nextNode()){
      const raw=n.nodeValue,text=raw.trim();if(!text||n.parentElement.closest('script,style,#path,.name,.x-caption strong,.x-pane-head strong,.ctx-title,[lang]:not(html)'))continue;
      const next=turn(text);if(next!==text)n.nodeValue=raw.replace(text,()=>next);
    }
  }
}
function loaderBuild(){
  const el=document.createElement('div');el.className='load-screen';el.setAttribute('role','status');el.setAttribute('aria-live','polite');el.hidden=true;
  // masonry-like field: a few frames span two rows, so the loader already looks like the wall that is coming
  const tall=new Set([1,4,6,9,12,15,18,21]);
  let tiles='';for(let i=0;i<24;i++)tiles+='<i style="--i:'+i+(tall.has(i)?';grid-row:span 2':'')+'"></i>';
  el.innerHTML='<div class="ls-field" aria-hidden="true"><div class="ls-tiles">'+tiles+'</div>'
    +'<div class="ls-sweep"><div class="ls-drift"><svg class="ls-lens" viewBox="0 0 120 120"><defs><linearGradient id="lsGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent-2)"/></linearGradient></defs>'
    +'<circle class="ls-glass" cx="50" cy="50" r="38"/><circle class="ls-ring" cx="50" cy="50" r="38"/><path class="ls-glint" d="M28 40a24 24 0 0 1 16-14"/><path class="ls-handle" d="M78 78l28 28"/></svg></div></div></div>'
    +'<div class="ls-copy"><strong class="ls-title"></strong><div class="ls-count"><b class="ls-num">0</b><span class="ls-sub"></span></div><p class="ls-note"></p></div>';
  document.body.append(el);
  loader.el=el;loader.num=el.querySelector('.ls-num');loader.title=el.querySelector('.ls-title');loader.sub=el.querySelector('.ls-sub');loader.note=el.querySelector('.ls-note');
  // always centred over the whole work area (#main: stage and side panel), whatever the layout is doing underneath
  const place=()=>{
    if(el.hidden)return;
    const r=$('main').getBoundingClientRect(),ok=r.width>200&&r.height>200;
    const x=ok?r.left:0,y=ok?r.top:0,w=ok?r.width:innerWidth,h=ok?r.height:innerHeight;
    el.style.left=x+'px';el.style.top=y+'px';el.style.width=w+'px';el.style.height=h+'px';
  };
  loader.place=place;addEventListener('resize',place);
  new ResizeObserver(place).observe($('main'));
}
function loaderTick(){
  loader.raf=0;
  if(!loader.el||loader.el.hidden)return;
  const diff=loader.target-loader.shown;
  loader.shown=Math.abs(diff)<1?loader.target:loader.shown+diff*.18;
  loader.num.textContent=Math.round(loader.shown).toLocaleString($('language').value==='en'?'en-US':$('language').value==='pt'?'pt-BR':'es-CL');
  if(loader.shown!==loader.target)loader.raf=requestAnimationFrame(loaderTick);
}
function loaderCount(n){loader.target=n;if(loader.el&&!loader.el.hidden&&!loader.raf)loader.raf=requestAnimationFrame(loaderTick);}
function loaderShow(){
  const full=$('path').dataset.full||'';
  const name=full.split(/[/\x5c]+/).filter(Boolean).pop()||full;
  if(!loader.el)loaderBuild();
  loader.title.textContent=loaderText('Revisando '+name,'Reading '+name,'Lendo '+name);
  loader.sub.textContent=loaderText('archivos encontrados','files found','arquivos encontrados');
  loader.note.textContent='';loader.note.classList.remove('on');
  loader.target=0;loader.shown=0;loader.num.textContent='0';
  loader.el.hidden=false;loader.el.classList.remove('out');loader.place();
  document.body.classList.add('is-loading');
  clearTimeout(loader.noteTimer);
  loader.noteTimer=setTimeout(()=>{if(loader.el.hidden)return;loader.note.textContent=loaderText('Las carpetas grandes o los discos que se usan poco tardan un poco más.','Big folders and disks that are rarely used take a little longer.','Pastas grandes ou discos pouco usados demoram um pouco mais.');loader.note.classList.add('on');},5000);
}
function loaderHide(){
  if(!loader.el||loader.el.hidden)return;
  clearTimeout(loader.noteTimer);cancelAnimationFrame(loader.raf);loader.raf=0;
  document.body.classList.remove('is-loading');
  loader.el.classList.add('out');
  setTimeout(()=>{if(loader.el.classList.contains('out')){loader.el.hidden=true;loader.el.classList.remove('out');}},260);
}
// a folder with photos and no videos opens in photos mode by itself (only for that folder: the saved preference stays "videos only")
var sessionPhotos='',autoSwitched=false,imagesBefore=null;
const photoWallOn=()=>localStorage.xMasonryPhotos==='1'||(sessionPhotos!==''&&sessionPhotos===($('path').dataset.full||''));
var lastAdaptPath='';
async function adaptToFolder(token){
  // only when a different folder is opened: turning a scan option on or off re-scans the same folder and must not move you anywhere
  const here=$('path').dataset.full||'';
  if(here===lastAdaptPath)return;
  lastAdaptPath=here;
  sessionPhotos='';
  if(autoSwitched){autoSwitched=false;if(typeof setMode==='function')setMode(localStorage.viewMode||'library',false);}   // the previous folder switched the mode for itself
  if(entries.some(entry=>!entry.gif&&!entry.photo))return;   // there are videos: everything stays as usual
  let photos=entries.filter(entry=>entry.gif||entry.photo);
  if(!photos.length&&!$('images').checked){
    const found=await window.library.scanPhotos($('nested').checked).catch(()=>[]);
    if(token!==scanToken||!found||!found.length)return;
    extraPhotos=true;entries=entries.concat(found);photos=found;
  }
  if(!photos.length)return;
  sessionPhotos=$('path').dataset.full||'';autoSwitched=true;
  if(imagesBefore===null)imagesBefore=$('images').checked;
  $('images').checked=true;   // for this folder the images are its content: the option shows it (the saved preference is untouched)
  if(typeof masonryShuffledToken!=='undefined')masonryShuffledToken=scanToken;
  shuffleLibrary(undefined,false);
  $('status').textContent=entries.length+' '+t('files');
  if(typeof setMode==='function')setMode('masonry',false);else{render();}
  renderList();
}
async function scan(){
  // leaving a photos-only folder: the images option goes back to what the user had saved
  if(sessionPhotos!==''&&sessionPhotos!==($('path').dataset.full||'')&&imagesBefore!==null){$('images').checked=imagesBefore;imagesBefore=null;}
  const token=++scanToken;
  loaderShow();
  extraPhotos=false;
  clearTimeout(streamTimer);streamTimer=0;streamBuf=[];streamed=false;
  holdForShuffle=$('shuffleLoad').checked||$('sort').value==='shuffle';   // shuffled loads show nothing until everything is shuffled, then start at the top
  scanning=true;$('status').textContent=t('scanning');
  scanControls(false);
  try{
    const found=await window.library.scan($('nested').checked,$('images').checked,token);
    if(token!==scanToken)return;
    clearTimeout(streamTimer);streamTimer=0;streamBuf=[];
    if(streamed){
      entries=found;reshuffle();   // non-shuffled order: keep what the user already sees
      if(!slots.length)slots=filteredEntries().slice(0,Number($('count').value)).map(({entry})=>entry);
      $('status').textContent=entries.length+' '+t('files');
      keepListScroll=false;renderList();$('list').scrollTop=0;
      if(refillSlots()&&mosaic&&!browsing)render();
    }else{
      startLoaded(found);
      $('status').textContent=entries.length+' '+t('files');render();renderList();if(typeof applySavedMode==='function')applySavedMode();
    }
    await adaptToFolder(token);
  }
  catch(error){$('status').textContent=errorText(error);}
  finally{if(token===scanToken){scanning=false;streamed=false;scanControls(true);loaderHide();}}
}
function setPath(target){
  const box=$('path');
  box.replaceChildren();
  box.dataset.full=target||'';
  syncNoLibrary();
  if(!target)lastAdaptPath='';   // a cleared folder opened again counts as a new one
  $('dockHandle').hidden=!target;
  if(!target)setDock(false);
  box.title=target||'';
  {const name=String(target||'').replace(/[\\/]+$/,'').split(/[\\/]/).pop()||String(target||'');document.title=target?target+' — GooseViewer':'GooseViewer';}   // the window shows the selected folder
  if(!target)return;
  box.setAttribute('role','button');box.tabIndex=0;
  box.onclick=()=>window.library.openFolder();
  box.onkeydown=event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();window.library.openFolder();}};
  const parts=target.split(/[/\x5c]+/).filter(Boolean);
  const name=parts.length>1?parts.pop():target;
  const parent=parts.length?target.slice(0,target.length-name.length).replace(/[/\x5c]+$/,''):'';
  const icon=document.createElement('span');icon.className='path-icon';icon.innerHTML=window.icon('folder',16);
  const text=document.createElement('span');text.className='path-text';
  const strong=document.createElement('strong');strong.textContent=name;text.append(strong);
  if(parent){const dim=document.createElement('small');dim.textContent=parent;text.append(dim);}
  const check=document.createElement('span');check.className='path-check';check.textContent='✓';
  box.append(icon,text,check);
}

const LAYOUTS=[
 ['classic',{es:['Biblioteca','La lista a un lado y el reproductor grande. El equilibrio de siempre.'],en:['Library','The list on one side and a big player. The everyday balance.'],pt:['Biblioteca','A lista de um lado e o reprodutor grande. O equilíbrio de sempre.']}],
 ['cinema',{es:['Cine','El reproductor a todo el ancho y la lista como tira inferior.'],en:['Cinema','The player at full width and the list as a bottom strip.'],pt:['Cinema','O reprodutor em largura total e a lista numa faixa inferior.']}],
 ['focus',{es:['Enfoque','Sin lista a la vista: el reproductor ocupa todo y la biblioteca sale al acercar el mouse al borde.'],en:['Focus','No list in sight: the player fills everything and the library slides out when the mouse reaches the edge.'],pt:['Foco','Sem lista à vista: o reprodutor ocupa tudo e a biblioteca surge ao aproximar o mouse da borda.']}],
 ['gallery',{es:['Galería','Un panel ancho con tarjetas grandes junto al reproductor: para explorar y elegir con calma.'],en:['Gallery','A wide panel with big cards next to the player: for browsing and choosing calmly.'],pt:['Galeria','Um painel largo com cartões grandes ao lado do reprodutor: para explorar e escolher com calma.']}]
];
const LAYOUT_CFG={
 classic:{minCard:150,ratio:1.48,maxHeight:330,cols:[6,4],map:{3:2,4:2,5:3,6:3,7:4,8:4,9:3,10:5,12:4,16:4},bottom:false,aspect:.5625},
 focus:{minCard:150,ratio:1.48,maxHeight:330,cols:[6,4],map:{3:2,4:2,5:3,6:3,7:4,8:4,9:3,10:5,12:4,16:4},bottom:false,aspect:.5625},
 gallery:{minCard:210,ratio:.9,maxHeight:360,cols:[5,3],bottom:false,aspect:.5625},
 cinema:{minCard:210,ratio:.5625,maxHeight:330,cols:[6,2],bottom:true,aspect:1.7778,spanLast:true}
};
let layout=LAYOUT_CFG[localStorage.layout]?localStorage.layout:'classic';   // the old Widescreen and Compact layouts became the Library one
document.documentElement.dataset.layout=layout;
document.documentElement.dataset.mirror=localStorage.layoutMirror==='1'?'1':'0';
// the side panel is on the other side (only where it is a side panel)
const mirrorOn=()=>document.documentElement.dataset.mirror==='1'&&layout!=='focus'&&!layoutCfg().bottom&&!portraitWindow.matches;
const sideCols=px=>mirrorOn()?px+'px minmax(0,1fr)':'minmax(0,1fr) '+px+'px';
const layoutCfg=()=>LAYOUT_CFG[layout]||LAYOUT_CFG.classic;
const portraitWindow=matchMedia('(orientation: portrait)');
function layoutPreview(id){
  const r=(cls,x,y,w,h)=>'<rect class="'+cls+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2.5" stroke-width=".8"/>';
  let body=r('bar',6,6,108,8);
  const grid=(x,y,w,h,cols,rows)=>{
    let out='';const gap=3,tw=(w-gap*(cols-1))/cols,th=(h-gap*(rows-1))/rows;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)out+=r('tile',x+i*(tw+gap),y+j*(th+gap),tw,th);
    return out;
  };
  if(id==='classic')body+=grid(6,18,78,52,2,2)+r('lib',88,18,26,52)+[0,1,2,3,4].map(i=>r('card',91,21+i*9.6,20,7)).join('');
  if(id==='focus')body+=grid(6,18,108,52,2,2)+r('lib',106,18,8,52);
  if(id==='gallery')body+=grid(6,18,56,52,1,2)+r('lib',66,18,48,52)+[0,1,2,3].map(i=>r('card',69+(i%2)*22,21+Math.floor(i/2)*24,20,21)).join('');
  if(id==='cinema')body+=grid(6,18,108,34,2,1)+r('lib',6,56,108,14)+[0,1,2,3,4].map(i=>r('card',9+i*21,58.5,18,9)).join('');
  return '<svg class="lp" viewBox="0 0 120 76" aria-hidden="true"><rect class="frame" x=".5" y=".5" width="119" height="75" rx="6" stroke-width="1"/>'+body+'</svg>';
}
// the library on the left or on the right
{
  const label=document.createElement('label');label.className='info-setting set-toggle layout-mirror';
  const box=document.createElement('input');box.type='checkbox';box.id='layoutMirror';box.checked=localStorage.layoutMirror==='1';
  const text=document.createElement('span');text.textContent=loaderText('Biblioteca a la izquierda','Library on the left','Biblioteca à esquerda');
  label.append(box,text);
  $('layoutGrid').after(label);
  box.onchange=()=>{
    localStorage.layoutMirror=box.checked?'1':'0';document.documentElement.dataset.mirror=box.checked?'1':'0';
    localStorage.removeItem('sideWidth');applyStrip();fitColumns();renderList();
  };
}
function buildLayoutGrid(){
  const column=Math.max(0,['es','en','pt'].indexOf($('language').value));
  const lang=['es','en','pt'][column];
  $('layoutGrid').replaceChildren(...LAYOUTS.map(([id,texts])=>{
    const item=document.createElement('button');
    item.type='button';item.setAttribute('role','radio');item.setAttribute('aria-checked',id===layout);
    item.innerHTML=layoutPreview(id);
    const name=document.createElement('strong');name.textContent=texts[lang][0];
    if(id===layout){const tick=document.createElement('span');tick.className='tick';tick.textContent='✓';name.append(tick);}
    const hint=document.createElement('small');hint.textContent=texts[lang][1];
    item.append(name,hint);
    item.onclick=()=>setLayout(id);
    return item;
  }));
}

/* resizable library strip (portrait and cinema layouts) */
const stripBounds=()=>({min:44,max:Math.max(120,$('main').clientHeight-150)});
function stripActive(){return !browsing&&(layoutCfg().bottom||portraitWindow.matches);}
const asideOff=()=>!browsing&&localStorage.asideOff==='1';
function toggleAside(force){
  localStorage.asideOff=(force??!asideOff())?'1':'0';
  applyStrip();render();
  // a hidden side panel decodes nothing; shown again, the list resumes by itself (or gets nudged)
  if(asideOff())for(const video of $('list').querySelectorAll('video'))video.pause();
  else $('list').dispatchEvent(new Event('scroll'));
}
function applyStrip(){
  const main=$('main'),split=$('stripSplit');
  const bottomEdge=layoutCfg().bottom||portraitWindow.matches;
  const off=asideOff();
  document.body.classList.toggle('aside-off',off);
  document.body.dataset.edge=bottomEdge?'bottom':'side';
  if(off){
    main.style.gridTemplateRows='minmax(0,1fr)';main.style.gridTemplateColumns='minmax(0,1fr)';
    split.hidden=true;$('sideSplit').hidden=true;
    return;
  }
  const active=stripActive();
  split.hidden=!active;
  const saved=Number(localStorage.stripHeight)||0;
  if(active&&saved){
    const {min,max}=stripBounds();
    main.style.gridTemplateRows='minmax(0,1fr) '+Math.max(min,Math.min(max,saved))+'px';
  }else main.style.gridTemplateRows='';
  const sideActive=!browsing&&layout!=='focus'&&!(layoutCfg().bottom||portraitWindow.matches);
  $('sideSplit').hidden=!sideActive;
  const savedWidth=Number(localStorage.sideWidth)||0;
  if(sideActive&&savedWidth){
    const {min,max}=sideBounds();
    main.style.gridTemplateColumns=sideCols(Math.max(min,Math.min(max,savedWidth)));
  }else main.style.gridTemplateColumns='';
}
const sideBounds=()=>({min:150,max:Math.max(200,$('main').clientWidth-260)});
function setSide(width){
  const {min,max}=sideBounds();
  const value=Math.round(Math.max(min,Math.min(max,width)));
  localStorage.sideWidth=value;
  $('main').style.gridTemplateColumns=sideCols(value);
}
function setStrip(height,save=true){
  const {min,max}=stripBounds();
  const value=Math.round(Math.max(min,Math.min(max,height)));
  if(save)localStorage.stripHeight=value;
  $('main').style.gridTemplateRows='minmax(0,1fr) '+value+'px';
}
(()=>{
  const split=$('stripSplit');
  let startY=0,startH=0,dragging=false;
  split.addEventListener('pointerdown',event=>{
    if(event.button!==0)return;
    dragging=true;startY=event.clientY;startH=document.querySelector('aside').getBoundingClientRect().height;
    try{split.setPointerCapture(event.pointerId);}catch{}
    split.classList.add('dragging');event.preventDefault();
  });
  split.addEventListener('pointermove',event=>{if(dragging)setStrip(startH-(event.clientY-startY));});
  const end=()=>{dragging=false;split.classList.remove('dragging');};
  split.addEventListener('pointerup',end);split.addEventListener('pointercancel',end);
  split.addEventListener('dblclick',()=>{localStorage.removeItem('stripHeight');applyStrip();});
  split.addEventListener('keydown',event=>{
    const step=event.shiftKey?96:32;
    const current=document.querySelector('aside').getBoundingClientRect().height;
    if(event.key==='ArrowUp'){setStrip(current+step);event.preventDefault();}
    else if(event.key==='ArrowDown'){setStrip(current-step);event.preventDefault();}
    else if(event.key==='Home'||event.key==='Escape'){localStorage.removeItem('stripHeight');applyStrip();}
  });
  const side=$('sideSplit');
  let startX=0,startW=0,dragSide=false;
  side.addEventListener('pointerdown',event=>{
    if(event.button!==0)return;
    dragSide=true;startX=event.clientX;startW=document.querySelector('aside').getBoundingClientRect().width;
    try{side.setPointerCapture(event.pointerId);}catch{}
    side.classList.add('dragging');event.preventDefault();
  });
  side.addEventListener('pointermove',event=>{if(dragSide)setSide(mirrorOn()?startW+(event.clientX-startX):startW-(event.clientX-startX));});
  const endSide=()=>{dragSide=false;side.classList.remove('dragging');};
  side.addEventListener('pointerup',endSide);side.addEventListener('pointercancel',endSide);
  side.addEventListener('dblclick',()=>{localStorage.removeItem('sideWidth');applyStrip();});
  side.addEventListener('keydown',event=>{
    const step=event.shiftKey?96:32;
    const current=document.querySelector('aside').getBoundingClientRect().width;
    const dir=mirrorOn()?-1:1;
    if(event.key==='ArrowLeft'){setSide(current+step*dir);event.preventDefault();}
    else if(event.key==='ArrowRight'){setSide(current-step*dir);event.preventDefault();}
    else if(event.key==='Home'||event.key==='Escape'){localStorage.removeItem('sideWidth');applyStrip();}
  });
  addEventListener('resize',applyStrip);
  portraitWindow.addEventListener('change',applyStrip);
})();
function setLayout(id){
  if(!LAYOUT_CFG[id])return;
  layout=id;document.documentElement.dataset.layout=id;localStorage.layout=id;
  // a workspace starts clean: the widths you dragged and a hidden panel are forgotten, so the change is what you see
  localStorage.removeItem('sideWidth');localStorage.removeItem('stripHeight');localStorage.asideOff='0';
  buildLayoutGrid();applyStrip();fitColumns();renderList();
}
const MOSAIC_LAYOUTS=['grid','wall','focus','stage','duo','center','hero','split','pip','cols2','cols3','cols4','rows','columns'];
const MOSAIC_NAMES={
 es:{grid:'Cuadrícula',wall:'Muro sin bordes',focus:'Destacada + lateral',stage:'Escenario + fila',duo:'Dúo + fila',center:'Centro + laterales',hero:'Héroe + mosaico',split:'Mitad + pila',pip:'Imagen en imagen',cols2:'2 por fila',cols3:'3 por fila',cols4:'4 por fila',rows:'Filas anchas',columns:'Columnas'},
 en:{grid:'Grid',wall:'Borderless wall',focus:'Featured + side',stage:'Stage + row',duo:'Duo + row',center:'Center + sides',hero:'Hero + mosaic',split:'Half + stack',pip:'Picture in picture',cols2:'2 per row',cols3:'3 per row',cols4:'4 per row',rows:'Wide rows',columns:'Columns'},
 pt:{grid:'Grade',wall:'Muro sem bordas',focus:'Destaque + lateral',stage:'Palco + linha',duo:'Duo + linha',center:'Centro + laterais',hero:'Herói + mosaico',split:'Metade + pilha',pip:'Imagem na imagem',cols2:'2 por linha',cols3:'3 por linha',cols4:'4 por linha',rows:'Linhas largas',columns:'Colunas'}
};
const MOSAIC_PREVIEW={center:[[1,1,2,2],[1,3,2,2],[3,1,2,4],[5,1,2,2],[5,3,2,2]],hero:[[1,1,3,3],[4,1,1,1],[5,1,2,1],[4,2,1,1],[5,2,2,1],[4,3,1,1],[1,4,2,1],[3,4,2,1]],split:[[1,1,3,4],[4,1,3,1],[4,2,3,1],[4,3,3,2]],pip:[[1,1,6,4],[4,3,2,2]],cols2:[[1,1,3,2],[4,1,3,2],[1,3,3,2],[4,3,3,2]],cols3:[[1,1,2,2],[3,1,2,2],[5,1,2,2],[1,3,2,2],[3,3,2,2],[5,3,2,2]],cols4:[[1,1,1,2],[2,1,2,2],[4,1,2,2],[6,1,1,2],[1,3,1,2],[2,3,2,2],[4,3,2,2],[6,3,1,2]],grid:[[1,1,2,2],[3,1,2,2],[5,1,2,2],[1,3,2,2],[3,3,2,2],[5,3,2,2]],wall:[[1,1,2,2],[3,1,2,2],[5,1,2,2],[1,3,2,2],[3,3,2,2],[5,3,2,2]],focus:[[1,1,4,4],[5,1,2,1],[5,2,2,1],[5,3,2,2]],stage:[[1,1,6,3],[1,4,2,1],[3,4,2,1],[5,4,2,1]],duo:[[1,1,3,3],[4,1,3,3],[1,4,2,1],[3,4,2,1],[5,4,2,1]],rows:[[1,1,6,1],[1,2,6,1],[1,3,6,1],[1,4,6,1]],columns:[[1,1,1,4],[2,1,1,4],[3,1,1,4],[4,1,1,4],[5,1,1,4],[6,1,1,4]]};
let mosaicLayout=MOSAIC_LAYOUTS.includes(localStorage.mosaicLayout)?localStorage.mosaicLayout:'grid';
const mosaicName=id=>(MOSAIC_NAMES[$('language').value]||MOSAIC_NAMES.es)[id];
function buildMosaicLayoutGrid(){
  $('mosaicLayoutGrid').replaceChildren(...MOSAIC_LAYOUTS.map(id=>{
    const button=document.createElement('button');
    button.type='button';button.className='mlayout';button.setAttribute('role','radio');
    button.setAttribute('aria-checked',id===mosaicLayout);
    const preview=document.createElement('span');preview.className='pv';
    for(const [c,r,cs,rs] of MOSAIC_PREVIEW[id]){const box=document.createElement('i');box.style.gridArea=r+'/'+c+'/span '+rs+'/span '+cs;preview.append(box);}
    if(id==='wall')preview.classList.add('flush');
    const name=document.createElement('span');name.textContent=mosaicName(id);
    button.append(preview,name);
    button.onclick=()=>{mosaicLayout=id;localStorage.mosaicLayout=id;$('mosaicLayoutDialog').close();if(mosaic&&!browsing)render();};
    return button;
  }));
}
function updateMosaicLayoutButton(){const label=t('mosaicLayout')+': '+mosaicName(mosaicLayout);$('mosaicLayoutBtn').title=label;$('mosaicLayoutBtn').setAttribute('aria-label',label);}
function fitColumns(){
  const stage=$('stage');
  const count=Number(stage.dataset.count)||1;
  const cfg=layoutCfg();
  const W=stage.clientWidth-20,H=stage.clientHeight-20;
  if(W<=0||H<=0)return;
  const gap=9,caption=28;
  let cols=1;
  if(count>1&&cfg.map){
    cols=cfg.map[count]||2;
    if(portraitWindow.matches)cols=Math.min(cols,2);
  }else if(count>1){
    let best=-1;
    for(let c=1;c<=Math.min(count,Math.max(1,Math.floor(W/130)));c++){
      const rows=Math.ceil(count/c);
      const w=(W-gap*(c-1))/c,h=(H-gap*(rows-1))/rows-caption;
      if(h<=0)continue;
      const vw=Math.min(w,h*cfg.aspect),area=vw*(vw/cfg.aspect);
      if(area>best*1.04){best=area;cols=c;}
    }
  }
  cols=Math.max(1,Math.min(cols,Math.floor((W+gap)/(110+gap))||1));
  const kind=stage.dataset.mosaic;
  const fixed={cols2:2,cols3:3,cols4:4,rows:1,columns:Math.min(count,Math.max(1,Math.floor((W+gap)/(110+gap))))}[kind];
  if(fixed)cols=fixed;
  stage.style.setProperty('--columns',cols);
  const tiles=[...stage.querySelectorAll('.tile')];
  for(const tile of tiles)tile.style.gridColumn='';
  if(cfg.spanLast&&(!kind||kind==='grid')&&cols===2&&count>1&&count%2===1&&tiles.length)tiles[tiles.length-1].style.gridColumn='1 / -1';
}
new ResizeObserver(()=>fitColumns()).observe($('stage'));
$('mosaicLayoutBtn').onclick=()=>{buildMosaicLayoutGrid();$('mosaicLayoutDialog').showModal();};
$('mosaicLayoutClose').onclick=()=>$('mosaicLayoutDialog').close();
$('mosaicLayoutDialog').addEventListener('click',event=>{if(event.target===$('mosaicLayoutDialog'))$('mosaicLayoutDialog').close();});
const ON_MAC=/Mac/.test(navigator.platform),APP_MOD=ON_MAC?'⌘':'Ctrl',ALT_KEY=ON_MAC?'⌥':'Alt',SHIFT_KEY=ON_MAC?'⇧':'Shift';
document.documentElement.classList.toggle('mac',ON_MAC);   // macOS-only styles
const HOTKEYS=[
 [['Space','K'],'hkPlay'],[['←','→'],'hkSeek5'],[['J','L'],'hkSeek10'],[['↑','↓'],'hkVol'],[['M'],'mute'],
 [['N','PgDn'],'hkNext'],[['P','PgUp'],'hkPrev'],[['1','…','9'],'hkPct'],[['Home','End'],'hkEnds'],[[',','.'],'hkFrame'],
 [['[',']'],'hkSpeed'],[['\\'],'hkSpeedReset'],[['+','−'],'hkZoom'],[['0'],'hkZoomReset'],[['↑','↓','←','→'],'hkPan'],
 [ON_MAC?['F']:['F','F11'],'fullscreen'],[['I'],'info'],[['O'],'rotate'],[['R'],'hkRerollOne'],[[SHIFT_KEY,'R'],'hkRerollAll'],[['T'],'repeatVideo'],[['B'],'hkPanel'],[['Esc'],'hkClose'],[['?','H'],'hkMap'],
 [[APP_MOD,'+','−'],'hkAppZoom'],[[APP_MOD,'0'],'hkAppZoomReset'],
 [[ALT_KEY,'1'],'hkGoLibrary'],[[ALT_KEY,'2'],'hkGoSingle'],[[ALT_KEY,'3'],'hkGoMosaic'],
 ...['4','5','6','7','8','9','0'].map((n,at)=>[[ALT_KEY,n],'@'+at])   // the extra modes, in the order of the menu (labels come from the modes themselves)
];
function buildHotkeys(){
  $('hotkeyMap').replaceChildren(...HOTKEYS.map(([combo,label])=>{
    const row=document.createElement('div');row.className='hotkey-row';
    const keysBox=document.createElement('span');keysBox.className='hotkey-keys';
    for(const [at,key] of combo.entries()){
      if(key==='…'){keysBox.append('…');continue;}
      if(at===1&&[ALT_KEY,SHIFT_KEY,APP_MOD].includes(combo[0]))keysBox.append('+');
      const cap=document.createElement('kbd');cap.textContent=key;keysBox.append(cap);
    }
    const text=document.createElement('span');
    text.textContent=label[0]==='@'?t('hkGoMode')+' '+MODES[Number(label.slice(1))].name():t(label);
    row.append(keysBox,text);return row;
  }));
}
$('rememberWin').onchange=()=>window.library.windowMemory?.($('rememberWin').checked);
$('settings').onclick=async()=>{buildLayoutGrid();buildInfoChecks();buildHotkeys();
  try{$('rememberWin').checked=await window.library.windowMemory?.()!==false;}catch{}
  $('settingsDialog').showModal();};
$('settingsClose').onclick=()=>$('settingsDialog').close();
$('settingsDialog').addEventListener('click',event=>{if(event.target===$('settingsDialog'))$('settingsDialog').close();});
function updateDock(){
  const collapsed=document.body.classList.contains('dock-collapsed');
  const label=t(collapsed?'showPanel':'hidePanel');
  $('dockToggle').title=label;$('dockToggle').setAttribute('aria-label',label);
  $('dockToggle').setAttribute('aria-expanded',!collapsed);
  $('dockToggle').querySelector('path').setAttribute('d',collapsed?'M5 9l7 7 7-7':'M5 15l7-7 7 7');
}
function setDock(collapsed){
  document.body.classList.toggle('dock-collapsed',collapsed);
  const tools=[$('settings'),$('fullscreen')];
  if(collapsed)$('navTools').append(...tools);else $('language').before(...tools);
  fitColumns();
  updateDock();
}
const CHEVRON='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>';
for(const id of ['asideHide','asideShow']){$(id).innerHTML=CHEVRON;$(id).onclick=()=>toggleAside();}
$('dockToggle').onclick=()=>setDock(!document.body.classList.contains('dock-collapsed'));
$('choose').onclick=async()=>{const target=await window.library.choose();if(target){setPath(target);$('clear').disabled=false;await scan();}};
$('shuffleLoad').onchange=()=>saveFilterPreference('shuffleLoad');
$('nested').onchange=event=>{saveFilterPreference(event.currentTarget.id);if($('path').dataset.full)scan();};
$('images').onchange=async event=>{
  saveFilterPreference('images');
  if(!$('images').checked)sessionPhotos='';   // the user turned images off by hand: this folder follows that too
  imagesBefore=null;
  if(!$('path').dataset.full)return;
  // photos already in memory are only a filter; otherwise (GIFs do not count: they are always listed) only the photos are scanned
  const was=$('stage').querySelector('.xmode');
  const keep=()=>{if(was)xRestore={scroll:was.scrollTop,shown:was._shown?was._shown():0};};
  let added=false;
  if(!entries.some(entry=>entry.photo)){
    const token=scanToken;
    const found=await window.library.scanPhotos($('nested').checked).catch(()=>[]);   // only the photos, not the whole folder again
    if(token!==scanToken)return;
    if(found.length&&!entries.some(entry=>entry.photo)){entries=entries.concat(found);extraPhotos=true;added=true;}   // a quick second click may have brought them already
  }
  if(!entries.some(entry=>entry.gif||entry.photo))return;
  if(!$('images').checked)extraPhotos=true;   // keep them loaded, hidden wherever photos are not wanted
  if(!added&&(!$('images').checked||!slots.some(Boolean))){mosaicSource='';slots=[];syncMosaic();}   // photos leaving the mosaic: refill it from what is allowed now
  keepListScroll=true;keep();render();renderList();
};
async function clearSelection(reset){
  $('choose').disabled=true;
  scanToken++;scanning=false;
  try{
    if(reset) await window.library.reset();
    else await window.library.clear();
    entries=[];extraPhotos=false;slots=[];index=0;if(reset)browsing=true;returnView=null;gridOrder.clear();rotations.clear();zooms.clear();mosaicSource='';
    setPath('');$('status').textContent='';$('search').value='';
    for(const id of ['size','date','type','sizeMin','sizeMax'])$(id).value='';syncSizeRange();
    $('search').value='';$('sort').value='name';
    if(!reset)for(const id of ['search','size','sizeMin','sizeMax','date','type','sort'])saveFilterPreference(id);
    $('clear').disabled=true;
    if(reset){
      localStorage.clear();
      playerVolume=1;playerMuted=false;repeatVideo=false;$('master').value='10';localStorage.masterVolume='10';localStorage.masterVolumeScale='10';masterMuted=false;localStorage.masterMuted='false';paintMaster();
      if(masterGain)masterGain.gain.value=1;
      $('language').value='es';
      $('nested').checked=true;$('images').checked=false;
      $('preview').checked=true;$('loop').checked=true;$('count').value='4';
      mosaic=false;
      setSkin('neon');
      setLayout('classic');
      localStorage.removeItem('stripHeight');localStorage.removeItem('sideWidth');
      localStorage.removeItem('zoomSet');setZoom(autoZoom(),false);$('language').dispatchEvent(new Event('change'));   // everything that follows the language hears about it
    }
    render();renderList();
  }catch(error){$('status').textContent=errorText(error);}
  finally{$('choose').disabled=false;$('nested').disabled=false;$('images').disabled=false;$('reset').disabled=false;}
}
$('clear').onclick=()=>clearSelection(false);
$('reset').onclick=()=>{
  $('resetDialog').returnValue='';
  $('resetDialog').showModal();
};
$('resetDialog').onclose=()=>{
  if($('resetDialog').returnValue==='reset') clearSelection(true);
};
$('browse').onclick=()=>{returnView=null;browsing=true;centerOnce=true;libraryToTop=false;render();renderList();};   // the selected card is brought into view only when it is further down; near the top the list starts at the top
$('single').onclick=()=>{browsing=false;mosaic=false;render();};
$('mosaic').onclick=()=>{
  const fromSingle=!browsing&&!mosaic;
  returnView=null;syncMosaic();
  const current=fromSingle?entries[index]:null;
  const playing=fromSingle?$('stage').querySelector('video')?.currentTime:0;
  if(current&&playing>0.3)resumeTimes.set(current.id,playing);
  if(current&&!slots.includes(current)){
    const count=Number($('count').value);
    const free=Array.from({length:count},(_,slot)=>slot).find(slot=>!slots[slot]);
    slots[free??0]=current;
  }
  browsing=false;mosaic=true;render();
  if(current)resumeTimes.delete(current.id);
};
$('count').onchange=()=>{for(let i=0;i<Number($('count').value);i++) if(!slots[i])slots[i]=filteredEntries()[i]?.entry;render();};
$('previous').onclick=()=>advance(-1);
$('next').onclick=()=>advance(1);
let searchTimer=0;
$('preview').onchange=renderList;$('search').oninput=()=>{saveFilterPreference('search');clearTimeout(searchTimer);searchTimer=setTimeout(()=>{renderList();refreshStage();},140);};
function setResolution(){document.documentElement.style.setProperty('--res',resolutionScale());}
addEventListener('resize',setResolution);setResolution();
function setZoom(value,manual=true){
  zoom=Math.max(96,Math.min(360,Math.round(value)));
  if(manual){localStorage.zoom=zoom;localStorage.zoomSet='1';}
  const root=document.documentElement;
  root.style.fontSize=zoom+'%';root.style.setProperty('--ui',zoom/120);
  $('zoom').textContent=Math.round(zoom/ZOOM_BASE)+'%';
}
// steps land on multiples of 10 % (105 → 100, not 95), so 100 % is always reachable
const stepZoom=dir=>{const p=Math.round(zoom/ZOOM_BASE)/10;setZoom((dir>0?Math.floor(p)+1:Math.ceil(p)-1)*10*ZOOM_BASE);};
$('minus').onclick=()=>stepZoom(-1);$('plus').onclick=()=>stepZoom(1);$('zoom').onclick=()=>{localStorage.removeItem('zoomSet');setZoom(autoZoom(),false);};
// Ctrl (or Cmd) with + / − / 0: the zoom of the whole app, from anywhere, also while typing or with a dialog open
document.addEventListener('keydown',event=>{
  if(!(event.ctrlKey||event.metaKey)||event.altKey)return;
  const key=event.key,code=event.code;
  const dir=key==='+'||key==='='||code==='NumpadAdd'?1:key==='-'||key==='_'||code==='NumpadSubtract'?-1:0;
  if(!dir&&key!=='0'&&code!=='Numpad0')return;
  event.preventDefault();event.stopPropagation();
  if(dir)stepZoom(dir);else $('zoom').click();
  toast('Zoom '+$('zoom').textContent);
},true);
function language(){localStorage.language=$('language').value;$('shuffleLoadText').textContent=({es:'Barajar al cargar',en:'Shuffle on load',pt:'Embaralhar ao carregar'})[$('language').value]||'Barajar al cargar';if(entries.length)$('status').textContent=entries.length+' '+t('files');document.documentElement.lang=$('language').value;for(const id of ['dice','top']){$(id).title=t(id);$(id).setAttribute('aria-label',t(id));}$('gridDice').title=t('shuffleGrid');$('gridDice').setAttribute('aria-label',t('shuffleGrid'));$('mosaicDice').title=t('shuffleGrid');$('mosaicDice').setAttribute('aria-label',t('shuffleGrid'));for(const node of document.querySelectorAll('[data-t]'))node.textContent=t(node.dataset.t);$('search').placeholder=t('search');for(const id of ['asideHide','asideShow'])$(id).title=$(id).ariaLabel=t('hkPanel');buildSkinMenu();buildLayoutGrid();updateMosaicLayoutButton();paintSelection();if($('settingsDialog').open){buildHotkeys();buildInfoChecks();}$('settings').title=$('settings').ariaLabel=t('settings');$('reset').title=$('reset').ariaLabel=t('reset');$('settingsClose').title=$('settingsClose').ariaLabel=t('close');$('fullscreen').title=$('fullscreen').ariaLabel=t('fullscreen');updateDock();paintMaster();if(!shownLang||!entries.length)render();if(typeof relabelStatic==='function')relabelStatic();setTimeout(translateShown);}
$('language').value=words[localStorage.language]?localStorage.language:'es';
restoreFilterPreferences();syncSizeRange();
$('language').onchange=language;setZoom(zoom,false);language();renderList();


async function toggleFullscreen(){
  try{
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch(error){$('status').textContent=errorText(error);}
}
$('fullscreen').onclick=toggleFullscreen;
// in any full screen, a still mouse disappears after 3 s and comes back the moment it moves (every window: the main one and the detached player)
function cursorIdle(d){
  let hideTimer=0;const root=d.documentElement;
  // in any full screen (the app's or the detached player's own) a still mouse goes after 3 s and the player's controls after 10 s
  let uiTimer=0;
  const full=()=>Boolean(d.fullscreenElement)||root.classList.contains('os-full');
  const show=()=>{
    root.classList.remove('cursor-idle','ui-idle');clearTimeout(hideTimer);clearTimeout(uiTimer);
    if(full()){hideTimer=setTimeout(()=>root.classList.add('cursor-idle'),3000);uiTimer=setTimeout(()=>root.classList.add('ui-idle'),10000);}
  };
  d.addEventListener('pointermove',e=>{if(Math.abs(e.movementX)+Math.abs(e.movementY)>=1)show();},true);
  d.addEventListener('pointerdown',show,true);
  d.addEventListener('wheel',show,{capture:true,passive:true});
  d.addEventListener('fullscreenchange',show);
  // over any player with controls (Individual, the Masonry viewer, the detached one...) a still mouse disappears after 5 s
  let over=null,overTimer=0;
  const PLAYER='.tile.individual-player,.x-lightbox,.mini-win,.x-main';
  const wake=()=>{if(over)over.classList.remove('cursor-still');clearTimeout(overTimer);overTimer=0;};
  const arm=target=>{
    const p=target&&target.closest?target.closest(PLAYER):null;
    if(over&&over!==p)over.classList.remove('cursor-still');
    over=p;clearTimeout(overTimer);
    if(p){p.classList.remove('cursor-still');overTimer=setTimeout(()=>{if(over)over.classList.add('cursor-still');},5000);}
  };
  d.addEventListener('pointermove',e=>{if(Math.abs(e.movementX)+Math.abs(e.movementY)>=1)arm(e.target);},true);
  d.addEventListener('pointerdown',e=>arm(e.target),true);
  d.documentElement.addEventListener('pointerleave',wake);
  d.addEventListener('keydown',()=>{if(over)arm(over);},true);
}
cursorIdle(document);
document.addEventListener('fullscreenchange',()=>{
  $('fullscreen').setAttribute('aria-pressed',Boolean(document.fullscreenElement));
  setIcon($('fullscreen'),document.fullscreenElement?'shrink':'expand');
});
document.addEventListener('keydown',event=>{
  if(event.key==='F11'&&!event.repeat){
    event.preventDefault();
    toggleFullscreen();
  }
});

/* ---- custom scroll rails: big "hand" thumb, inertia that brakes smoothly, elastic ends ---- */
const rails=new Map();
function attachRail(el,{mount=document.body,label=null,bounce=false}={}){
  if(rails.has(el))return rails.get(el);
  el.classList.add('rail-host');
  const rail=document.createElement('div');
  rail.className='rail';rail.setAttribute('role','scrollbar');rail.setAttribute('aria-orientation','vertical');
  rail.innerHTML='<div class="rail-track"></div><div class="rail-hand">'+icon('updown',18)+'</div><span class="rail-tip" hidden></span>';
  mount.append(rail);
  const hand=rail.querySelector('.rail-hand'),tip=rail.querySelector('.rail-tip');
  let TAU=230;                           // ms: friction time constant of the fling
  let m={range:0,view:0,top:0,height:0,travel:0,hh:0,w:20,on:false};
  let pos=el.scrollTop,own=pos,vel=0,goal=0,mode='idle',raf=0,last=0,placing=0,measuring=0;
  let dragging=false,grab=0,samples=[];
  let b=0,bv=0,wheelLog=[];
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  const write=v=>{own=v;el.scrollTop=v;};

  function measure(){
    measuring=0;
    const r=el.getBoundingClientRect(),view=el.clientHeight,total=el.scrollHeight;
    const range=Math.max(0,total-view);
    const scale=clamp(zoom/120,.85,1.5);
    const slim=r.width<460||!!el.closest("dialog");  // small side panel: slimmer rail
    const w=slim?clamp(Math.round((10+r.height/90)*scale/2)*2,14,20):clamp(Math.round((16+r.height/30)*scale/2)*2,18,46);
    if(el._rw!==w){el._rw=w;el.style.setProperty('--rw',w+'px');}
    const pad=6,height=Math.max(24,view-pad*2);
    const minH=Math.round(w*(slim?2.4:1.7));
    const hh=clamp(Math.round(view/Math.max(1,total)*height),minH,Math.max(minH,height));
    const on=range>2&&r.height>40&&r.width>0;
    m={range,view,height,hh,w,on,travel:Math.max(1,height-hh),top:r.top+el.clientTop+pad};
    const left=r.left+el.clientLeft+el.clientWidth;
    rail.style.cssText='left:'+left+'px;top:'+m.top+'px;height:'+height+'px;width:'+w+'px;--rh:'+hh+'px';
    rail.classList.toggle('on',on);rail.classList.toggle('slim',slim);
    place();
  }
  const scheduleMeasure=()=>{if(!measuring)measuring=requestAnimationFrame(measure);};
  function place(){
    placing=0;
    if(!m.on)return;
    const ratio=m.range?clamp(el.scrollTop/m.range,0,1):0;
    hand.style.transform='translate3d(0,'+Math.round(ratio*m.travel)+'px,0)';
  }
  const schedulePlace=()=>{if(!placing)placing=requestAnimationFrame(place);};

  function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame);}}
  function frame(now){
    raf=0;
    const dt=Math.max(1,Math.min(40,(now-last)||16));last=Math.max(last,now);
    let busy=false;
    if(mode==='fling'){
      pos+=vel*dt;
      vel*=Math.exp(-dt/TAU);
      if(pos<=0||pos>=m.range){
        const dir=pos<=0?1:-1;
        pos=clamp(pos,0,m.range);
        if(bounce){
          const hit=Math.min(1,Math.abs(vel)/Math.max(1,m.view/250));   // 0..1 impact strength
          if(Math.abs(vel)>.25)bv+=dir*(.34+.6*hit)*.9;               // ≈7–25 px of give, scaled by the impact
        }
        vel=0;
      }
      write(pos);
      if(Math.abs(vel)>.02)busy=true;else mode='idle';
    }else if(mode==='glide'){
      const k=1-Math.exp(-dt/150),diff=goal-pos;
      if(Math.abs(diff)>.5){pos+=diff*k;busy=true;}else{pos=goal;mode='idle';}
      write(pos);
    }
    if(bounce&&(b!==0||bv!==0)){
      bv+=(-.0009*b-.048*bv)*dt;
      b+=bv*dt;
      b=clamp(b,-38,38);
      if(Math.abs(b)<.25&&Math.abs(bv)<.004){b=0;bv=0;}
      el.style.setProperty('--bounce',b.toFixed(1)+'px');
      busy=busy||b!==0;
    }
    if(busy)kick();
  }
  function stop(){mode='idle';vel=0;pos=el.scrollTop;own=pos;}

  el.addEventListener('wheel',event=>{
    if(event.ctrlKey||event.metaKey||!m.on||Math.abs(event.deltaX)>Math.abs(event.deltaY))return;
    if(event.target.closest&&event.target.closest('select,textarea,input[type=range]'))return;
    event.preventDefault();
    const unit=event.deltaMode===1?40:event.deltaMode===2?m.view:1;
    const dy=event.deltaY*unit,now=performance.now();
    wheelLog=wheelLog.filter(([time])=>now-time<140);wheelLog.push([now,Math.abs(dy)]);
    const speed=wheelLog.reduce((sum,[,v])=>sum+v,0);
    const cap=clamp(2+m.range/(Math.max(1,m.view)*40),3,45);
    const level=clamp((speed-180)/1200,0,1);
    const boost=1+(cap-1)*Math.pow(level,1.2);
    if(mode!=='fling'){pos=el.scrollTop;mode='fling';vel=0;}
    TAU=230;
    if(vel*dy<0)vel=0;                                    // opposite direction brakes first
    const limit=Math.max(6,m.range/250);
    vel=clamp(vel+dy*boost*1.15/TAU,-limit,limit);
    kick();
  },{passive:false});

  el.addEventListener('scroll',()=>{
    if(Math.abs(el.scrollTop-own)>2&&!dragging){pos=own=el.scrollTop;mode='idle';vel=0;}
    schedulePlace();
  },{passive:true});

  const showTip=ratio=>{
    if(!label)return;
    tip.hidden=false;tip.textContent=label(ratio);
    tip.style.top=Math.round(ratio*m.travel+m.hh/2)+'px';
  };
  rail.addEventListener('pointerdown',event=>{
    if(event.button!==0||!m.on)return;
    event.preventDefault();
    stop();
    try{rail.setPointerCapture(event.pointerId);}catch{}
    dragging=true;samples=[];rail.classList.add('drag');
    const box=hand.getBoundingClientRect();
    const onHand=event.clientY>=box.top&&event.clientY<=box.bottom;
    grab=onHand?event.clientY-box.top:m.hh/2;
    if(onHand)dragTo(event);
    else{
      const ratio=clamp((event.clientY-m.top-grab)/m.travel,0,1);
      goal=ratio*m.range;mode='glide';kick();showTip(ratio);
    }
  });
  function dragTo(event){
    const ratio=clamp((event.clientY-m.top-grab)/m.travel,0,1);
    mode='idle';
    const value=ratio*m.range;
    write(value);pos=value;
    const now=performance.now();
    samples.push([now,ratio*m.travel]);while(samples.length>2&&now-samples[0][0]>120)samples.shift();
    showTip(ratio);schedulePlace();
  }
  rail.addEventListener('pointermove',event=>{if(dragging&&event.buttons)dragTo(event);});
  function release(){
    if(!dragging)return;
    dragging=false;rail.classList.remove('drag');tip.hidden=true;
    const now=performance.now();
    const recent=samples.filter(([time])=>now-time<110);           // only a throw that is still in motion counts
    if(recent.length>1&&mode!=='glide'){
      const [t0,p0]=recent[0],[t1,p1]=recent[recent.length-1];
      const speed=(p1-p0)/Math.max(24,t1-t0);                     // thumb px per ms
      const THROW=.75;                                            // ~750 px/s: calmer drags never coast
      if(Math.abs(speed)>THROW){
        const force=Math.sign(speed)*(Math.abs(speed)-THROW);     // only the excess becomes momentum
        const limit=Math.max(6,m.range/60);
        pos=el.scrollTop;TAU=320;
        vel=clamp(force*1.3*m.range/m.travel,-limit,limit);       // 0.75 → ~1.9 px/ms ramps from nothing to a full-track throw
        mode='fling';kick();
      }
    }
    samples=[];
  }
  rail.addEventListener('pointerup',release);rail.addEventListener('pointercancel',release);
  rail.addEventListener('lostpointercapture',release);

  const resize=new ResizeObserver(scheduleMeasure);
  const watch=()=>{resize.disconnect();resize.observe(el);for(const child of el.children)resize.observe(child);};
  new MutationObserver(()=>{watch();scheduleMeasure();}).observe(el,{childList:true});
  watch();
  addEventListener('resize',scheduleMeasure);
  const api={rail,measure:scheduleMeasure,stop,setBounce(on){bounce=on;if(!on){b=0;bv=0;el.style.removeProperty('--bounce');}},destroy(){stop();rail.remove();resize.disconnect();removeEventListener('resize',scheduleMeasure);el.classList.remove('rail-host');rails.delete(el);}};
  rails.set(el,api);scheduleMeasure();
  return api;
}
attachRail($('list'),{bounce:true,label:ratio=>Math.min(libraryTotal,Math.round(ratio*Math.max(0,libraryTotal-1))+1)+' / '+libraryTotal});
attachRail($('settingsDialog'),{mount:$('settingsDialog')});
attachRail($('mosaicLayoutDialog'),{mount:$('mosaicLayoutDialog')});

// Opened from Explorer ("Abrir con GooseViewer") or with a folder on the command line.
// a folder dragged from Windows Explorer onto the app opens here; if another folder is already open, a dialog asks before clearing it
(function(){
  const folderDropped=event=>{
    const dt=event.dataTransfer;if(!dt||![...(dt.types||[])].includes('Files'))return null;
    for(const [i,item] of [...(dt.items||[])].entries()){
      const entry=item.kind==='file'&&item.webkitGetAsEntry&&item.webkitGetAsEntry();
      if(entry&&entry.isDirectory){const file=dt.files[i];const p=file&&window.library.pathOf(file);if(p)return {path:p,dir:p,isFile:false};}
    }
    // no folder: a dropped file opens the folder it lives in
    for(const [i,item] of [...(dt.items||[])].entries()){
      const entry=item.kind==='file'&&item.webkitGetAsEntry&&item.webkitGetAsEntry();
      if(entry&&entry.isFile&&/\.(mp4|m4v|webm|mov|mkv|avi|mpe?g|wmv|flv|m2ts|ogv|3gp|vob|asf|rmvb|gif|jpe?g|png|webp|avif|bmp)$/i.test(entry.name)){const file=dt.files[i];const p=file&&window.library.pathOf(file);if(p)return {path:p,dir:p.replace(/[\\/][^\\/]*$/,''),isFile:true,name:p.split(/[\\/]/).pop()};}
    }
    return null;
  };
  const hasFiles=event=>{const dt=event.dataTransfer;return dt&&[...(dt.types||[])].includes('Files');};
  const dlg=document.createElement('dialog');dlg.id='dropFolderDialog';dlg.setAttribute('aria-labelledby','dropFolderTitle');
  dlg.innerHTML='<form method="dialog"><div class="df-head"><span class="df-glyph" aria-hidden="true"><i class="b"></i><i class="f"></i></span><div><h2 id="dropFolderTitle"></h2><p id="dropFolderText"></p></div></div>'
    +'<div class="df-path"><span class="df-from"><small></small><b></b></span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><span class="df-to"><small></small><b></b></span></div>'
    +'<div class="dialog-actions"><button value="cancel" class="df-cancel" autofocus></button><button value="open" class="df-go"></button></div></form>';
  document.body.append(dlg);
  // while a folder is held over the window: a veil with a folder that opens and lets its contents rise
  const veil=document.createElement('div');veil.id='dropVeil';veil.setAttribute('aria-hidden','true');
  veil.innerHTML='<div class="dv-edge"></div><div class="dv-card"><div class="dv-folder"><i class="dv-back"></i><i class="dv-pic p1"></i><i class="dv-pic p2"></i><i class="dv-pic p3"></i><i class="dv-front"></i></div><strong class="dv-title"></strong><small class="dv-sub"></small></div>';
  document.body.append(veil);
  let veilTimer=0;
  const showVeil=()=>{
    if(!document.body.classList.contains('folder-drop')){
      const has=($('path').dataset.full||'')||entries.length;
      veil.querySelector('.dv-title').textContent=loaderText('Suelta una carpeta o un archivo','Drop a folder or a file','Solte uma pasta ou um arquivo');
      veil.querySelector('.dv-sub').textContent=has?loaderText('Se abrirá su carpeta y reemplazará la actual','Its folder will open and replace the current one','A pasta será aberta e substituirá a atual'):loaderText('Se cargarán todos los videos y fotos de la carpeta','All the videos and photos of the folder will load','Todos os vídeos e fotos da pasta serão carregados');
      document.body.classList.add('folder-drop');
    }
    clearTimeout(veilTimer);veilTimer=setTimeout(hideVeil,260);   // dragover repeats while it is held; when it stops, the veil goes
  };
  const hideVeil=()=>{clearTimeout(veilTimer);document.body.classList.remove('folder-drop');};
  let pending='';
  async function openDropped(dropped){
    if(!dropped)return;
    if(($('path').dataset.full||'')||entries.length){
      if(typeof miniWins!=='undefined'&&typeof miniClose==='function')for(const w of [...miniWins])miniClose(w);   // detached players of the old folder would be empty shells
      await clearSelection(false);
    }
    const r=await window.library.dropFolder(dropped);
    if(r&&r.dir){setPath(r.dir);$('clear').disabled=false;await scan();showDropped(r.file);}
  }
  // a dropped file: once its folder is loaded, show that file
  function showDropped(name){
    if(!name)return;
    const e=entries.find(x=>x.name===name);
    if(e&&typeof openSingle==='function')openSingle(e);
  }
  dlg.onclose=()=>{if(dlg.returnValue==='open')openDropped(pending);pending='';};
  document.addEventListener('dragover',event=>{
    if(!hasFiles(event))return;
    event.preventDefault();event.dataTransfer.dropEffect='copy';showVeil();
  },true);
  document.addEventListener('dragleave',event=>{if(!event.relatedTarget)hideVeil();},true);
  document.addEventListener('drop',event=>{
    hideVeil();
    if(!hasFiles(event))return;
    const drop=folderDropped(event);
    event.preventDefault();
    if(!drop)return;
    event.stopPropagation();
    if(dlg.open)return;
    const folder=drop.path;
    const norm=p=>String(p||'').replace(/[\\/]+$/,'').replace(/\\/g,'/').toLowerCase();
    if(norm(drop.dir)===norm($('path').dataset.full)){   // the folder is already open: a file is just shown, a folder needs nothing
      if(drop.isFile)showDropped(drop.name);else toast(loaderText('Esa carpeta ya está abierta','That folder is already open','Essa pasta já está aberta'));
      return;
    }
    const name=drop.dir.split(/[\\/]/).filter(Boolean).pop()||drop.dir;
    if(!(($('path').dataset.full||'')||entries.length)){openDropped(folder);return;}
    pending=folder;
    $('dropFolderTitle').textContent=loaderText('¿Abrir otra carpeta?','Open another folder?','Abrir outra pasta?');
    $('dropFolderText').textContent=drop.isFile?loaderText('Ese archivo está en otra carpeta: se limpiará lo que tienes abierto y se abrirá esa carpeta.','That file is in another folder: what you have open will be cleared and that folder will open.','Esse arquivo está em outra pasta: o que está aberto será limpo e essa pasta será aberta.'):loaderText('Se limpiará lo que tienes abierto y se cargará la nueva carpeta.','What you have open will be cleared and the new folder will load.','O que está aberto será limpo e a nova pasta será carregada.');
    const cur=($('path').dataset.full||'').split(/[\\/]/).filter(Boolean).pop()||'—';
    const [fromSmall,toSmall]=dlg.querySelectorAll('.df-path small'),[fromName,toName]=dlg.querySelectorAll('.df-path b');
    fromSmall.textContent=loaderText('Ahora','Now','Agora');toSmall.textContent=loaderText('Nueva','New','Nova');
    fromName.textContent=cur;toName.textContent=name;fromName.title=$('path').dataset.full||'';toName.title=drop.dir;
    const [cancel,open]=dlg.querySelectorAll('button');
    cancel.textContent=loaderText('Cancelar','Cancel','Cancelar');open.textContent=loaderText('Limpiar y abrir','Clear and open','Limpar e abrir');
    dlg.returnValue='';dlg.showModal();
  },true);
})();

window.library.initialFolder?.().then(folder=>{
  if(!folder)return;
  setPath(folder);$('clear').disabled=false;scan();
}).catch(()=>{});

/* popovers: scan options + library filters */
(function(){
  const L=(es,en,pt)=>({es,en,pt})[$('language').value]||es;
  const pops=[['scanOpts','scanMenu',true],['filterBtn','filterPop',false]];
  function paintLabels(){
    $('scanLbl').textContent=L('Opciones','Options','Opções');
    $('filterLbl').textContent=L('Filtros','Filters','Filtros');
    $('scanOpts').title=L('Opciones de escaneo','Scan options','Opções de varredura');
    $('filterBtn').title=L('Filtrar y ordenar','Filter and sort','Filtrar e ordenar');
    paintCount();
  }
  function paintCount(){
    const n=['size','date','type'].filter(id=>$(id).value).length;
    $('filterCount').hidden=!n;$('filterCount').textContent=n;
  }
  function close(btn,menu,focus){$(menu).hidden=true;$(btn).setAttribute('aria-expanded','false');if(focus)$(btn).focus();}
  function place(btn,menu,zoomed){
    const m=$(menu),r=$(btn).getBoundingClientRect(),ui=zoomed?zoom/120:1;
    const vw=innerWidth/ui,vh=innerHeight/ui,x=r.left/ui,y=r.bottom/ui;
    m.style.top=Math.max(8,Math.min(y+8,vh-m.offsetHeight-8))+'px';
    m.style.left=Math.max(8,Math.min(x,vw-m.offsetWidth-8))+'px';
  }
  for(const [btn,menu,zoomed] of pops){
    $(btn).onclick=()=>{
      const open=$(menu).hidden;
      for(const [b,m] of pops)close(b,m);
      if(open){$(menu).hidden=false;$(btn).setAttribute('aria-expanded','true');place(btn,menu,zoomed);}
    };
  }
  document.addEventListener('pointerdown',e=>{for(const [b,m] of pops)if(!$(m).hidden&&!$(m).contains(e.target)&&!$(b).contains(e.target))close(b,m);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const [b,m] of pops)if(!$(m).hidden){close(b,m,true);e.stopPropagation();}},true);
  addEventListener('resize',()=>{for(const [b,m] of pops)if(!$(m).hidden)place(b,m,b==='scanOpts');});
  for(const id of ['sort','size','date','type'])$(id).addEventListener('change',paintCount);
  const lang=$('language');lang.addEventListener('change',paintLabels);
  paintLabels();setTimeout(paintCount,300);
})();
