'use strict';
/* Extra view modes (feed, carousel, masonry, compare, slideshow, triage, wall) and the "more modes" picker.
   Loaded after viewer.js: it shares its top-level state (entries, index, browsing, mosaic, extraMode…). */
const xt=loaderText;
Object.assign(ICONS,{palette:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.8 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-7.8-9-7.8z"/><circle cx="7.6" cy="11.2" r="1" fill="currentColor"/><circle cx="10.3" cy="7.2" r="1" fill="currentColor"/><circle cx="14.7" cy="7.2" r="1" fill="currentColor"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5" opacity=".55"/>',
 feed:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/>',
 carousel:'<rect x="7" y="5" width="10" height="14" rx="2"/><path d="M3 8v8M21 8v8"/>',
 masonry:'<rect x="3" y="3" width="7" height="10" rx="1.5"/><rect x="14" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="13" width="7" height="8" rx="1.5"/><rect x="3" y="17" width="7" height="4" rx="1.5"/>',
 compare:'<path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M12 2v2M12 8v2M12 14v2M12 20v2"/>',
 slideshow:'<path d="M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M7 21l5-5 5 5"/>',
 triage:'<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',
 wall:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
 sList:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 sCompact:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 sDetails:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h10M7 12h10M7 15h6"/>',
 sGrid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 sMasonry:'<rect x="3" y="3" width="8" height="11" rx="2"/><rect x="13" y="3" width="8" height="6" rx="2"/><rect x="13" y="11" width="8" height="10" rx="2"/><rect x="3" y="16" width="8" height="5" rx="2"/>',
 sCards:'<rect x="3" y="3" width="8" height="18" rx="2"/><rect x="13" y="3" width="8" height="18" rx="2"/>',
 layoutApp:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
 window:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
 keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>'
});
const MODES=[
  {id:'masonry',icon:'masonry',name:()=>'Masonry',hint:()=>xt('Cuadrícula con proporción real','Grid with true aspect ratio','Grade com proporção real')},
  {id:'carousel',icon:'carousel',name:()=>xt('Carrusel','Carousel','Carrossel'),hint:()=>xt('Video grande y cinta de miniaturas; la rueda cambia de video','Big video with a thumbnail strip; the wheel changes video','Vídeo grande com tira de miniaturas; a roda troca de vídeo')},
  {id:'feed',icon:'feed',name:()=>xt('Feed vertical','Vertical feed','Feed vertical'),hint:()=>xt('Un video a la vez, rueda para pasar','One video at a time, scroll to move on','Um vídeo por vez, role para passar')},
  {id:'slideshow',icon:'slideshow',name:()=>xt('Presentación','Slideshow','Apresentação'),hint:()=>xt('Pasa solo cada N segundos','Advances by itself every N seconds','Avança sozinho a cada N segundos')},
  {id:'wall',icon:'wall',name:()=>xt('Pared GIF/fotos','GIF/photo wall','Parede GIF/fotos'),hint:()=>xt('Miniaturas pequeñas de GIFs e imágenes','Tiny thumbnails of GIFs and images','Miniaturas de GIFs e imagens')},
  {id:'compare',icon:'compare',name:()=>xt('Comparar','Compare','Comparar'),hint:()=>xt('Dos videos lado a lado','Two videos side by side','Dois vídeos lado a lado')},
  {id:'triage',icon:'triage',name:()=>xt('Revisión rápida','Quick review','Revisão rápida'),hint:()=>xt('Conservar / eliminar con una tecla','Keep / delete with one key','Manter / excluir com uma tecla')}
];
const modeById=id=>MODES.find(mode=>mode.id===id);
// controls that are written once (tooltips of the dice, the orientation group, the thumbnail size bar) are re-labelled when the language changes
const RELABEL=[
  ['Personalizado…','Custom…','Personalizado…'],['0 seleccionados','0 selected','0 selecionados'],
  ['Orientación del próximo video','Orientation of the next video','Orientação do próximo vídeo'],
  ['Cualquiera','Any','Qualquer'],
  ['Cambiar solo esta tarjeta','Swap just this card','Trocar só este cartão'],
  ['Tamaño de las miniaturas ('+APP_MOD+' + rueda)','Thumbnail size ('+APP_MOD+' + wheel)','Tamanho das miniaturas ('+APP_MOD+' + roda)'],
  ['Otro video al azar (R)','Another random video (R)','Outro vídeo aleatório (R)']
];
function relabelStatic(){
  for(const row of RELABEL)learnText(...row);
  paintModes();paintSideButton();if(!sideMenu.hidden)buildSideMenu();
}
// Alt + number: 1 Library, 2 Single, 3 Mosaic, then the modes of the menu in order (4 Masonry, 5 Carousel ... 0 for the tenth)
const X_MODE_KEYS=['4','5','6','7','8','9','0'];
const currentMode=()=>browsing?'library':mosaic?'mosaic':(extraMode||'single');

/* ---------- selector ---------- */
// the last extra mode stays on the button, so one click brings you back to it (the chevron opens the full list)
let lastExtra=modeById(localStorage.lastExtraMode)?localStorage.lastExtraMode:'';
function paintModes(){
  const now=currentMode(),extra=modeById(now);
  if(extra&&now!==lastExtra){lastExtra=now;localStorage.lastExtraMode=now;}
  const shown=extra||modeById(lastExtra);
  $('single').setAttribute('aria-pressed',now==='single');
  const more=$('modeMore');
  more.setAttribute('aria-pressed',Boolean(extra));
  more.classList.toggle('remembered',!extra&&Boolean(shown));
  more.title=extra?'':shown?xt('Volver a '+shown.name()+' · la flecha abre todos los modos','Back to '+shown.name()+' · the arrow opens every mode','Voltar para '+shown.name()+' · a seta abre todos os modos'):'';
  more.innerHTML=window.icon(shown?shown.icon:'layers',16)+'<span>'+(shown?shown.name():xt('Más modos','More modes','Mais modos'))+'</span><i class="mode-chev">'+window.icon('chevron',14)+'</i>';
  if(!$('modeMenu').hidden)buildModeMenu();
}
function closeModeMenu(){$('modeMenu').hidden=true;$('modeMore').setAttribute('aria-expanded','false');}
function buildModeMenu(){
  const now=currentMode();
  $('modeMenu').replaceChildren(...MODES.map((mode,at)=>{
    const item=document.createElement('button');
    item.type='button';item.setAttribute('role','menuitemradio');item.setAttribute('aria-checked',mode.id===now);
    const icon=document.createElement('span');icon.className='mode-icon';icon.innerHTML=window.icon(mode.icon,20);
    const text=document.createElement('span');text.className='mode-text';
    const name=document.createElement('strong');name.textContent=mode.name();
    const hint=document.createElement('small');hint.textContent=mode.hint();
    text.append(name,hint);item.append(icon,text);
    {const k=document.createElement('kbd');k.className='mode-key';k.textContent=ALT_KEY+(ON_MAC?'':'+')+X_MODE_KEYS[at];item.append(k);}   // the shortcut, on the right
    item.onclick=()=>{closeModeMenu();setMode(mode.id);};
    return item;
  }));
}
$('modeMore').onclick=event=>{
  event.stopPropagation();
  if(!event.target.closest('.mode-chev')&&!modeById(currentMode())&&lastExtra&&$('modeMenu').hidden){setMode(lastExtra);return;}
  const open=$('modeMenu').hidden;
  if(open)buildModeMenu();
  $('modeMenu').hidden=!open;
  $('modeMore').setAttribute('aria-expanded',open);
  if(open){
    const box=$('modeMore').getBoundingClientRect(),menu=$('modeMenu');
    menu.style.left=Math.max(6,Math.min(box.left,innerWidth-menu.offsetWidth-6))+'px';
    menu.style.top=(box.bottom+6)+'px';
  }
};
document.body.append($('modeMenu'));
document.addEventListener('pointerdown',event=>{if(!$('modeMenu').hidden&&!$('modeMenu').contains(event.target)&&event.target!==$('modeMore'))closeModeMenu();},true);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('modeMenu').hidden){closeModeMenu();$('modeMore').focus();}},true);

function setMode(id,persist=true){
  if(persist)localStorage.viewMode=id;
  if(id==='library'){$('browse').click();return;}
  if(id==='single'){$('single').click();return;}
  if(id==='mosaic'){$('mosaic').click();return;}
  if(!modeById(id))return;
  extraMode=id;returnView=null;browsing=false;mosaic=false;
  render();
}
// the three classic buttons remember themselves and leave any extra mode
{
  const browse=$('browse').onclick,single=$('single').onclick,mosaicClick=$('mosaic').onclick;
  $('browse').onclick=()=>{localStorage.viewMode='library';browse();};
  $('single').onclick=()=>{extraMode='';localStorage.viewMode='single';single();};
  $('mosaic').onclick=()=>{extraMode='';localStorage.viewMode='mosaic';mosaicClick();};
}
/* ---------- about card in the settings ---------- */
const REPO='https://github.com/betray32/GooseViewer';
Object.assign(ICONS,{github:'<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',bug:'<path d="M8 2l1.9 1.9M16 2l-1.9 1.9M9 7.1V6a3 3 0 0 1 6 0v1.1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6zM12 20v-9M6 13H2M22 13h-4M6 17l-3 1M18 17l3 1M6 9L3 8M18 9l3-1"/>',ext:'<path d="M14 3h7v7M21 3l-9 9M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',copy2:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',book:'<path d="M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M4 17a3 3 0 0 1 3-3h12"/>',tag:'<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.3"/>'});
function buildAbout(version){
  let card=$('aboutCard');
  if(!card){card=document.createElement('section');card.id='aboutCard';card.className='set-card set-wide';document.querySelector('#settingsDialog .settings-body').append(card);}
  const link=(ico,text,url,primary)=>'<button type="button" class="about-link'+(primary?' primary':'')+'" data-url="'+url+'">'+window.icon(ico,18)+'<span>'+text+'</span><i class="ext">'+window.icon('ext',13)+'</i></button>';
  card.innerHTML='<header><h3>'+xt('Acerca de','About','Sobre')+'</h3></header>'
    +'<div class="about"><img class="about-logo" src="build/icon.png" alt="">'
    +'<div class="about-text"><strong>GooseViewer</strong>'
    +'<button type="button" class="about-ver" title="'+xt('Copiar la versión','Copy the version','Copiar a versão')+'">'+window.icon('copy2',13)+'<span>'+xt('Versión','Version','Versão')+' '+(version||'…')+'</span></button>'
    +'<p>'+xt('Visor de videos, GIFs e imágenes locales: biblioteca, mosaico, masonry y más modos. Tus archivos nunca salen de tu equipo.','Viewer for local videos, GIFs and images: library, mosaic, masonry and more modes. Your files never leave your computer.','Visualizador de vídeos, GIFs e imagens locais: biblioteca, mosaico, masonry e mais modos. Seus arquivos nunca saem do seu computador.')+'</p>'
    +'<small>'+xt('Hecho por','Made by','Feito por')+' betray32</small></div></div>'
    +'<div class="about-links">'+link('github','GitHub',REPO,true)+link('book',xt('Versiones','Releases','Versões'),REPO+'/releases')+link('bug',xt('Reportar un problema','Report a problem','Relatar um problema'),REPO+'/issues')+'</div>';
  for(const b of card.querySelectorAll('.about-link'))b.onclick=()=>window.library.openExternal(b.dataset.url);
  const chip=card.querySelector('.about-ver');
  chip.onclick=()=>{
    const done=()=>{const label=chip.querySelector('span'),old=label.textContent;chip.classList.add('copied');label.textContent=xt('Copiada ✓','Copied ✓','Copiada ✓');setTimeout(()=>{chip.classList.remove('copied');label.textContent=old;},1400);};
    (navigator.clipboard?navigator.clipboard.writeText('GooseViewer '+(version||'')):Promise.reject()).then(done,()=>{});
  };
}
{
  let version='';
  buildAbout(version);
  window.library.appInfo().then(info=>{version=info.version;buildAbout(version);}).catch(()=>{});
  $('language').addEventListener('change',()=>buildAbout(version));
}
let modeApplied=false;
function applySavedMode(){
  if(modeApplied)return;modeApplied=true;
  const saved=localStorage.viewMode||'library';
  if(saved!=='library')setMode(saved,false);
}

/* ---------- shared helpers ---------- */
let xCleanup=[];
const xProgressMap=new Map();   // video id → seconds reached anywhere in the app (kept for the whole session): viewer, Individual, and the small cards pick it up
// remembers how far a video got; a finished (or untouched) one starts over. Returns true when there is progress to keep.
function xSaveProgress(entry,video){
  if(!entry||!video||entry.gif||entry.photo)return false;
  const t=video.currentTime;
  if(t>.3&&(!video.duration||t<video.duration-1)){xProgressMap.set(entry.id,t);return true;}
  if(video.duration&&t>=video.duration-1)xProgressMap.delete(entry.id);
  return false;
}
// Shift + drag takes the real file out of the app (desktop, a chat, a folder)
// A video taken with the hand is the real file: it can go to other apps (desktop, a chat, a folder) and, inside the app, still lands on
// the player, the mosaic, the wall or a detached window. The OS drag carries the file; xNativeId remembers which entry it is.
let xNativeId='';
// a steady "random" per card (the same card always gets the same dice): the wall's controlled chaos
function xHash(id){let h=2166136261;for(let i=0;i<id.length;i++){h^=id.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function xDragOut(event,id,always=true){
  if(always||event.shiftKey){event.preventDefault();xNativeId=id;window.library.dragOut(id);return true;}
  return false;
}
const xDragHas=event=>!!event.dataTransfer&&([...event.dataTransfer.types].includes('text/plain')||[...event.dataTransfer.types].includes('Files'));
// the OS drag carries the file: its entry is the remembered one, or the one with that very name and size
const xDragText=event=>{
  const d=event.dataTransfer?event.dataTransfer.getData('text/plain'):'';if(d)return d;
  const f=event.dataTransfer&&event.dataTransfer.files&&event.dataTransfer.files[0];
  const hit=f&&entries.find(x=>x.name===f.name&&x.bytes===f.size);
  if(hit)return 'entry:'+hit.id;
  return xNativeId?'entry:'+xNativeId:'';
};
document.addEventListener('drop',()=>setTimeout(()=>{xNativeId='';},0),true);
for(const ev of ['pointerdown','keydown'])document.addEventListener(ev,()=>{xNativeId='';},true);
// the progress of a video playing in the main window is the starting point of its detached copy, and the other way round
function xGrabProgress(entry){if(!entry)return;for(const v of document.querySelectorAll('video'))if(v._entry===entry&&!v.closest('.mini-win')){xSaveProgress(entry,v);v.pause();break;}}   // the same video is not decoded twice: it plays in the detached player now
function xPushProgress(entry,video){
  if(!entry||!video)return;xSaveProgress(entry,video);
  const t=video.currentTime;if(!(t>.3))return;
  for(const v of document.querySelectorAll('video'))if(v._entry===entry&&v!==video&&!v.closest('.mini-win')&&Math.abs(v.currentTime-t)>.4){try{v.currentTime=t;}catch{}}
}
const xStartAt=entry=>xProgressMap.get(entry.id)||0.1;
const ordered=()=>filteredEntries().map(match=>match.entry);
function xRoot(name){const root=document.createElement('div');root.className='xmode xmode-'+name;return root;}
function xCaption(entry,extra){
  const box=document.createElement('div');box.className='x-caption';
  const name=document.createElement('strong');name.textContent=entry.name;
  const meta=document.createElement('small');
  const list=ordered(),pos=list.indexOf(entry);
  meta.textContent=(pos>=0?(pos+1)+' / '+list.length+' · ':'')+bytesLabel(entry.bytes)+(extra?' · '+extra:'');
  box.append(name,meta);
  return box;
}
function xPlayer(entry,{controls=true,loop=false}={}){
  const media=makeMedia(entry);media._entry=entry;
  if(media.tagName==='VIDEO'){
    media.controls=controls;
    media.volume=Math.min(1,playerVolume);media.muted=playerMuted;
    media.loop=loop||repeatVideo;
    media.addEventListener('volumechange',()=>{if(!(playerVolume>1&&media.volume>=1))playerVolume=media.volume;playerMuted=media.muted;localStorage.playerVolume=playerVolume;localStorage.playerMuted=playerMuted;});
  }
  queueMicrotask(()=>{if(media.parentElement)spinWhileLoading(media.parentElement,media);});
  return media;
}
function xAutoNext(media,entry,ms=7000,next=advance){
  // videos advance when they end; GIFs/photos advance after a pause
  if(media.tagName==='VIDEO'){const ended=autoAdvance(()=>next(1,false));media.addEventListener('ended',()=>{if(!media.loop)ended(1);});media.addEventListener('play',()=>ended(0));return;}
  const arm=autoAdvance(()=>next(1,false));
  if(!stillHold)arm(ms);
  xStillHold=()=>{   // Space (or the menu) holds the photos; it stays held until it is pressed again
    stillHold=!stillHold;arm(stillHold?0:ms);
    toast(stillHold?xt('Avance detenido','Auto-advance paused','Avanço pausado'):xt('Avance reanudado','Auto-advance resumed','Avanço retomado'));
  };
  xCleanup.push(()=>{xStillHold=null;});
}
let stillHold=false,xStillHold=null;
// a timer that moves on by itself, but never behind an open menu or question (it would change what is being asked about)
const uiBusy=()=>Boolean(ctxMenu||document.querySelector('dialog[open]'));
function autoAdvance(go){
  let timer=0;
  const wait=ms=>{clearTimeout(timer);if(ms)timer=setTimeout(()=>{if(uiBusy())wait(1000);else go();},ms);};
  xCleanup.push(()=>clearTimeout(timer));
  return wait;
}
// images load through a small queue so hundreds of big photos never choke the UI
const imgQueue={pending:[],active:0};
function queueImage(el,url){
  imgQueue.pending.push([el,url]);pumpImages();
}
// the photo closest to the middle of the view is served first, so a fast scroll never leaves the visible cards waiting behind old ones
function nearestImage(){
  let best=-1,bestDistance=Infinity,root=null,box=null;
  for(let i=0;i<imgQueue.pending.length;i++){
    const el=imgQueue.pending[i][0];
    if(!el.isConnected)continue;
    if(!root||!root.contains(el)){root=el.closest('.xmode');box=root?root.getBoundingClientRect():{top:0,height:innerHeight};}
    const r=el.getBoundingClientRect(),distance=Math.abs(r.top+r.height/2-(box.top+box.height/2));
    if(distance<bestDistance){bestDistance=distance;best=i;}
  }
  return best;
}
function pumpImages(){
  while(imgQueue.active<8&&imgQueue.pending.length){
    const at=nearestImage(),[el,url]=imgQueue.pending.splice(at<0?0:at,1)[0];
    if(el._unloaded)continue;   // it left the page before its turn
    if(!el.isConnected&&el.dataset.late)continue;
    imgQueue.active++;
    let done=false;
    const finish=()=>{if(done)return;done=true;imgQueue.active=Math.max(0,imgQueue.active-1);pumpImages();};
    el.addEventListener('load',finish,{once:true});el.addEventListener('error',finish,{once:true});
    setTimeout(finish,4000);
    el._release=finish;   // a card that leaves the screen frees its slot at once (its request is cancelled and never reports back)
    el.src=url;
  }
}
// video thumbnails in big grids load lazily (only near the viewport) and a few at a time
const vidQueue={pending:[],active:0,limit:8};
// macOS: while a wall is being flung, its cards leave the screen before their video can load: opening them all only to drop them costs a lot of
// disk, memory and video decoders. Only a couple load meanwhile; the moment it slows down the full queue is back, nearest card first.
const X_FAST=2.2;   // px per ms (about three screens a second)
function watchFling(root){
  let top=root.scrollTop,at=performance.now(),calm=0;
  const settle=()=>{clearTimeout(calm);if(vidQueue.limit!==8){vidQueue.limit=8;pumpVideos();}};
  const scroll=()=>{
    const now=performance.now(),dt=now-at;if(dt<40)return;
    const speed=Math.abs(root.scrollTop-top)/dt;top=root.scrollTop;at=now;
    if(dt<200&&speed>X_FAST){vidQueue.limit=2;clearTimeout(calm);calm=setTimeout(settle,90);}else settle();
    if(vidQueue.pending.length)pumpVideos();   // cards that were waiting for room may be on screen now
  };
  root.addEventListener('scroll',scroll,{passive:true});
  return ()=>{root.removeEventListener('scroll',scroll);clearTimeout(calm);vidQueue.limit=8;};
}
function queueVideo(el,url,ready){
  const again=ON_MAC?vidQueue.pending.findIndex(p=>p[0]===el):-1;if(again>=0)vidQueue.pending.splice(again,1);   // it left and came back before its turn: one place in the queue
  vidQueue.pending.push([el,url,ready]);pumpVideos();
}
// always serve the thumbnail closest to the middle of the view first, so a fast scroll never leaves the visible cards waiting behind old ones
function nearestPending(){
  let best=-1,bestDistance=Infinity;
  for(let i=0;i<vidQueue.pending.length;i++){
    const el=vidQueue.pending[i][0];
    if(!el.isConnected)continue;
    const root=el.closest('.xmode'),box=root?root.getBoundingClientRect():{top:0,height:innerHeight},r=el.getBoundingClientRect();
    const distance=Math.abs(r.top+r.height/2-(box.top+box.height/2));
    if(distance<bestDistance){bestDistance=distance;best=i;}
  }
  return best;
}
// macOS gives an app about 32 hardware video decoders; past that the rest are decoded by the processor, which doubles the cost of the wall.
// So a Masonry wall keeps a limited number of videos open: the ones on screen always load, and the farthest one off screen makes room for them.
const X_OPEN_MAX=24;
function roomFor(el){
  const root=ON_MAC&&el.closest('.xmode-masonry');if(!root)return true;
  const open=[...root.querySelectorAll('.x-item video[src]')];if(open.length<X_OPEN_MAX)return true;
  const box=root.getBoundingClientRect();
  const away=v=>{const r=v.getBoundingClientRect();return Math.max(box.top-r.bottom,r.top-box.bottom,0);};   // 0 = on screen
  const mine=away(el);let far=null,most=mine;
  for(const v of open){const d=away(v);if(d>most){most=d;far=v;}}
  if(!far)return mine===0;            // nothing farther to close: only a card on screen may go over the limit
  if(mine>0&&most<mine+200)return false;   // both off screen and about as far: not worth swapping
  far.pause();far.removeAttribute('src');far.load();far._tries=0;
  if(far._release){const free=far._release;far._release=null;free();}
  far._rearm&&far._rearm();
  vidQueue.pending.push([far,far._again[0],far._again[1]]);   // it waits its turn again, and loads when the wall comes back to it
  return true;
}
function pumpVideos(){
  while(vidQueue.active<vidQueue.limit&&vidQueue.pending.length){
    const at=nearestPending();
    if(at<0){for(const p of vidQueue.pending)p[0]._queued=false;vidQueue.pending.length=0;break;}
    if(!roomFor(vidQueue.pending[at][0]))break;
    const [el,url,ready]=vidQueue.pending.splice(at,1)[0];
    el._again=[url,ready];
    vidQueue.active++;
    let done=false;
    // the slot frees as soon as the metadata is in (cheap); the poster frame can arrive later
    const finish=()=>{if(done)return;done=true;clearTimeout(timer);vidQueue.active=Math.max(0,vidQueue.active-1);pumpVideos();};
    for(const ev of ['loadedmetadata','error'])el.addEventListener(ev,finish,{once:true});
    if(ready)el.addEventListener('loadeddata',ready,{once:true});
    const timer=setTimeout(finish,3000);
    el.src=url;
    // a preview that has not produced a frame after a few seconds is loaded again (up to 3 times)
    const watch=setTimeout(()=>{if(el.readyState>=2||!el.paused||!el.isConnected||(el._tries||0)>=3)return;el._tries=(el._tries||0)+1;el.removeAttribute('src');el.load();vidQueue.pending.push([el,url,ready]);pumpVideos();},6000);
    el.addEventListener('loadeddata',()=>clearTimeout(watch),{once:true});
    if(ON_MAC)el._release=()=>{clearTimeout(watch);queueMicrotask(finish);};   // a card that leaves the screen while it loads frees its slot at once
  }
}
function xThumb(entry,hover,lazy){
  const gif=entry.gif||entry.photo;
  const el=document.createElement(gif?'img':'video');
  if(gif){
    el.decoding='async';
    const url=entry.photo?'goose://'+entry.id+'/thumb':source(entry);
    // in a big wall a photo is only requested when its card is near the screen (and given up again if it leaves before it arrives);
    // by then its card has a real size, so the preview is asked at the resolution that card needs (sharp on big cards, small on small ones)
    if(lazy&&entry.photo){
      // a preview about twice the card's size, so scaling it down keeps it crisp (420 px for small cards, 840 or 1280 px for big ones)
      const tierNow=()=>{const need=Math.max(el.getBoundingClientRect().width,el.parentElement?el.parentElement.getBoundingClientRect().width:0)*(window.devicePixelRatio||1);return need>560?1280:need>280?840:420;};
      el._load=()=>{if(el._queued)return;el._queued=true;el._tier=tierNow();queueImage(el,el._tier>420?url+'?w='+el._tier:url);};
      // the card grew (zoom): a sharper preview replaces the soft one (the old picture stays until the new one is ready)
      el._sharpen=()=>{if(!el._queued||!el.complete||!el.naturalWidth)return;const t=tierNow();if(t>el._tier){el._tier=t;queueImage(el,url+'?w='+t);}};
    }
    else queueImage(el,url);
  }
  else if(lazy){el._load=()=>{if(el._queued)return;el._queued=true;queueVideo(el,source(entry),lazy);};}
  else el.src=source(entry);
  if(!gif){   // a photo has nothing to play
    el.muted=true;el.playsInline=true;el.preload='metadata';el.loop=true;
    const startAt=()=>Math.min(xStartAt(entry),Math.max(.1,el.duration-.2));
    const onMeta=()=>{if(el.duration>0.3)el.currentTime=startAt();};
    el.addEventListener('loadedmetadata',onMeta,{once:true});
    el._rearm=()=>el.addEventListener('loadedmetadata',onMeta,{once:true});
    if(hover){
      el.addEventListener('pointerenter',()=>el.play().catch(()=>{}));
      el.addEventListener('pointerleave',()=>{if(el._auto)return;el.pause();if(el.duration>0.3)el.currentTime=startAt();});
    }
  }
  return el;
}
// Opening a card in Individual remembers where we came from (mode, scroll, how many cards were loaded)
let xRestore=null;
const xWallMemo={};   // where each wall was left (scroll, cards built, selection, list)
let xLbResume=null;   // the Masonry viewer that was open when the user went to another tab: it comes back with the wall
function openSingle(entry){
  const at=entries.indexOf(entry);if(at<0)return;
  const root=$('stage').querySelector('.xmode');
  returnView={view:extraMode||'single',scroll:root?root.scrollTop:0,shown:root?._shown?.()||0};
  index=at;extraMode='';
  browsing=false;mosaic=false;render();
}
function goBackToMode(view,scroll,shown){
  xRestore={scroll,shown};
  extraMode=view;browsing=false;mosaic=false;
  render();
}
function askTrash(entry,video){
  pendingTrashId=entry.id;
  renderTrashSummary($('trashCurrentMessage'),[entry],video);
  $('trashCurrentDialog').returnValue='';$('trashCurrentDialog').showModal();
}
function pause(root){for(const video of root.querySelectorAll('video')){video.pause();video.removeAttribute('src');video.load();}}

/* ---------- dispatcher (called from render()) ---------- */
function renderExtra(mode,stage){
  if(mode!=='masonry')xLbResume=null;
  const root=({feed:feedMode,carousel:carouselMode,masonry:masonryMode,compare:compareMode,slideshow:slideshowMode,triage:triageMode,wall:wallMode})[mode](stage);
  stage.append(root);
  // double click on the picture of any mode opens that item in Individual ("← Volver" returns to this mode)
  if(mode!=='masonry'&&mode!=='wall')root.addEventListener('dblclick',event=>{
    if(event.target.closest('button,input,select,.x-toolbar,.x-cell,.x-item,.x-pane-head'))return;
    const media=event.target.closest('video,img');if(!media)return;
    event.preventDefault();event.stopPropagation();
    openSingle(media._entry||entries[index]);
  },true);
  if(mode!=='masonry'&&mode!=='wall')root.addEventListener('contextmenu',event=>modeMenu(event,root,mode));
  releasePlayer=()=>{for(const undo of xCleanup.splice(0))undo();pause(root);};
}
// right click in feed, carousel, compare, slideshow and quick review (a player with its own menu answers first)
function modeMenu(event,root,mode){
  const cell=event.target.closest('.x-cell');
  if(!cell&&event.target.closest('button,input,select,label,.x-toolbar,.x-size-bar,.x-strip'))return;
  const pane=event.target.closest('.x-pane');
  if(mode==='compare'&&!(pane&&pane._entry))return;
  const entry=cell?cell._item:pane?pane._entry:entries[index];
  if(!entry)return;
  const media=cell?cell._thumb:(pane||root).querySelector(':scope>video,:scope>img,:scope>.x-main>img');
  const still=entry.gif||entry.photo,items=[],full=Boolean(document.fullscreenElement);
  const add=(icon,label,run)=>items.push({icon,label,run});
  if(cell){if(entry!==entries[index])add('play',xt('Ver aquí','View here','Ver aqui'),()=>cell.click());}
  else if(mode==='slideshow')add(slidePaused?'play':'pause',slidePaused?xt('Reanudar presentación','Resume slideshow','Retomar apresentação'):xt('Pausar presentación','Pause slideshow','Pausar apresentação'),()=>xSlideToggle?.());
  else if(media&&media.tagName==='VIDEO')add(media.paused?'play':'pause',media.paused?xt('Reproducir','Play','Reproduzir'):xt('Pausar','Pause','Pausar'),()=>{if(media.paused)media.play().catch(()=>{});else media.pause();});
  else if(mode!=='compare'){
    const held=mode==='carousel'?localStorage.xCarouselAuto==='0':stillHold;
    add(held?'play':'pause',held?xt('Reanudar avance automático','Resume auto-advance','Retomar avanço automático'):xt('Pausar avance automático','Pause auto-advance','Pausar avanço automático'),()=>mode==='carousel'?window.xCarouselAuto?.():xStillHold?.());
  }
  if(mode==='triage'){
    add('check',xt('Conservar','Keep','Manter'),triageKeep);
    add('skip',xt('Saltar','Skip','Pular'),()=>triageNext(1));
  }
  if(mode==='compare'&&entry!==entries[index])add('dice',xt('Comparar con otro','Compare with another','Comparar com outro'),()=>root.querySelector('.x-other').click());
  add('open',xt('Abrir en Individual','Open in Individual','Abrir em Individual'),()=>openSingle(entry));
  if(!still)add('plus',t('ctxAdd'),()=>addToMosaic(entry));
  if(!cell)add(full?'shrink':'expand',full?xt('Salir de pantalla completa','Exit full screen','Sair da tela cheia'):t('fullscreen'),()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else $('stage').requestFullscreen().catch(()=>{});});
  showCtx(event,entry.name,[...items,...commonItems(entry),trashItem(entry,media)]);
}

/* ---------- 1. vertical feed ---------- */
function feedMode(){
  const entry=entries[index],root=xRoot('feed');
  const media=xPlayer(entry,{controls:false});
  media.addEventListener('click',()=>{if(media.tagName==='VIDEO'){if(media.paused)media.play().catch(()=>{});else media.pause();}});
  const bar=document.createElement('div');bar.className='x-progress';const fill=document.createElement('i');bar.append(fill);
  if(media.tagName==='VIDEO')media.addEventListener('timeupdate',()=>{fill.style.width=(media.duration?media.currentTime/media.duration*100:0)+'%';});
  let lock=0;
  const wheel=event=>{
    event.preventDefault();
    const now=performance.now();if(now-lock<450||Math.abs(event.deltaY)<8)return;
    lock=now;advance(event.deltaY>0?1:-1);
  };
  root.addEventListener('wheel',wheel,{passive:false});
  root.append(media,xCaption(entry),bar);
  xAutoNext(media,entry);
  return root;
}

/* ---------- 2. carousel ---------- */
function carouselMode(){
  const entry=entries[index],root=xRoot('carousel');
  const stageBox=document.createElement('div');stageBox.className='x-main';
  // the big player: a photo gets the simple viewer, a video the very same player as Individual (seek bar, speed, zoom, frame step, rotate, dice, volume memory, shortcuts)
  // while the big video is still loading, the strip steps aside (thumbnails stop and the one for this very video waits): nothing competes for the disk
  let anim=localStorage.xCarouselAnim!=='0';
  let hold=false,held=[],holdTimer=0,strip=null,rankStrip=()=>{};
  const endHold=()=>{
    if(!hold)return;hold=false;clearTimeout(holdTimer);
    const todo=held;held=[];for(const run of todo)run();
    if(strip&&anim)rankStrip();
  };
  let releaseCurrent=()=>{};
  // photos move on by themselves; Space or the button on the bar holds them (remembered)
  let auto=localStorage.xCarouselAuto!=='0',autoTimer=0,still=false;
  const autoBtn=document.createElement('button');autoBtn.type='button';autoBtn.className='x-auto';
  const armAuto=()=>{
    clearTimeout(autoTimer);
    if(still&&auto)autoTimer=setTimeout(()=>{if(uiBusy())armAuto();else advance(1,false);},7000);   // never behind an open dialog
  };
  const paintAuto=()=>{
    autoBtn.hidden=!still;autoBtn.classList.toggle('held',!auto);autoBtn.innerHTML=window.icon(auto?'pause':'play',13)+'<span>'+(auto?xt('Pausar avance','Pause advance','Pausar avanço'):xt('Avanzar solas','Auto-advance','Avançar sozinhas'))+'</span>';
    autoBtn.title=autoBtn.ariaLabel=auto?xt('Detener el avance de fotos (Espacio)','Stop advancing photos (Space)','Parar o avanço das fotos (Espaço)'):xt('Avanzar fotos solas (Espacio)','Advance photos by themselves (Space)','Avançar fotos sozinhas (Espaço)');
  };
  const toggleAuto=()=>{if(!still)return;auto=!auto;localStorage.xCarouselAuto=auto?'1':'0';paintAuto();armAuto();};
  autoBtn.onclick=toggleAuto;autoBtn.onkeydown=event=>{if(event.code==='Space'||event.key==='Enter')event.stopPropagation();};   // the button presses itself: once
  window.xCarouselAuto=toggleAuto;
  const mountPlayer=item=>{
    releaseCurrent();releaseCurrent=()=>{};
    still=Boolean(item.gif||item.photo);paintAuto();
    for(const v of stageBox.querySelectorAll('video')){v.pause();v.removeAttribute('src');v.load();}
    stageBox.replaceChildren();
    if(item.gif||item.photo){
      const m=xPlayer(item);stageBox.append(m,xCaption(item),autoBtn);
      armAuto();releaseCurrent=()=>clearTimeout(autoTimer);
    }else{
      const m=makeMedia(item);m._entry=item;
      const tile=document.createElement('div');tile.className='tile individual-player';
      stageBox.append(tile);
      const keep=releasePlayer;individualPlayer(m,item,tile);
      releaseCurrent=releasePlayer;releasePlayer=keep;   // the player's own clean-up is ours to run, the mode keeps the global one
      hold=true;clearTimeout(holdTimer);holdTimer=setTimeout(endHold,5000);
      m.addEventListener('loadeddata',endHold,{once:true});
      if(strip)for(const v of strip.querySelectorAll('video'))v.pause();
    }
  };
  mountPlayer(entry);
  xCleanup.push(()=>{releaseCurrent();releaseCurrent=()=>{};clearTimeout(holdTimer);});
  strip=document.createElement('div');strip.className='x-strip';
  // a folder can hold tens of thousands of videos: only a window of thumbnails exists at a time, two spacers keep the strip's real length
  const HALF=100,SIZE=84;   // thumbnails are square, 84 px unless the user makes them bigger
  let size=SIZE,SLOT=SIZE+6,OFF=48;   // SLOT = thumbnail + 6 px gap; OFF = padding (+ switch + gap) before the first one
  let list=ordered(),listIdx=new Map(),wStart=0,wEnd=0;
  const reindex=()=>{listIdx=new Map(list.map((it,i)=>[it.id,i]));};reindex();
  let listKey=list.map(item=>item.id).join();
  // the thumbnails in view play (muted) while the strip toggle is on; the ones scrolled out of view stop
  // only the few thumbnails nearest the middle of the strip move at once (same cost budget as the grids): a wide window shows ~20 and they cost more than the big video
  let rankTimer=0;const STRIP_BUDGET=X_PREVIEW_BUDGET+4;   // the 12 nearest the middle; the rest wake up when the mouse passes over them
  rankStrip=()=>{
    clearTimeout(rankTimer);rankTimer=0;
    const sr=strip.getBoundingClientRect(),mid=sr.left+sr.width/2,all=[...strip.querySelectorAll('video')];
    const dist=v=>{const r=v.getBoundingClientRect();return Math.abs(r.left+r.width/2-mid);};
    const vis=anim&&!hold?all.filter(v=>v._vis&&v.readyState>=1).sort((a,b)=>dist(a)-dist(b)):[];
    const want=new Set();let spent=0;
    for(const v of vis){const c=xPreviewCost(v);if(spent+c>STRIP_BUDGET&&want.size)continue;spent+=c;want.add(v);}
    for(const v of all){if(want.has(v)){if(v.paused)v.play().catch(()=>{});}else if(!v.paused&&!v.matches(':hover'))v.pause();}   // the one under the mouse always moves
  };
  const rankSoon=()=>{if(!rankTimer)rankTimer=setTimeout(rankStrip,120);};
  const playing=new IntersectionObserver(items=>{
    for(const e of items)e.target._vis=e.isIntersecting;
    rankSoon();
  },{root:strip,rootMargin:'0px'});
  const watch=thumb=>{
    if(thumb.tagName!=='VIDEO')return;
    for(const ev of ['loadeddata','loadedmetadata','canplay'])thumb.addEventListener(ev,rankSoon);
    playing.observe(thumb);
  };
  // a thumbnail that was reloaded (the load queue retries slow ones) picks the animation up again by itself
  const sweep=setInterval(()=>{if(anim&&!hold)rankStrip();},1500);
  xCleanup.push(()=>{playing.disconnect();clearInterval(sweep);clearTimeout(rankTimer);});
  // thumbnails are only made (through the load queue) while their cell is near the visible part
  const near=new IntersectionObserver(items=>{
    for(const e of items){
      if(!e.isIntersecting)continue;
      near.unobserve(e.target);
      const cell=e.target,make=()=>{if(!cell.isConnected||cell._thumb)return;const thumb=xThumb(cell._item,false,()=>{});cell._thumb=thumb;if(thumb.tagName==='VIDEO'){cell.addEventListener('pointerenter',()=>thumb.play().catch(()=>{}));cell.addEventListener('pointerleave',rankSoon);}cell.append(thumb);if(thumb._load)thumb._load();watch(thumb);};
      if(hold&&cell.classList.contains('current'))held.push(make);else make();
    }
  },{root:strip,rootMargin:'0px 600px'});
  xCleanup.push(()=>near.disconnect());
  // switch for the thumbnails' animation (this mode only; remembered)
  const toggle=document.createElement('button');toggle.type='button';toggle.className='x-anim-toggle';
  const paint=()=>{
    toggle.setAttribute('aria-pressed',anim);toggle.innerHTML=window.icon(anim?'pause':'play',14)+'<span>'+xt('Miniaturas animadas','Animated thumbnails','Miniaturas animadas')+'</span>';
    toggle.title=anim?xt('Detener las miniaturas','Stop the thumbnails','Parar as miniaturas'):xt('Animar las miniaturas','Animate the thumbnails','Animar as miniaturas');
  };
  toggle.onclick=event=>{
    event.stopPropagation();anim=!anim;localStorage.xCarouselAnim=anim?'1':'0';paint();
    rankStrip();
  };
  paint();
  const paintToggle=()=>{toggle.hidden=!list.some(item=>!item.gif&&!item.photo);OFF=toggle.hidden?8:48;};   // with photos only there is nothing to animate
  paintToggle();
  const spL=document.createElement('i'),spR=document.createElement('i');spL.className=spR.className='x-spacer';
  const cells=new Map();   // id -> cell, only for the window
  const makeCell=item=>{
    const cell=document.createElement('button');
    cell.type='button';cell.className='x-cell'+(item===entries[index]?' current':'');cell.title=item.name;cell._item=item;
    cell.draggable=true;cell.ondragstart=event=>{if(xDragOut(event,item.id))return;event.dataTransfer.setData('text/plain','entry:'+item.id);event.dataTransfer.effectAllowed='copyMove';};
    cell.onclick=()=>{index=entries.indexOf(item);render();};
    cell.ondblclick=()=>openSingle(item);
    near.observe(cell);return cell;
  };
  const dropCell=cell=>{
    near.unobserve(cell);
    const v=cell.querySelector('video');if(v){playing.unobserve(v);v.pause();v.removeAttribute('src');v.load();}
  };
  const spacers=()=>{
    const n=list.length;
    spL.style.width=Math.max(0,wStart*SLOT-6)+'px';spL.hidden=wStart===0;
    spR.style.width=Math.max(0,(n-wEnd)*SLOT-6)+'px';spR.hidden=wEnd>=n;
  };
  const showWindow=at=>{
    const n=list.length,start=Math.max(0,Math.min(at-HALF,n-2*HALF)),end=Math.min(n,start+2*HALF);
    const wanted=[],keep=new Set();
    for(let k=start;k<end;k++){
      const it=list[k];keep.add(it.id);
      let cell=cells.get(it.id);if(!cell){cell=makeCell(it);cells.set(it.id,cell);}
      wanted.push(cell);
    }
    for(const [id,cell] of cells)if(!keep.has(id)){dropCell(cell);cells.delete(id);}
    wStart=start;wEnd=end;spacers();
    const now=[...strip.children].filter(el=>el.classList.contains('x-cell'));
    if(now.length!==wanted.length||now.some((el,k)=>el!==wanted[k]))strip.replaceChildren(toggle,spL,...wanted,spR);
  };
  showWindow(Math.max(0,list.indexOf(entries[index])));
  // the upper edge of the strip is a grip: drag it, or focus it and use the arrows; double click = the normal size (remembered)
  const bar=document.createElement('div');bar.className='x-size-bar';bar.tabIndex=0;bar.setAttribute('role','separator');bar.setAttribute('aria-orientation','horizontal');
  bar.title=xt('Arrastra para cambiar el tamaño; doble clic: tamaño normal','Drag to resize; double-click: normal size','Arraste para mudar o tamanho; duplo clique: tamanho normal');
  bar.setAttribute('aria-label',xt('Tamaño de las miniaturas','Thumbnail size','Tamanho das miniaturas'));
  bar.innerHTML='<i class="x-grip"></i>';
  const maxSize=()=>Math.max(SIZE,Math.min(340,Math.floor((root.clientHeight||700)*.45)));   // the picture always keeps more than half
  let sharpT=0;
  const setSize=(value,save=true)=>{
    const max=maxSize(),next=Math.round(Math.max(SIZE,Math.min(max,value)));
    if(save){if(next===SIZE)localStorage.removeItem('xCarouselSize');else localStorage.xCarouselSize=next;}
    const middle=(strip.scrollLeft+strip.clientWidth/2-OFF)/SLOT;   // what is in the middle stays in the middle
    if(next!==size){
      size=next;SLOT=size+6;root.style.setProperty('--strip',size+'px');spacers();
      strip.scrollLeft=Math.max(0,OFF+middle*SLOT-strip.clientWidth/2);
      clearTimeout(sharpT);sharpT=setTimeout(()=>{for(const cell of cells.values())if(cell._thumb&&cell._thumb._sharpen)cell._thumb._sharpen();},250);
    }
    bar.setAttribute('aria-valuemin',SIZE);bar.setAttribute('aria-valuemax',max);bar.setAttribute('aria-valuenow',size);
  };
  let dragY=null,dragSize=0;
  bar.addEventListener('pointerdown',event=>{if(event.button!==0)return;dragY=event.clientY;dragSize=size;bar.setPointerCapture(event.pointerId);bar.classList.add('dragging');event.preventDefault();});
  bar.addEventListener('pointermove',event=>{if(dragY!==null)setSize(dragSize+dragY-event.clientY);});
  for(const type of ['pointerup','pointercancel'])bar.addEventListener(type,()=>{dragY=null;bar.classList.remove('dragging');});
  bar.addEventListener('dblclick',event=>{event.stopPropagation();setSize(SIZE);});
  bar.addEventListener('keydown',event=>{
    const to=event.key==='ArrowUp'?size+(event.shiftKey?60:20):event.key==='ArrowDown'?size-(event.shiftKey?60:20):event.key==='Home'?SIZE:event.key==='End'?maxSize():0;
    if(!to||event.ctrlKey||event.altKey||event.metaKey)return;
    event.preventDefault();event.stopPropagation();setSize(to);   // the arrows size the strip while the grip has the focus, they do not change the video
  });
  root.append(stageBox,bar,strip);
  const fitStrip=()=>{if(root.clientHeight)setSize(Number(localStorage.xCarouselSize)||SIZE,false);};   // a smaller window shrinks it, a bigger one gives the chosen size back
  const sizeWatch=new ResizeObserver(fitStrip);sizeWatch.observe(root);
  xCleanup.push(()=>{sizeWatch.disconnect();clearTimeout(sharpT);window.xCarouselAuto=null;});
  // scrolling far moves the window along
  let scrollRaf=0;
  strip.addEventListener('scroll',()=>{
    rankSoon();
    if(scrollRaf)return;
    scrollRaf=requestAnimationFrame(()=>{
      scrollRaf=0;
      const mid=Math.floor((strip.scrollLeft+strip.clientWidth/2-OFF)/SLOT);
      if((mid<wStart+30&&wStart>0)||(mid>wEnd-30&&wEnd<list.length))showWindow(Math.max(0,Math.min(list.length-1,mid)));
    });
  },{passive:true});
  // moving to another video only swaps the big player and the highlighted thumbnail: the strip, its loaded thumbnails and the animation stay as they are
  window.xCarouselSwap=onlyStrip=>{
    const item=entries[index];
    if(!item||!root.isConnected)return false;
    const now=ordered(),nowKey=now.map(it=>it.id).join();
    let changed=false;
    if(nowKey!==listKey){list=now;listKey=nowKey;reindex();paintToggle();changed=true;}   // the dice (or a shuffle) changed the order
    const at=listIdx.get(item.id);if(at===undefined)return false;
    const was=strip.scrollLeft;
    if(changed||at<wStart||at>=wEnd)showWindow(at);
    const cell=cells.get(item.id);if(!cell)return false;
    if(onlyStrip){strip.querySelector('.x-cell.current')?.classList.remove('current');cell.classList.add('current');if(changed)strip.scrollLeft=Math.max(0,OFF+at*SLOT+size/2-strip.clientWidth/2);return true;}   // a filter or the order changed: the strip follows, the video keeps playing
    mountPlayer(item);
    strip.querySelector('.x-cell.current')?.classList.remove('current');cell.classList.add('current');
    const target=OFF+at*SLOT+size/2-strip.clientWidth/2;
    if(Math.abs(target-was)>strip.clientWidth*1.5)strip.scrollLeft=Math.max(0,target);   // far away: jump
    else cell.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});
    activeId=item.id;try{markCurrent();}catch{}
    return true;
  };
  xCleanup.push(()=>{window.xCarouselSwap=null;});
  // mouse wheel moves through the videos: down = next, up = previous
  let lock=0;
  root.addEventListener('wheel',event=>{
    if(event.ctrlKey||event.metaKey)return;
    if(Math.abs(event.deltaX)>Math.abs(event.deltaY)&&strip.contains(event.target))return;   // sideways on the strip (trackpad): it scrolls
    event.preventDefault();
    const now=performance.now();if(now-lock<380||Math.abs(event.deltaY)<8)return;
    lock=now;advance(event.deltaY>0?1:-1);
  },{passive:false});
  requestAnimationFrame(()=>{fitStrip();const at=list.indexOf(entries[index]);if(at>=0)strip.scrollLeft=Math.max(0,OFF+at*SLOT+size/2-strip.clientWidth/2);});
  return root;
}

/* ---------- 3 & 7. masonry / wall (incremental thumbnail grids) ---------- */
function thumbGrid(root,list,hover,kind){
  const grid=document.createElement('div');grid.className='x-grid';
  // app full screen keeps the wall's layout: same columns (the cards just grow) and the same cards in view; leaving it puts everything back
  let holdCols=0,lastCols=0,fsW0=0,fsTimer=0;
  // card size: Ctrl+wheel (or pinch) and a slider, eased so it glides
  // from a contact sheet (tiny cards, dozens per row) to nearly one card per screen: the slider moves on a log scale, so every notch
  // is the same proportional change and both ends are easy to reach
  const range=kind==='wall'?[40,320]:[44,1000],fallback=kind==='wall'?88:150;
  const toPos=s=>Math.round(1000*Math.log(Math.max(range[0],Math.min(range[1],s))/range[0])/Math.log(range[1]/range[0]));
  const toSize=p=>range[0]*Math.pow(range[1]/range[0],Math.max(0,Math.min(1000,p))/1000);
  let size=Number(localStorage['xCell_'+kind])||fallback,target=size,raf=0,paintStep=null;
  const apply=()=>{
    // keep the middle of the screen where it was: lay the wall out right now (not next frame) so the new height is real before the position is restored
    const sh=root.scrollHeight,mid=sh?(root.scrollTop+root.clientHeight/2)/sh:0;
    root.style.setProperty('--cell',size.toFixed(1)+'px');
    root.classList.toggle('x-tiny',size<125);   // contact-sheet sizes: no hover buttons, no captions, tighter gaps
    holdCols=0;
    if(document.activeElement!==slider)slider.value=toPos(size);   // while dragging, the slider is the one in charge: never fight it
    if(ambDens&&document.activeElement!==ambDens)ambDens.value=toPos(size);
    paintStep&&paintStep();
    if(kind==='masonry')layout();else layoutSoon();
    if(sh&&kind==='masonry')root.scrollTop=Math.max(0,mid*root.scrollHeight-root.clientHeight/2);
  };
  const glide=()=>{
    raf=0;
    const diff=target-size;
    if(Math.abs(diff)<.4){size=target;apply();localStorage['xCell_'+kind]=Math.round(size);return;}
    size+=diff*.28;apply();raf=requestAnimationFrame(glide);
  };
  const setTarget=value=>{target=Math.max(range[0],Math.min(range[1],value));if(!raf)raf=requestAnimationFrame(glide);};
  const bar=document.createElement('div');bar.className='x-zoombar';
  const slider=document.createElement('input');slider.type='range';slider.min=0;slider.max=1000;slider.step=4;slider.value=toPos(size);
  slider.setAttribute('aria-label',xt('Tamaño de tarjetas','Card size','Tamanho dos cartões'));
  slider.title=xt('Más videos ← → menos videos ('+APP_MOD+' + rueda)','More videos ← → fewer videos ('+APP_MOD+' + wheel)','Mais vídeos ← → menos vídeos ('+APP_MOD+' + roda)');
  slider.oninput=()=>setTarget(toSize(Number(slider.value)));
  // whatever happened while it glided, letting go of the slider leaves the wall exactly at the size it shows
  slider.onchange=()=>{const v=Math.max(range[0],Math.min(range[1],toSize(Number(slider.value))));target=size=v;holdCols=0;apply();localStorage['xCell_'+kind]=Math.round(v);};
  // quiet − and + at the two ends: one press changes the size by a fifth, holding repeats
  const stepBtn=(dir,label,path)=>{
    const b=document.createElement('button');b.type='button';b.className='x-step';b.setAttribute('aria-label',label);b.title=label;
    b.innerHTML='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">'+path+'</svg>';
    const go=()=>setTarget((raf?target:size)*(dir>0?1.22:1/1.22));
    let t1=0,t2=0,held=false;
    const stop=()=>{clearTimeout(t1);clearInterval(t2);t1=t2=0;};
    b.addEventListener('pointerdown',e=>{if(e.button!==0)return;held=false;stop();t1=setTimeout(()=>{held=true;go();t2=setInterval(go,110);},380);});
    for(const ev of ['pointerup','pointerleave','pointercancel','blur'])b.addEventListener(ev,stop);
    b.addEventListener('click',e=>{if(held){held=false;e.preventDefault();return;}go();});
    return b;
  };
  const lessBtn=stepBtn(-1,xt('Tarjetas más pequeñas','Smaller cards','Cartões menores'),'<path d="M6 12h12"/>');
  const moreBtn=stepBtn(1,xt('Tarjetas más grandes','Bigger cards','Cartões maiores'),'<path d="M6 12h12M12 6v12"/>');
  paintStep=()=>{lessBtn.disabled=(raf?target:size)<=range[0]+.5;moreBtn.disabled=(raf?target:size)>=range[1]-.5;};
  const sizeGroup=document.createElement('div');sizeGroup.className='x-group x-sizegroup';sizeGroup.append(lessBtn,slider,moreBtn);
  bar.append(sizeGroup);
  let ambDens=null;   // the density slider of the full-screen (ambient) bar
  let lb=null,ambient=null,hoverSound=localStorage.xHoverSound==='1';
  // one volume for every card's hover sound (own setting, gentle by default, so a loud video never blasts)
  let hoverVol=Math.max(0,Math.min(1,Number(localStorage.xHoverVol??.3)));if(!Number.isFinite(hoverVol))hoverVol=.3;
  let hoveredThumb=null;
  if(kind==='masonry'){
    // orientation: one segmented control, three shapes
    const orient=document.createElement('div');orient.className='x-seg x-orient';orient.setAttribute('role','group');
    const orientLabel=xt('Orientación','Orientation','Orientação');orient.setAttribute('aria-label',orientLabel);
    // three clear silhouettes: a mixed wall, a portrait frame, a landscape frame (filled, so they read at a glance)
    const shapes={
      all:'<rect x="3" y="3" width="8" height="18" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
      tall:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/>',
      wide:'<rect x="2.5" y="6.5" width="19" height="11" rx="2.5"/>'};
    const paintOrient=()=>{for(const b of orient.children)b.setAttribute('aria-pressed',b.dataset.v===(localStorage.xOrient||'all'));};
    for(const [v,es,en,pt] of [['all','Todos','All','Todos'],['tall','Verticales','Vertical','Verticais'],['wide','Horizontales','Horizontal','Horizontais']]){
      const b=document.createElement('button');b.type='button';b.dataset.v=v;b.title=xt(es,en,pt);b.setAttribute('aria-label',b.title);
      b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" fill-opacity=".22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">'+shapes[v]+'</svg><span>'+xt(es,en,pt)+'</span>';
      b.onclick=()=>{localStorage.xOrient=v;paintOrient();applyOrient();};
      orient.append(b);
    }
    paintOrient();
    const barBtn=(ico,label,fn)=>{const b=document.createElement('button');b.type='button';b.className='x-barbtn';b.title=label;b.setAttribute('aria-label',label);b.innerHTML=window.icon(ico,16);b.onclick=fn;return b;};
    const dice=barBtn('dice',xt('Barajar la grilla','Shuffle the grid','Embaralhar a grade'),()=>{
      xBloom=true;grid.classList.add('x-shuffling');
      setTimeout(()=>{shuffleLibrary(undefined,false);render();},200);
    });
    const soundLabel=()=>xt('Sonido al pasar el mouse','Sound on hover','Som ao passar o mouse')+(hoverSound?' ✓':'');
    const sound=barBtn(hoverSound?'volume':'mute',soundLabel(),()=>{
      hoverSound=!hoverSound;localStorage.xHoverSound=hoverSound?'1':'0';
      sound.innerHTML=window.icon(hoverSound?'volume':'mute',16);sound.title=soundLabel();sound.classList.toggle('on',hoverSound);
      volGroup.hidden=!hoverSound;
      if(!hoverSound&&hoveredThumb)hoveredThumb.muted=true;
    });
    sound.classList.toggle('on',hoverSound);
    // card volume: only shown while the hover sound is on
    const volGroup=document.createElement('div');volGroup.className='x-group x-volgroup';volGroup.hidden=!hoverSound;
    const volLabel=xt('Volumen de las tarjetas','Card volume','Volume dos cartões');
    const vol=document.createElement('input');vol.type='range';vol.min=0;vol.max=100;vol.step=1;vol.value=Math.round(hoverVol*100);
    vol.setAttribute('aria-label',volLabel);vol.title=volLabel+': '+vol.value+'%';
    const volIcon=document.createElement('span');volIcon.className='x-dens';volIcon.innerHTML=window.icon('volume',14);
    const volText=document.createElement('span');volText.className='x-voltext';volText.textContent=vol.value+'%';
    vol.oninput=()=>{
      hoverVol=Number(vol.value)/100;localStorage.xHoverVol=hoverVol;volText.textContent=vol.value+'%';vol.title=volLabel+': '+vol.value+'%';
      if(hoveredThumb&&hoverSound){hoveredThumb.muted=hoverVol===0;hoveredThumb.volume=hoverVol;}
    };
    volGroup.append(volIcon,vol,volText);
    // photos from the folder (off by default: Masonry is for videos); one click, tick on, the photos of the selected folder join the wall
    const photoBtn=document.createElement('button');photoBtn.type='button';photoBtn.className='x-photos';
    const paintPhotos=()=>{
      const on=masonryPhotos(),loading=on&&masonryLoading,n=on?list.filter(e=>e.photo||e.gif).length:0;
      photoBtn.setAttribute('aria-pressed',on);photoBtn.classList.toggle('busy',loading);
      photoBtn.innerHTML='<i class="x-tick">'+window.icon('check',11)+'</i>'+window.icon('photo',16)+'<span>'+xt('Fotos','Photos','Fotos')+'</span>'+(on&&!loading?'<b>'+n+'</b>':'');
      photoBtn.title=on?(loading?xt('Buscando fotos en la carpeta…','Looking for photos in the folder…','Procurando fotos na pasta…'):n?xt('Solo fotos de la carpeta. Clic para volver a los videos','Folder photos only. Click to go back to videos','Só fotos da pasta. Clique para voltar aos vídeos'):xt('Esta carpeta no tiene fotos. Clic para desactivar','This folder has no photos. Click to turn off','Esta pasta não tem fotos. Clique para desativar')):xt('Ver solo las fotos de la carpeta seleccionada','Show only the photos of the selected folder','Ver só as fotos da pasta selecionada');
      photoBtn.setAttribute('aria-label',photoBtn.title);
    };
    paintPhotos();
    photoBtn.onclick=()=>{
      {const was=masonryPhotos();sessionPhotos='';localStorage.xMasonryPhotos=was?'0':'1';}
      if(masonryPhotos()){   // turned on: always shuffle first, like the videos
        if(extraPhotos||$('images').checked){masonryShuffledToken=scanToken;shuffleLibrary(undefined,false);}else masonryShuffleNext=true;
      }else masonryShuffleNext=false;
      masonryAnnounce=true;xBloom=true;   // the wall refreshes with the bloom and says what changed
      xRestore={scroll:root.scrollTop,shown:root._shown?.()||0};
      render();renderList();   // the side Library list shows the same set: photos only while the tick is on, videos otherwise
    };
    // photos and videos together (only when "Include images" is on): this tick, on by default, brings the pictures into the wall; off = videos only
    const mixBtn=document.createElement('button');mixBtn.type='button';mixBtn.className='x-photos x-mix';
    const paintMix=()=>{
      const show=$('images').checked&&!masonryPhotos();mixBtn.hidden=!show;if(!show)return;
      const on=masonryMix();mixBtn.setAttribute('aria-pressed',on);
      mixBtn.innerHTML='<i class="x-tick">'+window.icon('check',11)+'</i>'+window.icon('photo',16)+'<span>'+xt('Con fotos','With photos','Com fotos')+'</span>';
      mixBtn.title=on?xt('Fotos y videos juntos. Clic para dejar solo videos','Photos and videos together. Click for videos only','Fotos e vídeos juntos. Clique para só vídeos'):xt('Solo videos. Clic para mezclar también las fotos','Videos only. Click to mix the photos in too','Só vídeos. Clique para misturar as fotos também');
      mixBtn.setAttribute('aria-label',mixBtn.title);
    };
    paintMix();
    mixBtn.onclick=()=>{localStorage.xMasonryMix=masonryMix()?'0':'1';xBloom=true;xRestore={scroll:0,shown:0};render();renderList();};
    const photoGroup=document.createElement('div');photoGroup.className='x-group';photoGroup.append(mixBtn,photoBtn);
    const amb=barBtn('expand',xt('Modo ambiente: pantalla completa con scroll automático','Ambient mode: full screen with automatic scroll','Modo ambiente: tela cheia com rolagem automática'),()=>enterAmbient());
    const actions=document.createElement('div');actions.className='x-group';actions.append(dice,sound,amb);
    bar.append(orient,photoGroup,actions,volGroup);
  }
  // orientation filter: only the matching shapes stay in the wall
  const fits=cell=>{const mode=localStorage.xOrient||'all',r=cell._ratio;return mode==='all'||!r||(mode==='tall'?r>1:r<=1);};
  function applyOrient(){for(const cell of cells)cell.hidden=!fits(cell);layoutSoon();schedule();resolveOrient();}
  // With a shape filter on, the cards whose shape is not known yet are measured in the background (a few at a time, from the top), so the
  // wall settles on what really matches instead of emptying out as videos load one by one; when nothing matches it says so.
  let orientRun=0;const orientNote=document.createElement('div');orientNote.className='x-orient-empty';orientNote.hidden=true;
  function paintOrientNote(searching){
    const mode=localStorage.xOrient||'all';
    const any=cells.some(c=>!c.hidden);
    if(mode==='all'||any||!cells.length){orientNote.hidden=true;return;}
    const word=mode==='tall'?xt('verticales','vertical','verticais'):xt('horizontales','horizontal','horizontais');
    orientNote.innerHTML='';
    const msg=document.createElement('p');msg.textContent=searching?xt('Buscando videos '+word+'…','Looking for '+word+' videos…','Procurando vídeos '+word+'…'):xt('No hay videos '+word+' en esta carpeta','No '+word+' videos in this folder','Não há vídeos '+word+' nesta pasta');
    orientNote.append(msg);
    if(!searching){const b=document.createElement('button');b.type='button';b.textContent=xt('Mostrar todos','Show all','Mostrar todos');b.onclick=()=>{localStorage.xOrient='all';for(const x of root.querySelectorAll('.x-orient button'))x.setAttribute('aria-pressed',String(x.dataset.v==='all'));applyOrient();};orientNote.append(b);}
    orientNote.hidden=false;
  }
  async function resolveOrient(){
    const run=++orientRun;
    paintOrientNote(false);
    if((localStorage.xOrient||'all')==='all')return;
    const todo=cells.filter(c=>!c._ratio&&c._entry&&!c._entry.gif&&!c._entry.photo);
    if(!todo.length)return;
    paintOrientNote(true);
    let at=0,busy=0;
    await new Promise(done=>{
      const pump=()=>{
        if(run!==orientRun||!root.isConnected){done();return;}
        while(busy<4&&at<todo.length){
          const cell=todo[at++];if(cell._ratio)continue;busy++;
          entryRatio(cell._entry).then(r=>{
            busy--;if(run===orientRun&&r){cell._ratio=r;cell.hidden=!fits(cell);layoutSoon();}
            if(at%12===0)paintOrientNote(true);
            pump();
          });
        }
        if(busy===0&&at>=todo.length)done();
      };
      pump();
    });
    if(run===orientRun){layoutSoon();paintOrientNote(false);schedule();}
  }
  root.append(orientNote);
  setTimeout(()=>{if((localStorage.xOrient||'all')!=='all')resolveOrient();},1500);
  // in-place viewer: click a card to enlarge it, arrows move through the wall, Esc comes back
  // the video you were watching stays highlighted (and selected for the other modes) in the wall
  // a card far down the list is rendered in batches, one per frame, so the app never stalls on a long list
  function ensureCell(entry,done){
    const at=list.indexOf(entry);
    if(at<0||shown>at){return;}
    const step=()=>{if(!root.isConnected||shown>at||shown>=list.length){if(shown>at)done();return;}more();requestAnimationFrame(step);};
    requestAnimationFrame(step);
  }
  function markCell(entry,reveal){
    if(!entry)return;
    index=entries.indexOf(entry);activeId=entry.id;
    const cell=cells.find(c=>c._entry===entry);
    setCurrent(cell);
    if(!cell&&reveal){ensureCell(entry,()=>{if(activeId===entry.id)markCell(entry,reveal);});}
    if(cell){
      if(reveal&&root.isConnected){
        if(cell._on){const r=cell.getBoundingClientRect(),b=root.getBoundingClientRect();if(r.top<b.top||r.bottom>b.bottom)toCell(cell,'smooth');}
        else toCell(cell,'smooth');
      }
    }
    try{markCurrent();}catch{}
    if(reveal&&cell&&root.isConnected)cell.focus({preventScroll:true});
  }
  // how far each video got in this viewer: reopening it (here or in Individual) continues from there; a finished video starts over
  const xProgress=xProgressMap;
  function saveProgress(entry,video){
    const kept=xSaveProgress(entry,video);
    // the small card of that video jumps to the same point, so the wall shows where it was left
    const cell=cells.find(c=>c._entry===entry),thumb=cell&&cell.querySelector('video');
    if(thumb&&thumb.readyState>=1&&thumb.duration>0.3)thumb.currentTime=Math.min(xStartAt(entry),thumb.duration-.2);
    return kept;
  }
  function closeLightbox(keep,quiet){
    if(!lb)return;
    const watched=lb.entry;
    if(keep===true)xLbResume={entry:watched};
    // remember how far the video got: Individual (or the next time it opens) resumes from there
    if(saveProgress(watched,lb.el.querySelector('video')))resumeTimes.set(watched.id,xProgress.get(watched.id));
    document.removeEventListener('keydown',lb.key,true);
    if(lb.release){lb.release();lb.release=null;}
    for(const v of lb.el.querySelectorAll('video')){v.pause();v.removeAttribute('src');v.load();}
    lb.lock.inert=false;if(lb.railEl)lb.railEl.classList.remove('x-hush');
    lb.el._unfollow&&lb.el._unfollow();
    lb.el.remove();lb=null;schedule();
    if(!quiet)markCell(watched,true);   // quiet = the wall is being rebuilt anyway (dice, tab change): don't pull it back to that video
  }
  // another video from the whole wall (not only what is rendered); the list order is never touched
  // (it never renders cards: with an orientation filter on, only the cards already known can be told apart)
  function randomEntry(not,renderedOnly){
    if(list.length<2)return null;
    const filtered=(localStorage.xOrient||'all')!=='all';
    let pool=list;
    if(renderedOnly||filtered)pool=cells.filter(c=>!c.hidden).map(c=>c._entry);
    pool=pool.filter(e=>e!==not);
    return pool.length?pool[Math.floor(Math.random()*pool.length)]:null;
  }
  // the video you are watching and the new one trade places: that card changes in the wall and in the side list, everything else stays put
  function wallSwap(a,b){
    const ia=list.indexOf(a),ib=list.indexOf(b);if(ia<0||ib<0)return;
    list[ia]=b;list[ib]=a;
    const ca=cells.find(c=>c._entry===a),cb=cells.find(c=>c._entry===b);
    if(ca&&cb){const i=cells.indexOf(ca),j=cells.indexOf(cb);cells[i]=cb;cells[j]=ca;}
    else if(ca){
      const fresh=buildCell(b,ia),i=cells.indexOf(ca),th=ca.querySelector('video');
      if(th){lazyVideos.unobserve(th);vo.unobserve(th);th.pause();th.removeAttribute('src');th.load();}
      cells[i]=fresh;fresh._on=ca._on;ca._on=false;ca.replaceWith(fresh);
      if(curCell===ca)curCell=fresh;
    }
    layoutSoon();
  }
  // the dice on a card: that card (and only that one) trades places with another of its kind, in the wall and in the side list
  async function cellRoll(entry){
    const still=!!(entry.gif||entry.photo),orient=diceOrient();
    let pool=list.filter(e=>e!==entry&&(still?(e.gif||e.photo):(!e.gif&&!e.photo)));
    if(!pool.length)return;
    let e;
    if(orient==='all')e=pool[Math.floor(Math.random()*pool.length)];
    else{for(const c of cells)if(c._ratio)orientCache.set(c._entry.id,c._ratio);e=await pickByOrient(pool,orient);}
    if(!e||list.indexOf(entry)<0)return;
    const swapped=swapSlots(entry.id,e.id);
    wallSwap(entry,e);
    markCell(e,false);   // the card that just came in is the selected one, in the wall and in the library
    if(swapped){keepListScroll=true;renderList();}
  }
  window.xWallSwap=(a,b)=>{if(!grid.isConnected)return false;wallSwap(a,b);return true;};
  // the side list: a click selects the card in the wall without rebuilding it, a double click opens it in the viewer
  window.xMasonryFocus=(entry,open)=>{if(!grid.isConnected||list.indexOf(entry)<0)return false;if(open)openLightbox(entry);else markCell(entry,true);return true;};   // lets the side list roll a card in the open wall too
  function lbSwapTo(e){
    const watching=lb&&lb.entry,swapped=watching&&e&&swapSlots(watching.id,e.id);
    if(swapped)wallSwap(watching,e);
    openLightbox(e);
    if(swapped){keepListScroll=true;renderList();}
  }
  async function lbRandom(){
    if(!lb)return;
    const orient=diceOrient(),watching=lb.entry;
    const still=!!(watching.gif||watching.photo);
    if(orient==='all'){const e=randomEntry(watching);if(e)lbSwapTo(e);return;}
    for(const c of cells)if(c._ratio)orientCache.set(c._entry.id,c._ratio);   // shapes already measured in the wall cost nothing
    const pool=list.filter(e=>e!==watching&&(still?(e.gif||e.photo):(!e.gif&&!e.photo)));
    const e=await pickByOrient(pool,orient);
    if(!lb||lb.entry!==watching)return;
    if(e)lbSwapTo(e);else toast(orient==='tall'?xt('No encontré otro vertical','No other vertical one found','Não achei outro vertical'):xt('No encontré otro horizontal','No other horizontal one found','Não achei outro horizontal'));
  }
  // the top dice with the viewer open: the whole wall is reshuffled and the viewer comes back on another video
  window.xLightboxReshuffle=()=>{
    if(!lb||!grid.isConnected)return false;
    const watching=lb.entry,still=!!(watching.gif||watching.photo),orient=diceOrient();
    const pool=list.filter(e=>e!==watching&&(still?(e.gif||e.photo):(!e.gif&&!e.photo)));
    const go=e=>{
      if(!lb||lb.entry!==watching)return;
      const next=e||watching;
      closeLightbox(true,true);   // the rebuilt wall reopens the viewer on the selected video
      index=entries.indexOf(next);activeId=next.id;
      xBloom=true;shuffleLibrary(undefined,next.id);render();
    };
    if(orient==='all')go(pool[Math.floor(Math.random()*pool.length)]);else pickByOrient(pool,orient).then(go);
    return true;
  };
  function lbStep(dir){
    const hid=new Set(cells.filter(c=>c.hidden).map(c=>c._entry));
    const seq=list.filter(e=>!hid.has(e));
    if(!lb||!seq.length)return;
    openLightbox(seq[(seq.indexOf(lb.entry)+dir+seq.length)%seq.length]);
  }
  function openLightbox(entry){
    if(lb&&lb.entry===entry)return;   // the second click of a double click lands here: nothing to redo
    if(!lb){
      const el=document.createElement('div');el.className='x-lightbox';
      // the viewer ignores the mouse for a moment, so the second click of a double click can't pause or zoom the video
      el.style.pointerEvents='none';setTimeout(()=>{if(lb&&lb.el===el)el.style.pointerEvents='';},450);
      // the viewer sits exactly over the wall and follows it whenever the window or the layout changes
      const place=()=>{const r=root.getBoundingClientRect();Object.assign(el.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});};
      place();
      const follow=new ResizeObserver(place);follow.observe(root);follow.observe(document.documentElement);
      window.addEventListener('resize',place);
      el._unfollow=()=>{follow.disconnect();window.removeEventListener('resize',place);};
      el.addEventListener('click',event=>{if(event.target===el||event.target.classList.contains('x-lb-stage'))closeLightbox();});
      // a card from the side list, the carousel or the wall dropped on the viewer plays here
      el.addEventListener('dragover',event=>{if(xDragHas(event)){event.preventDefault();event.dataTransfer.dropEffect='copy';el.classList.add('x-drop');}});
      el.addEventListener('dragleave',event=>{if(!event.relatedTarget||!el.contains(event.relatedTarget))el.classList.remove('x-drop');});
      el.addEventListener('drop',event=>{
        el.classList.remove('x-drop');
        const d=xDragText(event);if(!d.startsWith('entry:'))return;
        const dropped=entries.find(x=>x.id===d.slice(6));if(!dropped||!list.includes(dropped)||(lb&&lb.entry===dropped))return;
        event.preventDefault();event.stopPropagation();lbSwapTo(dropped);
      });
      // photos and GIFs in the viewer: same right-click menu (videos have the player's own)
      el.addEventListener('contextmenu',event=>{
        if(!lb||lb.release||event.target.closest('button'))return;
        const e=lb.entry;
        showCtx(event,e.name,[
          {icon:'open',label:xt('Abrir en Individual','Open in Individual','Abrir em Individual'),run:()=>{closeLightbox();openSingle(e);}},
          {icon:'close',label:xt('Cerrar visor','Close viewer','Fechar visor'),run:closeLightbox},
          ...commonItems(e),
          trashItem(e,el.querySelector('img'))]);
      });
      const key=event=>{
        // Ctrl (or Cmd: a Mac keeps Ctrl + arrows for its desktops) + arrows: previous / next video (plain arrows keep seeking inside the video, N / P also switch)
        if((event.ctrlKey||event.metaKey)&&!event.altKey&&(event.key==='ArrowRight'||event.key==='ArrowLeft')){
          event.preventDefault();event.stopPropagation();lbStep(event.key==='ArrowRight'?1:-1);return;
        }
        if((event.key==='r'||event.key==='R')&&!event.ctrlKey&&!event.metaKey&&!event.altKey){event.preventDefault();event.stopPropagation();lbRandom();return;}
        if(event.key==='Escape'){
          event.preventDefault();event.stopPropagation();
          // videos: Esc first closes an open speed/zoom/info popup, then the viewer
          if(lb&&lb.release&&playerKeys)playerKeys.escape();else closeLightbox();
        }else if(lb&&!lb.release&&(event.key==='ArrowRight'||event.key==='ArrowLeft')){
          event.preventDefault();event.stopPropagation();lbStep(event.key==='ArrowRight'?1:-1);
        }
      };
      document.addEventListener('keydown',key,true);
      (ambient?root:document.body).append(el);
      // the viewer owns the focus: the wall behind can't be scrolled, tabbed into or dragged by its scrollbar
      const lock=ambient?grid:root;lock.inert=true;
      const railEl=rails.get(root)?.rail;if(railEl)railEl.classList.add('x-hush');   // a class, because the rail rewrites its inline style on every measure
      el.addEventListener('wheel',event=>{if(!event.target.closest('.player-pop'))event.preventDefault();},{passive:false});
      el.tabIndex=-1;el.focus({preventScroll:true});
      lb={el,key,entry,release:null,railEl,lock};schedule();
    }
    const prev=lb.entry;
    lb.entry=entry;
    {const at=entries.indexOf(entry);if(at>=0){index=at;activeId=entry.id;markCurrent();
      // the side list shows the new video too: if its row is not on screen, the list re-centers on it
      // (the side list only highlights it: it never scrolls by itself while you flip through the viewer)
      }}   // the Library list follows the video being watched
    const el=lb.el;
    if(prev!==entry)saveProgress(prev,el.querySelector('video'));
    for(const v of el.querySelectorAll('video')){v.pause();v.removeAttribute('src');v.load();}
    if(lb.release){lb.release();lb.release=null;}
    el.replaceChildren();
    const stage=document.createElement('div');stage.className='x-lb-stage';
    let media;
    if(entry.gif||entry.photo){media=xPlayer(entry,{controls:false,loop:true});stage.append(media);attachPhotoZoom(stage,media,entry);}
    else{
      // the very same player engine as Individual: seek bar, speed, zoom and pan, frame step, rotate, info, volume memory and shortcuts
      media=makeMedia(entry);media._entry=entry;
      const tile=document.createElement('div');tile.className='tile individual-player';
      stage.append(tile);
      const outer=releasePlayer;
      if(localStorage.repeatVideo===undefined)repeatVideo=true;   // loop is on by default here; a choice made with the repeat button is kept
      individualPlayer(media,entry,tile,{dice:()=>lbRandom(),step:(dir,manual)=>{
        // when a video ends the next one simply takes its place in this same viewer (nothing closes); at the end of the wall it waits, unless "repeat list" is on
        const hid=new Set(cells.filter(c=>c.hidden).map(c=>c._entry)),seq=list.filter(e=>!hid.has(e));
        if(!manual&&!$('loop').checked&&lb&&seq.indexOf(lb.entry)+dir>=seq.length)return;
        lbStep(dir);
      }});
      lb.release=releasePlayer;releasePlayer=outer;
      const resume=xProgress.get(entry.id);
      if(resume&&media.tagName==='VIDEO')media.addEventListener('loadedmetadata',()=>{if(media.duration>resume+.5)media.currentTime=resume;},{once:true});
      playerKeys.next=()=>lbStep(1);playerKeys.prev=()=>lbStep(-1);
      const baseEscape=playerKeys.escape;
      playerKeys.escape=()=>baseEscape()||(closeLightbox(),true);
    }
    const nav=(txt,dir,label)=>{const b=document.createElement('button');b.type='button';b.className='x-lb-nav '+(dir<0?'x-lb-prev':'x-lb-next');b.textContent=txt;b.title=label;b.setAttribute('aria-label',label);b.onclick=event=>{event.stopPropagation();lbStep(dir);};return b;};
    const close=document.createElement('button');close.type='button';close.className='x-lb-close';close.innerHTML=window.icon('close',18);
    close.title=xt('Cerrar (Esc)','Close (Esc)','Fechar (Esc)');close.setAttribute('aria-label',close.title);close.onclick=closeLightbox;
    const open=document.createElement('button');open.type='button';open.className='x-lb-open';
    open.textContent=xt('Abrir en Individual','Open in Individual','Abrir em Individual');
    open.onclick=()=>{const e=lb.entry;closeLightbox();openSingle(e);};
    const dice=document.createElement('button');dice.type='button';dice.className='x-lb-dice';dice.innerHTML=window.icon('dice',18);
    dice.title=xt('Otro video al azar (R)','Another random video (R)','Outro vídeo aleatório (R)');dice.setAttribute('aria-label',dice.title);dice.onclick=event=>{event.stopPropagation();lbRandom();};
    const lbOrient=buildDiceOrient();lbOrient.classList.add('x-lb-orient');
    let fitGroup=null;
    if(entry.gif||entry.photo){
      // two fits for photos: whole image visible (fit to height) or full width with vertical scroll (fit to width)
      fitGroup=document.createElement('div');fitGroup.className='x-lb-fit';fitGroup.setAttribute('role','group');
      const svgW='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5v14M21 5v14M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3"/></svg>';
      const svgH='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h14M5 21h14M12 7v10M9 10l3-3 3 3M9 14l3 3 3-3"/></svg>';
      const paintFit=()=>{const m=localStorage.xLbFit==='width'?'width':'height';media._zoomReset&&media._zoomReset();stage.classList.toggle('fit-w',m==='width');stage.scrollTop=0;for(const b of fitGroup.children)b.setAttribute('aria-pressed',b.dataset.fit===m);};
      const fitBtn=(mode,svg,label)=>{const b=document.createElement('button');b.type='button';b.dataset.fit=mode;b.innerHTML=svg;b.title=label;b.setAttribute('aria-label',label);b.onclick=event=>{event.stopPropagation();localStorage.xLbFit=mode;paintFit();};return b;};
      fitGroup.append(fitBtn('width',svgW,xt('Ajustar al ancho','Fit to width','Ajustar à largura')),fitBtn('height',svgH,xt('Ajustar al alto','Fit to height','Ajustar à altura')));
      paintFit();
    }
    el.append(dice,lbOrient,stage,nav('‹',-1,xt('Anterior (P)','Previous (P)','Anterior (P)')),nav('›',1,xt('Siguiente (N)','Next (N)','Próximo (N)')),open,close);
    if(fitGroup)el.append(fitGroup);
    if(media.tagName==='VIDEO')media.play().catch(()=>{});
    markCell(entry,false);
  }
  // ambient mode: the wall alone, full screen, drifting down by itself; it stops while the mouse moves
  function exitAmbient(){
    if(!ambient)return;
    const a=ambient;ambient=null;
    cancelAnimationFrame(a.raf);clearTimeout(a.idle);clearTimeout(a.wrap);clearInterval(a.nowTimer);grid.style.removeProperty('--drift');
    root.removeEventListener('wheel',a.wheel,true);
    if(a.rail){a.rail.rail.removeEventListener('pointerdown',a.railDown);a.rail.rail.removeEventListener('pointermove',a.railMove);a.rail.setBounce(false);document.body.append(a.rail.rail);setTimeout(()=>a.rail.measure(),120);}
    document.removeEventListener('keydown',a.key,true);document.removeEventListener('fullscreenchange',a.fs);
    root.removeEventListener('pointermove',a.move);
    a.bar.remove();root.classList.remove('ambient','active','paused','ambient-fade');
    if(document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});
    schedule();
  }
  async function enterAmbient(){
    if(ambient)return;
    closeLightbox();
    const a=ambient={paused:false,moving:false,wrapping:false,speed:1,auto:true,acc:0,last:0,raf:0,idle:0,wrap:0};
    root.classList.add('ambient');
    const bar2=document.createElement('div');bar2.className='x-ambient-bar';
    // row 1: what is in the middle of the screen
    const head=document.createElement('div');head.className='x-ambient-head';
    const now=document.createElement('strong');now.className='x-ambient-now';
    const count=document.createElement('span');count.className='x-ambient-count';
    head.append(now,count);
    const spotOf=(x,y)=>document.elementFromPoint(x,y)?.closest?.('.x-item');
    const centerCell=()=>{
      // cheap: ask the browser what is under the middle of the screen, nudging a few px if that lands in a gap
      const cx=innerWidth/2,cy=innerHeight/2;
      for(const [dx,dy] of [[0,0],[14,0],[-14,0],[0,14],[0,-14],[40,40],[-40,-40]]){const c=spotOf(cx+dx,cy+dy);if(c&&!c.hidden)return c;}
      return null;
    };
    a.now=()=>{
      const c=centerCell();a.center=c?c._entry:a.center;
      const name=a.center?a.center.name:'';
      if(now.textContent!==name)now.textContent=name;
      const at=a.center?list.indexOf(a.center)+1:0;count.textContent=at?at+' / '+list.length:'';
    };
    // row 2, left: automatic scroll (switch) and its speed
    const autoSw=document.createElement('button');autoSw.type='button';autoSw.className='x-switch';autoSw.setAttribute('role','switch');
    const swLabel=xt('Desplazamiento automático','Auto-scroll','Rolagem automática');
    autoSw.innerHTML='<i class="x-switch-track"><i></i></i><span>'+swLabel+'</span>';
    autoSw.title=xt('Activa o desactiva el desplazamiento solo (Espacio)','Turn automatic scrolling on or off (Space)','Liga ou desliga a rolagem automática (Espaço)');
    const speed=document.createElement('div');speed.className='x-seg x-ambient-speed';speed.setAttribute('role','group');
    speed.setAttribute('aria-label',xt('Velocidad del desplazamiento','Scroll speed','Velocidade da rolagem'));speed.title=speed.getAttribute('aria-label')+' (↑ ↓)';
    const paintSpeed=()=>{for(const b of speed.querySelectorAll('button'))b.setAttribute('aria-pressed',Number(b.dataset.v)===a.speed);};
    const paint=()=>{autoSw.setAttribute('aria-checked',a.auto);speed.classList.toggle('off',!a.auto);for(const b of speed.querySelectorAll('button'))b.disabled=!a.auto;};
    for(const v of [.5,1,2,4]){const b=document.createElement('button');b.type='button';b.dataset.v=v;b.textContent=v+'×';b.onclick=()=>{a.speed=v;paintSpeed();};speed.append(b);}
    const toggle=()=>{a.auto=!a.auto;paint();wake();};
    autoSw.onclick=toggle;paintSpeed();paint();
    // density: more or fewer cards on screen, also in full screen
    const densBox=document.createElement('div');densBox.className='x-ambient-dens';densBox.title=xt('Densidad de la grilla','Grid density','Densidade da grade');
    const dFew=document.createElement('span'),dMany=document.createElement('span');dFew.innerHTML=window.icon('sGrid',13);dMany.innerHTML=window.icon('sGrid',17);
    const dr=document.createElement('input');dr.type='range';dr.min=0;dr.max=1000;dr.step=4;dr.value=toPos(size);dr.setAttribute('aria-label',densBox.title);
    dr.oninput=()=>{setTarget(toSize(Number(dr.value)));wake();};ambDens=dr;
    densBox.append(dFew,dr,dMany);
    const left=document.createElement('div');left.className='x-ambient-left';left.append(autoSw,speed,densBox);
    // row 2, right: labelled actions with their key
    const act=(ico,text,hint,fn)=>{const b=document.createElement('button');b.type='button';b.className='x-ambient-act';b.innerHTML=window.icon(ico,17)+'<span>'+text+'</span><kbd>'+hint+'</kbd>';b.onclick=fn;return b;};
    // jump: glide to another video of the whole wall, spotlight it, keep it selected; the list is not reshuffled
    const jump=()=>{
      const e=randomEntry(a.center,true);if(!e)return;
      const cell=cells.find(c=>c._entry===e);if(!cell)return;
      markCell(e,false);
      a.hold=performance.now()+1500;
      toCell(cell,'smooth');
      for(const t of [650,1300])setTimeout(()=>{if(ambient===a&&!lb&&!a.moving)toCell(cell);},t);
      cell.classList.remove('x-spot');void cell.offsetWidth;cell.classList.add('x-spot');
      setTimeout(()=>cell.classList.remove('x-spot'),1700);
    };
    const view=()=>{a.now();if(a.center)openLightbox(a.center);};
    a.jump=jump;a.view=view;
    const right=document.createElement('div');right.className='x-ambient-right';
    right.append(
      act('dice',xt('Al azar','Random','Aleatório'),'R',jump),
      act('expand',xt('Abrir','Open','Abrir'),'Enter',view),
      act('close',xt('Salir','Exit','Sair'),'Esc',exitAmbient));
    const row=document.createElement('div');row.className='x-ambient-row';row.append(left,right);
    bar2.append(head,row);root.append(bar2);a.bar=bar2;
    // the bar shows while you move the mouse or touch a key, then gets out of the way
    const wake=()=>{root.classList.add('active');clearTimeout(a.idle);a.idle=setTimeout(()=>{a.moving=false;root.classList.remove('active');},5000);};
    a.wake=wake;
    a.nowTimer=setInterval(a.now,400);a.now();
    // our own rail (with the bounce) lives inside the full screen; hands off while you use it or the wheel
    const rr=rails.get(root);
    if(rr){a.rail=rr;root.append(rr.rail);rr.setBounce(true);}
    const hold=()=>{a.hold=performance.now()+2500;};
    a.wheel=event=>{if(!event.ctrlKey&&!event.metaKey)hold();};
    root.addEventListener('wheel',a.wheel,{passive:true,capture:true});
    a.railDown=()=>{hold();};
    a.rail?.rail.addEventListener('pointerdown',a.railDown);
    a.railMove=event=>{if(event.buttons)hold();};
    a.rail?.rail.addEventListener('pointermove',a.railMove);
    a.move=event=>{
      if(Math.abs(event.movementX)+Math.abs(event.movementY)<2)return;
      a.moving=true;a.wake();a.now();
    };
    root.addEventListener('pointermove',a.move);
    a.key=event=>{
      if(lb)return;   // the viewer on top owns the keys
      if(event.key==='r'||event.key==='R'){event.preventDefault();event.stopPropagation();a.jump();}
      else if(event.key==='Enter'){event.preventDefault();event.stopPropagation();a.view();}
      else if(event.key==='Escape'){event.preventDefault();event.stopPropagation();exitAmbient();}
      else if(event.code==='Space'){event.preventDefault();event.stopPropagation();toggle();}
      else if(event.key==='ArrowUp'||event.key==='ArrowDown'){a.wake();}
      else if(event.key==='ArrowUp'||event.key==='ArrowDown'){
        event.preventDefault();event.stopPropagation();
        const all=[.5,1,2,4],at=Math.max(0,Math.min(all.length-1,all.indexOf(a.speed)+(event.key==='ArrowUp'?1:-1)));
        a.speed=all[at];paintSpeed();
      }
    };
    document.addEventListener('keydown',a.key,true);
    a.fs=()=>{if(document.fullscreenElement!==root)exitAmbient();};
    try{await root.requestFullscreen();}catch{}
    if(ambient!==a)return;
    document.addEventListener('fullscreenchange',a.fs);
    if(shown<list.length)more();   // one extra batch ahead of the drift, so nothing pops in
    a.rail?.measure();setTimeout(()=>a.rail?.measure(),250);
    const tick=ts=>{
      a.raf=requestAnimationFrame(tick);
      const dt=Math.min(64,a.last?ts-a.last:16);a.last=ts;
      if(!a.auto||a.moving||a.wrapping||lb||performance.now()<(a.hold||0))return;
      // sub-pixel drift: scrollTop only moves in whole pixels, the leftover fraction is a GPU translate of the grid,
      // so even 0.5x (15 px/s) glides at the display's frame rate instead of stepping
      if(Math.abs(root.scrollTop-a.base)>1.5||a.pos===undefined)a.pos=root.scrollTop;   // someone else moved the wall: follow it
      a.pos+=dt*.03*a.speed;
      const whole=Math.floor(a.pos);
      root.scrollTop=whole;a.base=root.scrollTop;
      grid.style.setProperty('--drift',(-(a.pos-whole)).toFixed(3)+'px');
      if(shown>=list.length&&root.scrollHeight>root.clientHeight*1.2&&root.scrollTop+root.clientHeight>=root.scrollHeight-6){
        a.wrapping=true;root.classList.add('ambient-fade');
        a.wrap=setTimeout(()=>{root.scrollTop=0;root.classList.remove('ambient-fade');a.wrap=setTimeout(()=>{a.wrapping=false;},450);},650);
      }
    };
    a.raf=requestAnimationFrame(tick);
  }
  const zoomWrap=document.createElement('div');zoomWrap.className='x-zoomwrap';zoomWrap.append(bar);
  if(kind==='masonry'){
    // the strip can get out of the way: hide it behind a small tab, or tear it off and drag it wherever it bothers less (all remembered)
    const grip=document.createElement('span');grip.className='x-bar-grip';grip.innerHTML='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';
    const mkBtn=(cls,svg,label)=>{const b=document.createElement('button');b.type='button';b.className='x-barbtn x-bar-ctl '+cls;b.innerHTML=svg;b.title=label;b.setAttribute('aria-label',label);return b;};
    const SVG=(d)=>'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
    const hideBtn=mkBtn('x-bar-hide',SVG('<path d="m6 15 6-6 6 6"/>'),xt('Ocultar el panel','Hide the panel','Ocultar o painel'));
    const floatBtn=mkBtn('x-bar-float-btn','',xt('Desacoplar para moverlo','Detach to move it','Desacoplar para mover'));
    const tab=document.createElement('button');tab.type='button';tab.className='x-bar-tab';
    tab.innerHTML=SVG('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>');
    tab.title=xt('Mostrar el panel','Show the panel','Mostrar o painel');tab.setAttribute('aria-label',tab.title);
    const ctl=document.createElement('div');ctl.className='x-group x-bar-ctls';ctl.append(floatBtn,hideBtn);
    bar.prepend(grip);bar.append(ctl);zoomWrap.append(tab);
    let state=localStorage.xBarState||'dock',pos=null;
    try{pos=JSON.parse(localStorage.xBarPos||'null');}catch{}
    const place=()=>{
      if(state!=='float'){bar.style.removeProperty('left');bar.style.removeProperty('top');return;}
      const r=bar.getBoundingClientRect(),w=r.width||520,h=r.height||48;
      const p=pos||{x:innerWidth-w-60,y:120};
      p.x=Math.max(6,Math.min(p.x,innerWidth-w-6));p.y=Math.max(6,Math.min(p.y,innerHeight-h-6));
      bar.style.left=p.x+'px';bar.style.top=p.y+'px';pos=p;
    };
    const paint=()=>{
      zoomWrap.dataset.bar=state;
      bar.hidden=state==='hide';tab.hidden=state!=='hide';
      bar.classList.toggle('x-bar-floating',state==='float');
      floatBtn.innerHTML=state==='float'?SVG('<path d="M4 4h16v6H4z"/><path d="M12 14v6M9 17l3 3 3-3"/>'):window.icon('detach',16);
      const label=state==='float'?xt('Acoplar de nuevo arriba','Dock it back on top','Acoplar de volta ao topo'):xt('Desacoplar para moverlo','Detach to move it','Desacoplar para mover');
      floatBtn.title=label;floatBtn.setAttribute('aria-label',label);floatBtn.setAttribute('aria-pressed',state==='float');
      place();
    };
    const set=next=>{state=next;localStorage.xBarState=next;paint();if(next==='hide')tab.focus({preventScroll:true});};
    hideBtn.onclick=()=>set('hide');
    tab.onclick=()=>set(localStorage.xBarWas==='float'?'float':'dock');
    floatBtn.onclick=()=>set(state==='float'?'dock':'float');
    // remember which way it came back from the tab
    const rememberWas=()=>{localStorage.xBarWas=state==='float'?'float':'dock';};
    const hideOrig=hideBtn.onclick;hideBtn.onclick=()=>{rememberWas();hideOrig();};
    bar.addEventListener('pointerdown',event=>{
      if(state!=='float'||event.button!==0||event.target.closest('button,input,select'))return;
      event.preventDefault();
      const sx=event.clientX,sy=event.clientY,o={...pos};bar.setPointerCapture(event.pointerId);bar.classList.add('x-bar-moving');
      const move=e=>{pos={x:o.x+e.clientX-sx,y:o.y+e.clientY-sy};place();};
      const up=()=>{bar.removeEventListener('pointermove',move);bar.removeEventListener('pointerup',up);bar.removeEventListener('pointercancel',up);bar.classList.remove('x-bar-moving');localStorage.xBarPos=JSON.stringify(pos);};
      bar.addEventListener('pointermove',move);bar.addEventListener('pointerup',up);bar.addEventListener('pointercancel',up);
    });
    const onResize=()=>{if(root.isConnected)place();};
    addEventListener('resize',onResize);xCleanup.push(()=>removeEventListener('resize',onResize));
    paint();requestAnimationFrame(place);
  }
  root.addEventListener('wheel',event=>{
    if(!event.ctrlKey&&!event.metaKey)return;
    event.preventDefault();
    setTarget(target*Math.exp(-event.deltaY*.0016));
  },{passive:false});
  root._shown=()=>shown;
  // Videos in the grid move by themselves, but only the few nearest to the middle of the view play at once
  // (cheap on CPU/GPU/memory); the rest stay on their poster frame. Follows the "animated thumbnails" checkbox.
  const autoplay=kind==='masonry',vis=new Set(),playing=new Set();
  let tick=0;
  const mid=()=>{const r=root.getBoundingClientRect();return r.top+r.height/2;};
  const dist=(v,m)=>{const r=v.getBoundingClientRect();return Math.abs(r.top+r.height/2-m);};
  const pick=()=>{
    tick=0;
    const m=mid();let spent=0;
    const ranked=$('preview').checked&&!lb?[...vis].filter(v=>v.readyState>=2).sort((a,b)=>dist(a,m)-dist(b,m)):[];
    const want=new Set();
    for(const v of ranked){const c=xPreviewCost(v);if(spent+c>X_PREVIEW_BUDGET&&want.size)continue;spent+=c;want.add(v);}
    for(const v of [...playing])if(!want.has(v)){playing.delete(v);if(!v.matches(':hover'))v.pause();}
    for(const v of want)if(!playing.has(v)){playing.add(v);v.play().catch(()=>playing.delete(v));}
  };
  const schedule=()=>{if(!tick)tick=setTimeout(pick,140);};
  const vo=new IntersectionObserver(list=>{for(const e of list)e.isIntersecting?vis.add(e.target):(vis.delete(e.target),playing.delete(e.target),e.target.pause());schedule();},{root,rootMargin:'0px'});
  if(autoplay){
    root.addEventListener('scroll',schedule,{passive:true});
    $('preview').addEventListener('change',schedule);
    xCleanup.push(()=>{vo.disconnect();clearTimeout(tick);$('preview').removeEventListener('change',schedule);});
  }
  xCleanup.push(()=>{cancelAnimationFrame(raf);imgQueue.pending.length=0;vidQueue.pending.length=0;for(const c of cells)c._thumb?._release?.();closeLightbox(extraMode!=='masonry'||browsing||mosaic,true);exitAmbient();});
  // Entering the wall starts only the videos on screen (and just past it): dozens of videos starting at once stall the GPU for half a second.
  // Once the wall has settled, the wide preload (well past the screen) takes over, so scrolling still finds the videos ready.
  const lazyWatched=new Set();
  const lazyHit=items=>{for(const e of items)if(e.isIntersecting){lazyVideos.unobserve(e.target);e.target._load&&e.target._load();}};
  const lazyNear=new IntersectionObserver(lazyHit,{root,rootMargin:'150px'});
  let lazyFar=null;
  const lazyVideos={
    observe(el){lazyWatched.add(el);lazyNear.observe(el);if(lazyFar)lazyFar.observe(el);},
    unobserve(el){lazyWatched.delete(el);lazyNear.unobserve(el);if(lazyFar)lazyFar.unobserve(el);},
    disconnect(){lazyWatched.clear();lazyNear.disconnect();if(lazyFar)lazyFar.disconnect();}
  };
  const lazyWiden=setTimeout(()=>{if(!root.isConnected)return;lazyFar=new IntersectionObserver(lazyHit,{root,rootMargin:'700px'});for(const el of lazyWatched)lazyFar.observe(el);},1500);
  xCleanup.push(()=>{clearTimeout(lazyWiden);lazyVideos.disconnect();});
  root.style.setProperty('--cell',size+'px');
  // masonry is a dense grid on an 8px row unit: each cell spans the rows its real proportions need, and some span two columns,
  // so big and small, wide and tall videos mix and the screen fills up
  const cells=[];let layoutFrame=0,curCell=null,winRaf=0,anchor=null,anchorOff=0,anchorTimer=0,trackCell=null,trackFrac=0,trackFreeze=0,lastH=0;
  // Only the cards near the screen are in the page: the rest keep their place (position and size are already worked out) but are not
  // rendered, and their video is released. A wall of thousands of cards costs the same as one of a few hundred.
  const gridTop=()=>grid.getBoundingClientRect().top-root.getBoundingClientRect().top+root.scrollTop;
  const attach=cell=>{
    if(cell._on)return;
    cell._on=true;grid.append(cell);
    const th=cell._thumb;
    if(th&&th._unloaded){th._unloaded=false;th._rearm&&th._rearm();lazyVideos.observe(th);}
  };
  const detach=cell=>{
    if(!cell._on)return;
    cell._on=false;cell.remove();
    const th=cell._thumb;
    if(th&&th.tagName==='VIDEO'&&th.getAttribute('src')){th.pause();th.removeAttribute('src');th.load();th._queued=false;th._tries=0;th._unloaded=true;if(th._release){const free=th._release;th._release=null;free();}}
    else if(th&&th.tagName==='VIDEO'&&th._queued){th._queued=false;th._unloaded=true;}
    else if(th&&th.tagName==='IMG'&&th._load&&!(th.complete&&th.naturalWidth>0)){   // a photo that never arrived: its request is cancelled (the browser aborts it) and asked again if the card comes back
      if(th.getAttribute('src'))th.removeAttribute('src');
      th._queued=false;th._unloaded=true;if(th._release){th._release();th._release=null;}
    }
  };
  function winSync(){
    if(kind!=='masonry')return;
    const h=root.clientHeight||innerHeight,top=root.scrollTop-gridTop(),lo=top-h*1.2,hi=top+h*2.2,keepLo=top-h*2.4,keepHi=top+h*3.4;
    if(performance.now()>trackFreeze)lastH=h;
    for(const cell of cells){
      if(cell._top===undefined)continue;
      if(cell.hidden){detach(cell);continue;}
      if(cell._on){if(cell._bot<keepLo||cell._top>keepHi)detach(cell);}
      else if(cell._bot>=lo&&cell._top<=hi)attach(cell);
    }
  }
  const winSoon=()=>{if(!winRaf)winRaf=requestAnimationFrame(()=>{winRaf=0;winSync();});};
  const setCurrent=cell=>{if(curCell&&curCell!==cell)curCell.classList.remove('current');grid.querySelector('.x-item.current')?.classList.remove('current');curCell=cell||null;if(cell)cell.classList.add('current');};
  // bring a card to the middle of the view (also when it is not in the page right now)
  const toCell=(cell,behavior)=>{
    if(layoutFrame){cancelAnimationFrame(layoutFrame);layout();}
    if(cell._top===undefined){cell.scrollIntoView({block:'center',behavior});return;}
    const y=Math.max(0,gridTop()+(cell._top+cell._bot)/2-root.clientHeight/2);
    if(behavior==='smooth'&&Math.abs(y-root.scrollTop)<root.clientHeight*2){attach(cell);root.scrollTo({top:y,behavior:'smooth'});}
    else{root.scrollTop=y;winSync();}
  };
  if(kind==='masonry'){
    root.addEventListener('scroll',winSoon,{passive:true});xCleanup.push(()=>cancelAnimationFrame(winRaf));
    if(ON_MAC)xCleanup.push(watchFling(root));
    // the window changing size (full screen on or off) comes before anything else: the card in the middle is remembered from then on
    // remembers the card in the middle of what was on screen the instant before the window changes size (once per change)
    const captureMid=()=>{
      if(performance.now()<trackFreeze||!lastH)return;
      trackFreeze=performance.now()+3000;
      const mid=root.scrollTop-gridTop()+lastH/2;let bd=1e12,best=null;
      for(const c of cells){if(c.hidden||c._top===undefined)continue;const d=Math.abs((c._top+c._bot)/2-mid);if(d<bd){bd=d;best=c;}}
      trackCell=best;trackFrac=best?((best._top+best._bot)/2-mid)/lastH:0;
    };
    const onWinResize=captureMid;root._capture=captureMid;
    addEventListener('resize',onWinResize,true);xCleanup.push(()=>removeEventListener('resize',onWinResize,true));
    root._track=()=>({t:trackCell&&trackCell._entry.name,f:trackFrac,a:anchor&&anchor._entry.name});
  }
  // keyboard: arrows scroll the wall (Page Up/Down a full screen, Home/End jump to the ends); it never steals keys from a field, a menu or the viewer
  if(kind==='masonry'){
    const wallKey=event=>{
      if(!root.isConnected||lb||ambient||event.ctrlKey||event.altKey||event.metaKey||event.defaultPrevented)return;
      const tag=(event.target&&event.target.tagName)||'';if(/^(INPUT|TEXTAREA|SELECT)$/.test(tag)||event.target.isContentEditable)return;
      if(document.querySelector('dialog[open],.ctxmenu'))return;
      const h=root.clientHeight;let to=null;
      if(event.key==='ArrowDown')to=root.scrollTop+h*.35;else if(event.key==='ArrowUp')to=root.scrollTop-h*.35;
      else if(event.key==='PageDown')to=root.scrollTop+h*.9;else if(event.key==='PageUp')to=root.scrollTop-h*.9;
      else if(event.key==='Home')to=0;else if(event.key==='End')to=root.scrollHeight;
      if(to===null)return;
      event.preventDefault();anchor=null;
      root.scrollTo({top:Math.max(0,to),behavior:event.repeat||event.key==='Home'||event.key==='End'?'auto':'smooth'});
    };
    document.addEventListener('keydown',wallKey);xCleanup.push(()=>document.removeEventListener('keydown',wallKey));
    // drag with the hand: the whole wall moves, like going forward with the arrows (with a little glide when let go)
    let down=false,moved=false,sy=0,st=0,lastY=0,lastT=0,vel=0,glideRaf=0;
    const stopGlide=()=>{cancelAnimationFrame(glideRaf);glideRaf=0;};
    const swallow=event=>{event.stopPropagation();event.preventDefault();};
    root.addEventListener('pointerdown',event=>{
      if(event.button!==0||event.pointerType==='touch'||lb||event.altKey||event.ctrlKey)return;
      if(event.target.closest('.x-zoombar,.x-bar-tab,.x-actbtn,input,select,textarea,.rail,.x-ambient-bar,.x-lightbox'))return;
      stopGlide();down=true;moved=false;sy=lastY=event.clientY;st=root.scrollTop;vel=0;lastT=performance.now();anchor=null;
    },true);
    const onMove=event=>{
      if(!down)return;
      const dy=event.clientY-sy;
      if(!moved){if(Math.abs(dy)<6)return;moved=true;root.classList.add('x-panning');}
      root.scrollTop=st-dy;
      const now=performance.now(),dt=Math.max(1,now-lastT);vel=vel*.6+((lastY-event.clientY)/dt)*.4;lastY=event.clientY;lastT=now;
    };
    const onUp=()=>{
      if(!down)return;down=false;root.classList.remove('x-panning');
      if(!moved)return;
      root.addEventListener('click',swallow,{capture:true,once:true});setTimeout(()=>root.removeEventListener('click',swallow,true),400);   // the click that ends a drag opens nothing
      let v=Math.max(-60,Math.min(60,vel*16));
      if(performance.now()-lastT>90)return;
      const glide=()=>{glideRaf=0;if(!root.isConnected||Math.abs(v)<.6)return;root.scrollTop+=v;v*=.94;glideRaf=requestAnimationFrame(glide);};
      glideRaf=requestAnimationFrame(glide);
    };
    document.addEventListener('pointermove',onMove);document.addEventListener('pointerup',onUp);document.addEventListener('pointercancel',onUp);
    xCleanup.push(()=>{document.removeEventListener('pointermove',onMove);document.removeEventListener('pointerup',onUp);document.removeEventListener('pointercancel',onUp);stopGlide();});
  }
  let tailGrown=[];
  const layout=()=>{
    layoutFrame=0;
    if(kind!=='masonry'||!grid.clientWidth)return;
    // the column count comes from the width alone (never read back from the rendered grid, whose resolved tracks keep the extra
    // columns of an older, wider layout: after shrinking the window they never went away and the wall turned into a mess)
    const gap=kind==='masonry'?(size<80?2:size<125?3:size<220?5:8):8,W=grid.clientWidth,min=parseFloat(getComputedStyle(root).getPropertyValue('--cell'))||150;
    const natural=Math.max(1,Math.floor((W+gap)/(min+gap)));
    const cols=holdCols||natural;
    if(!holdCols)lastCols=natural;
    root.style.setProperty('--g',gap+'px');
    const template='repeat('+cols+',minmax(0,1fr))';
    if(grid.style.gridTemplateColumns!==template)grid.style.gridTemplateColumns=template;
    const w=(W-gap*(cols-1))/cols;
    // explicit packing, so a hole can never appear: every card goes in the shortest column (or the best pair of columns for a wide one),
    // and when the two columns of a wide card end at different heights, the card above the lower one stretches (cropped) to close the gap
    const H=new Array(cols).fill(0),last=new Array(cols).fill(null),tails=Array.from({length:cols},()=>[]);
    for(const c of tailGrown)c._place=null;tailGrown=[];   // a card stretched to level the end of the wall is laid out again from scratch
    for(const cell of cells){
      if(cell.hidden)continue;
      // sizes: most cards take one column, a good share two, a few three (when the wall is wide enough); a horizontal card also gets a
      // random height (cropped), so a folder of same-shaped videos does not turn into a tidy checkerboard
      let span=Math.min(cell._span||1,cols>=6?3:cols>=4?2:1),col=0,start=0;
      const r0=cell._ratio||.5625,j0=cell._jit||1,jit=r0<1.1?j0:.86+(j0-.78)/.62*.34;   // tall ones vary a little less: they are already long
      const rowsFor=n=>Math.max(3,Math.round(((w*n+gap*(n-1))*(cell._ratio||.5625)*(n>1?Math.min(jit,1.12):jit)+gap)/8));
      while(span>1){
        // the window to use is the LOWEST one whose columns end at nearly the same height (so the card barely stretches). Choosing the most even window instead
        // left two columns that always end level winning every time: everything piled into them and the rest of the wall ran out of cards.
        let best=-1,diff=1e9,bestHi=1e9;const tol=span===3?14:10;
        for(let c=0;c<=cols-span;c++){let lo=1e9,hi=0;for(let k=c;k<c+span;k++){lo=Math.min(lo,H[k]);hi=Math.max(hi,H[k]);}let d=hi-lo;
          // a card that would have to stretch must lie wholly inside this window (it never pushes into a neighbour column)
          for(let k=c;k<c+span&&d<1e8;k++){const l=last[k];if(H[k]<hi&&l&&(l._c0<c||l._c1>=c+span))d=1e9;}
          // a little stretch is a fair price for a much lower spot: the score is how high the card would sit plus twice how much it has to stretch
          if(d<=tol*3){const score=hi+2*d;if(score<bestHi){diff=d;bestHi=score;best=c;}}}
        // a spot far above the shortest column would leave that column behind: the card gives up a column and goes lower
        if(best>=0){let lowest=1e9;for(const h of H)if(h<lowest)lowest=h;if(bestHi-lowest>Math.round(w*1.4/8))best=-1;}
        if(best<0){span--;continue;}
        col=best;start=0;for(let k=col;k<col+span;k++)start=Math.max(start,H[k]);
        const grown=new Set();
        for(let k=col;k<col+span;k++){const gapRows=start-H[k];if(gapRows>0&&last[k]&&!grown.has(last[k])){grown.add(last[k]);last[k]._rows+=gapRows;last[k]._bot+=gapRows*8;last[k].style.gridRowEnd='span '+last[k]._rows;}H[k]=start;}
        break;
      }
      if(span===1){col=0;for(let c=1;c<cols;c++)if(H[c]<H[col])col=c;start=H[col];}
      const rows=rowsFor(span);
      cell._rows=rows;cell._top=start*8;cell._bot=(start+rows)*8;
      const place=(col+1)+(span>1?' / span '+span:'')+'|'+(start+1)+'|'+rows;
      if(cell._place!==place){
        cell._place=place;
        cell.style.gridColumn=(col+1)+(span>1?' / span '+span:'');
        cell.style.gridRowStart=start+1;
        cell.style.gridRowEnd='span '+rows;
      }
      cell._c0=col;cell._c1=col+span-1;cell._start=start;
      for(let c=col;c<col+span;c++){H[c]=start+rows;last[c]=cell;if(span>1)tails[c]=[];}
      if(span===1)tails[col].push(cell);
    }
    // the end of the wall: once every card is in, the cards that close each short column stretch a little each (cropped) so every column ends
    // level, instead of the wall ending in one lonely column. The gap is shared between the last cards of the column (each at most doubling).
    if(shown>=list.length){
      let top=0;for(const h of H)if(h>top)top=h;
      for(let c=0;c<cols;c++){
        let gapRows=top-H[c];const tail=tails[c].slice(-4);
        if(gapRows<=0||!tail.length)continue;
        const sum=tail.reduce((a,x)=>a+x._rows,0),give=Math.min(gapRows,sum);
        let shift=0,left=give;
        tail.forEach((x,i)=>{
          const extra=i===tail.length-1?Math.min(left,x._rows):Math.min(left,x._rows,Math.round(give*x._rows/sum));
          x._start+=shift;x._top=x._start*8;x._rows+=extra;x._bot=(x._start+x._rows)*8;
          x.style.gridRowStart=x._start+1;x.style.gridRowEnd='span '+x._rows;
          shift+=extra;left-=extra;tailGrown.push(x);
        });
        H[c]+=give;
      }
    }
    {let tall=0;for(const h of H)if(h>tall)tall=h;grid.style.minHeight=(tall*8)+'px';}   // the wall keeps its full height even though far cards are out of the page
    // the wall fills by its SHORTEST column: while one column still ends above the bottom of the screen, more cards are brought in (the end sentinel only sees the tallest one, which left holes)
    if(kind==='masonry'&&shown<list.length){let low=Infinity;for(const h of H)if(h<low)low=h;if(root.scrollTop+root.clientHeight+700>gridTop()+low*8)more();}
    if(anchor&&anchor._top!==undefined){const y=Math.max(0,gridTop()+(anchor._top+anchor._bot)/2-root.clientHeight*(.5+anchorOff));if(Math.abs(y-root.scrollTop)>2)root.scrollTop=y;}   // the card you came back to stays in the middle while the cards around it are measured
    winSync();sharpenSoon();
    if(fsW0){const f=W/fsW0;if(Math.abs(f-1)>.02){fsW0=0;clearTimeout(fsTimer);root.scrollTop*=f;}}
  };
  const layoutSoon=()=>{if(!layoutFrame)layoutFrame=requestAnimationFrame(layout);sharpenSoon();};
  let sharpenTimer=0;
  const sharpenSoon=()=>{clearTimeout(sharpenTimer);sharpenTimer=setTimeout(()=>{if(!root.isConnected)return;for(const c of cells)if(c._on&&c._thumb&&c._thumb._sharpen)c._thumb._sharpen();},400);};
  if(kind==='masonry'){
    // while the window is being dragged larger or smaller, lay out once it settles a moment instead of on every frame
    let settle=0,lastW=grid.clientWidth;
    const resize=new ResizeObserver(()=>{
      if(grid.clientWidth===lastW)return;
      lastW=grid.clientWidth;clearTimeout(settle);settle=setTimeout(layoutSoon,70);
    });resize.observe(grid);
    const onFullscreen=()=>{
      if(!root.isConnected)return;
      root._capture&&root._capture();
      // full screen allows bigger cards (less density) than the window
      {const fsOn=document.fullscreenElement===document.documentElement;range[1]=fsOn?1700:1000;slider.value=toPos(size);if(ambDens)ambDens.value=toPos(size);if(size>range[1])setTarget(range[1]);paintStep&&paintStep();}
      if(ambient)return;
      const full=document.fullscreenElement===document.documentElement;
      if(full){holdCols=lastCols||0;}else if(holdCols){holdCols=0;}else return;
      // the card in the middle of the view stays in the middle: the wall keeps its columns and the same cards in view
      // the card that was in the middle just before the change (tracked while scrolling; the window has already been resized by now)
      if(trackCell){const best=trackCell;anchor=best;anchorOff=trackFrac;clearTimeout(anchorTimer);anchorTimer=setTimeout(()=>{if(anchor===best){anchor=null;anchorOff=0;}},2600);}
      fsW0=0;clearTimeout(fsTimer);
      layoutSoon();
    };
    document.addEventListener('fullscreenchange',onFullscreen);
    xCleanup.push(()=>{document.removeEventListener('fullscreenchange',onFullscreen);resize.disconnect();clearTimeout(settle);clearTimeout(fsTimer);cancelAnimationFrame(layoutFrame);});
  }
  const sentinel=document.createElement('div');sentinel.className='x-sentinel';
  let shown=0,observer=null;
  // one card of the wall (also used to put a new video exactly where another one was)
  const buildCell=(entry,at)=>{
      const cell=document.createElement('button');
      cell.type='button';cell.className='x-item'+(entry===entries[index]?' current':'');cell.title=entry.name;
      const thumb=xThumb(entry,hover,schedule);cell.append(thumb);cell._thumb=thumb;
      // any card can be taken with the mouse and dropped on a detached player (or another drop target)
      cell.draggable=true;if(thumb.tagName==='IMG')thumb.draggable=false;
      cell.addEventListener('dragover',event=>{if(kind==='masonry'&&xDragHas(event)){event.preventDefault();event.dataTransfer.dropEffect='move';cell.classList.add('x-drop');}});
      cell.addEventListener('dragleave',()=>cell.classList.remove('x-drop'));
      cell.addEventListener('drop',event=>{
        cell.classList.remove('x-drop');
        if(kind!=='masonry')return;
        const d=xDragText(event);if(!d.startsWith('entry:'))return;
        const dropped=entries.find(x=>x.id===d.slice(6));if(!dropped||dropped===entry)return;
        event.preventDefault();event.stopPropagation();
        if(list.indexOf(dropped)<0)return;
        const swapped=swapSlots(entry.id,dropped.id);
        wallSwap(entry,dropped);markCell(dropped,false);
        if(swapped){keepListScroll=true;renderList();}
      });
      cell.ondragstart=event=>{if(xDragOut(event,entry.id,event.altKey||event.ctrlKey||event.shiftKey))return;if(!event.altKey&&!event.ctrlKey){event.preventDefault();return;}event.dataTransfer.setData('text/plain','entry:'+entry.id);event.dataTransfer.effectAllowed='copyMove';};   // a plain drag moves the wall; Alt (or Ctrl) takes the card
      if(thumb.tagName==='VIDEO'||thumb._load)lazyVideos.observe(thumb);
      if(kind==='masonry'){
        {const h=xHash(entry.id),r=h%100;cell._span=at===0?2:r<10?3:r<42?2:1;cell._jit=.78+((h>>>8)%100)/100*.62;}cell._entry=entry;
        if(root.classList.contains('x-bloom'))cell.style.setProperty('--i',Math.min(at,30));
        const measure=()=>{const w=thumb.videoWidth||thumb.naturalWidth,h=thumb.videoHeight||thumb.naturalHeight;if(w&&h){cell._ratio=h/w;cell.hidden=!fits(cell);layoutSoon();}};
        thumb.addEventListener(thumb.tagName==='VIDEO'?'loadedmetadata':'load',measure,{once:true});
        // hover actions: open, reveal in folder, delete; optional sound on the card under the cursor
        const act=document.createElement('span');act.className='x-act';
        const label=document.createElement('b');label.textContent=entry.name;
        const mk=(ico,text,fn)=>{const b=document.createElement('span');b.className='x-actbtn';b.setAttribute('role','button');b.title=text;b.innerHTML=window.icon(ico,15);b.onclick=event=>{event.stopPropagation();fn();};b.ondblclick=event=>event.stopPropagation();return b;};
        act.append(label,
          mk('dice',xt('Cambiar solo esta tarjeta','Swap just this card','Trocar só este cartão'),()=>cellRoll(entry)),
          mk('expand',xt('Ampliar','Enlarge','Ampliar'),()=>openLightbox(entry)),
          mk('folder',xt('Mostrar en la carpeta','Show in folder','Mostrar na pasta'),()=>window.library.reveal(entry.id)),
          mk('trash',xt('Eliminar','Delete','Excluir'),()=>askTrash(entry,thumb)));
        cell.append(act);
        if(thumb.tagName==='VIDEO'){
          cell.addEventListener('pointerenter',()=>{if(hoverSound&&!ambient&&!lb){thumb.volume=hoverVol;thumb.muted=hoverVol===0;hoveredThumb=thumb;}});
          cell.addEventListener('pointerleave',()=>{thumb.muted=true;if(hoveredThumb===thumb)hoveredThumb=null;});
        }
      }
      spinWhileLoading(cell,thumb);
      if(autoplay&&thumb.tagName==='VIDEO'){thumb._auto=true;vo.observe(thumb);thumb.addEventListener('loadeddata',schedule);thumb.addEventListener('canplay',schedule);}
      cell.onclick=()=>{index=entries.indexOf(entry);if(kind==='masonry')setCurrent(cell);else{grid.querySelector('.current')?.classList.remove('current');cell.classList.add('current');}if(kind==='masonry')openLightbox(entry);};
      if(kind!=='masonry')cell.ondblclick=()=>openSingle(entry);
      cell.oncontextmenu=event=>{
        if(kind!=='masonry')return libraryMenu(event,entry,()=>openSingle(entry));
        const still=entry.gif||entry.photo;
        showCtx(event,entry.name,[
          {icon:'expand',label:xt('Abrir en primer plano','Open in the viewer','Abrir em primeiro plano'),run:()=>openLightbox(entry)},
          {icon:'open',label:xt('Abrir en Individual','Open in Individual','Abrir em Individual'),run:()=>openSingle(entry)},
          ...(still?[]:[{icon:'plus',label:t('ctxAdd'),run:()=>addToMosaic(entry)}]),
          ...commonItems(entry),
          trashItem(entry,thumb)]);
      };
    return cell;
  };
  const more=()=>{
    const end=Math.min(list.length,shown+(kind==='masonry'?80:hover?60:30));
    for(;shown<end;shown++){const cell=buildCell(list[shown],shown);if(kind==='masonry'){cells.push(cell);if(cell.classList.contains('current'))curCell=cell;}else grid.append(cell);}   // masonry: the layout puts the cards that are near the screen into the page
    layoutSoon();
    sentinel.hidden=shown>=list.length;
    // the sentinel only reports changes: re-arm it so a half-empty screen keeps filling
    if(!sentinel.hidden&&observer){observer.unobserve(sentinel);observer.observe(sentinel);}
  };
  root.append(zoomWrap,grid,sentinel);
  // the side panel's dice: the cards are dealt again in the new order, in place (the viewer on top keeps playing untouched)
  root._reorder=()=>{
    const members=new Set(list),next=ordered().filter(entry=>members.has(entry));
    if(next.length!==list.length)return;
    list.splice(0,list.length,...next);
    const videos=new Set([...grid.querySelectorAll('video'),...cells.map(c=>c.querySelector('video')).filter(Boolean)]);
    for(const video of videos){
      lazyVideos.unobserve(video);vo.unobserve(video);vis.delete(video);playing.delete(video);video.pause();video.removeAttribute('src');video.load();video._release?.();
    }
    imgQueue.pending.length=0;vidQueue.pending.length=0;
    cells.length=0;curCell=null;anchor=null;trackCell=null;hoveredThumb=null;shown=0;
    grid.replaceChildren();root.scrollTop=0;more();
  };
  {const rail=attachRail(root);xCleanup.push(()=>rail.destroy());}
  observer=new IntersectionObserver(items=>{if(items.some(item=>item.isIntersecting))more();},{root,rootMargin:'600px'});
  observer.observe(sentinel);
  xCleanup.push(()=>observer.disconnect());
  more();
  if(kind==='masonry'&&xLbResume){
    // it comes back showing the video that is selected now (Individual or the Library may have changed it meanwhile), not the one it was left on
    const now=entries.find(e=>e.id===activeId),again=now&&list.includes(now)?now:xLbResume.entry;xLbResume=null;
    if(list.includes(again))requestAnimationFrame(()=>requestAnimationFrame(()=>{if(root.isConnected&&!lb)openLightbox(again);}));
  }
  const holdCard=(cell,off)=>{
    anchor=cell;anchorOff=off;
    const halt=()=>{if(anchor===cell){anchor=null;anchorOff=0;}};
    root.addEventListener('wheel',halt,{once:true,passive:true});root.addEventListener('pointerdown',halt,{once:true});root.addEventListener('keydown',halt,{once:true});
    setTimeout(halt,7000);
  };
  const listKey=()=>list.map(item=>item.id).join();
  root._memo=()=>{
    // the card in the middle of the view and how far from the middle it is: pixels alone drift, the cards are measured as they load
    const half=root.clientHeight/2,at=c=>gridTop()+(c._top+c._bot)/2-root.scrollTop-half;
    let card=null;if(root.scrollTop>2&&half)for(const c of cells)if(!c.hidden&&c._top!==undefined&&(!card||Math.abs(at(c))<Math.abs(at(card))))card=c;
    return {kind,scroll:root.scrollTop,shown,sel:entries[index]?.id,key:listKey(),card:card&&card._entry.id,off:card?at(card)/root.clientHeight:0};
  };
  root._memo.kind=kind;
  // back from another mode with the same list and the same selection: the wall is where it was left
  const memo=xWallMemo[kind];
  if(!xRestore&&memo&&!root.classList.contains('x-bloom')&&!masonryTopOnce&&memo.sel===entries[index]?.id&&memo.key===listKey())xRestore=memo;
  if(xRestore){
    const back=xRestore;xRestore=null;
    while(shown<Math.min(list.length,back.shown))more();
    const held=back.card&&cells.find(c=>c._entry.id===back.card);
    if(held)holdCard(held,back.off);
    requestAnimationFrame(()=>{root.scrollTop=back.scroll;});
  }else if(kind==='masonry'&&!root.classList.contains('x-bloom')){
    // coming back to the wall: bring the selected video into view (it keeps its highlight)
    const chosen=entries[index],at=list.indexOf(chosen);
    // a freshly shuffled wall opens at the top; coming back with a card lower down keeps it in view
    const fresh=masonryTopOnce;masonryTopOnce=false;
    if(at>6&&!fresh){
      while(shown<=at+8&&shown<list.length)more();
      const cell=cells.find(c=>c._entry===chosen);
      if(cell){
        // the cards above are measured as they load and the wall shifts: keep the selected card centered for a moment, unless the user takes over
        holdCard(cell,0);
      }
    }
  }
}
let xBloom=false;
// Masonry shows only videos unless its "Fotos" toggle is on; photos of the selected folder are then found on demand
const masonryPhotos=()=>photoWallOn();
// "Include images" on: the wall mixes photos and videos, unless its own tick (on by default) is taken off
const masonryMix=()=>$('images').checked&&!photoWallOn()&&localStorage.xMasonryMix!=='0';
let masonryShuffledToken=-1;   // the folder load (scanToken) whose photo wall has already been shuffled once
let masonryLoading=false,masonryAnnounce=false,masonryShuffleNext=false;   // masonryShuffleNext: the photo mode was just turned on, so the wall is shuffled as soon as the photos are in
function masonryMode(){
  const root=xRoot('masonry');
  const withPhotos=masonryPhotos();
  if(withPhotos&&!$('images').checked&&!extraPhotos&&$('path').dataset.full&&!masonryLoading){
    masonryLoading=true;const token=scanToken;
    window.library.scanPhotos($('nested').checked).then(found=>found,()=>[]).then(found=>{
      masonryLoading=false;
      if(token!==scanToken||scanning||!$('path').dataset.full)return;
      extraPhotos=true;
      if(found.length)entries=entries.concat(found);
      if(masonryShuffleNext||masonryShuffledToken!==token){masonryShuffleNext=false;masonryShuffledToken=token;shuffleLibrary(undefined,false);}   // photos just arrived: shuffle them in, once per folder load
      if(extraMode==='masonry'&&!browsing&&!mosaic){const was=$('stage').querySelector('.xmode');xRestore={scroll:was?was.scrollTop:0,shown:was?._shown?.()||0};xBloom=true;render();renderList();}
    });
  }
  // photos already in the library (found earlier, or "Include images" on): the first wall of a folder load is shuffled too
  if(withPhotos&&($('images').checked||extraPhotos)&&masonryShuffledToken!==scanToken&&!scanning){masonryShuffledToken=scanToken;masonryShuffleNext=false;shuffleLibrary(undefined,false);}
  if(xBloom){root.classList.add('x-bloom');xBloom=false;setTimeout(()=>root.classList.remove('x-bloom'),1600);}
  // tick on = photos only; tick off = videos only
  const list=masonryMix()?ordered():ordered().filter(entry=>withPhotos?(entry.gif||entry.photo):(!entry.gif&&!entry.photo));
  // say what changed once the wall is ready (not while the photos are still being found)
  const searching=withPhotos&&!$('images').checked&&!extraPhotos&&$('path').dataset.full;
  thumbGrid(root,list,true,'masonry');   // the bar stays so the tick can be turned off
  if(withPhotos&&!list.length){const n=wallNotice(!!searching);n.style.gridColumn='1 / -1';root.append(n);}
  // a folder with photos but no videos: the wall shows videos, so say it and offer the photos with one click
  else if(!withPhotos&&!list.length&&!scanning&&entries.some(entry=>entry.photo||entry.gif)){
    const box=document.createElement('div');box.className='empty-state';box.setAttribute('role','status');
    const art=document.createElement('div');art.className='es-art';art.innerHTML=window.icon('photo',34);
    const h=document.createElement('h2');h.textContent=xt('Esta carpeta solo tiene fotos','This folder only has photos','Esta pasta só tem fotos');
    const p=document.createElement('p');p.textContent=xt('El muro muestra videos. Activa el modo fotos para verlas.','The wall shows videos. Turn on photos mode to see them.','O mural mostra vídeos. Ative o modo fotos para vê-las.');
    const go=document.createElement('button');go.type='button';go.className='es-pick';go.textContent=xt('Ver las fotos','Show the photos','Ver as fotos');
    go.onclick=()=>root.querySelector('.x-photos')?.click();
    box.append(art,h,p,go);box.style.gridColumn='1 / -1';root.append(box);
  }
  if(masonryAnnounce&&!searching){
    masonryAnnounce=false;
    const n=list.filter(entry=>entry.photo||entry.gif).length;
    setTimeout(()=>toast(withPhotos
      ?(n?xt('Modo fotos: '+n+' imágenes. Los videos vuelven al quitar el tick','Photos mode: '+n+' images. Videos come back when you untick','Modo fotos: '+n+' imagens. Os vídeos voltam ao desmarcar'):xt('Esta carpeta no tiene imágenes','This folder has no images','Esta pasta não tem imagens'))
      :xt('Solo videos','Videos only','Só vídeos')),350);
  }
  return root;
}
let wallLoading=false;
function wallNotice(loading){
  const t=loading
    ?{title:xt('Buscando GIFs e imágenes…','Looking for GIFs and images…','Procurando GIFs e imagens…'),sub:xt('Solo para este modo; los demás siguen igual.','Only for this mode; the others stay as they are.','Só para este modo; os outros continuam iguais.')}
    :{title:xt('Esta carpeta no tiene GIFs ni imágenes','This folder has no GIFs or images','Esta pasta não tem GIFs nem imagens'),sub:xt('Elige otra carpeta o cambia de modo.','Pick another folder or switch mode.','Escolha outra pasta ou mude de modo.')};
  const box=document.createElement('div');box.className='empty-state';box.setAttribute('role','status');
  const art=document.createElement('div');art.className='es-art';art.innerHTML=window.icon('photo',34);
  const h=document.createElement('h2');h.textContent=t.title;
  const p=document.createElement('p');p.textContent=t.sub;
  box.append(art,h,p);
  if(!loading)box.append(pickButton());
  return box;
}
function wallMode(){
  const root=xRoot('wall');
  if(!$('images').checked&&!extraPhotos&&$('path').dataset.full){
    // images are off: find the photos just for the wall, without touching the check or the other modes
    root.append(wallNotice(true));
    if(!wallLoading){
      wallLoading=true;const token=scanToken;
      window.library.scanPhotos($('nested').checked).then(found=>found,()=>[]).then(found=>{
        wallLoading=false;
        if(token!==scanToken||scanning||!$('path').dataset.full)return;
        extraPhotos=true;
        if(found.length)entries=entries.concat(found);
        if(extraMode==='wall'&&!browsing&&!mosaic)render();
      });
    }
    return root;
  }
  const list=ordered().filter(entry=>entry.gif||entry.photo);
  if(!list.length){
    root.append(wallNotice(false));return root;
    const empty=document.createElement('p');empty.className='x-empty';
    empty.textContent=xt('No hay GIFs ni imágenes en esta vista (activa "Incluir imágenes").','No GIFs or images in this view (enable "Include images").','Não há GIFs nem imagens nesta vista (ative "Incluir imagens").');
    root.append(empty);return root;
  }
  thumbGrid(root,list,false,'wall');
  return root;
}

/* ---------- 4. compare ---------- */
let compareOffset=0,compareLast='',compareSync=true;
function compareMode(){
  const a=entries[index],list=ordered(),root=xRoot('compare');
  if(a.id!==compareLast){compareLast=a.id;compareOffset=0;}
  const pos=Math.max(0,list.indexOf(a));
  const b=list.length>1?list[(pos+1+compareOffset)%list.length]:null;
  const bar=document.createElement('div');bar.className='x-toolbar x-static';
  const sync=document.createElement('label');
  const check=document.createElement('input');check.type='checkbox';check.checked=compareSync;
  check.onchange=()=>{compareSync=check.checked;};
  sync.append(check,' '+xt('Sincronizar','Sync','Sincronizar'));
  const swap=document.createElement('button');swap.type='button';
  swap.textContent=xt('Otro B ›','Other B ›','Outro B ›');
  swap.className='x-other';swap.onclick=()=>{if(list.length>2){compareOffset=(compareOffset+1)%(list.length-1);}render();};
  bar.append(sync,swap);
  const panes=document.createElement('div');panes.className='x-panes';
  const medias=[];
  for(const [side,entry] of [['A',a],['B',b]]){
    const pane=document.createElement('div');pane.className='x-pane';pane._entry=entry;
    if(!entry){pane.textContent='—';panes.append(pane);continue;}
    const media=xPlayer(entry);if(side==='B')media.muted=true;
    medias.push(media);
    const head=document.createElement('div');head.className='x-pane-head';
    const label=document.createElement('strong');label.textContent=entry.name;label.title=entry.name;const badge=document.createElement('b');badge.className='x-badge';badge.textContent=side;
    const size=document.createElement('small');size.textContent=bytesLabel(entry.bytes);
    const trash=document.createElement('button');trash.type='button';trash.className='danger';trash.innerHTML=window.icon('trash',16);trash.title=t('trashOne');
    trash.onclick=()=>askTrash(entry,media);
    head.append(badge,label,size,trash);
    pane.append(head,media);panes.append(pane);
  }
  if(medias.length===2&&medias.every(media=>media.tagName==='VIDEO')){
    let lock=false;
    const link=(from,to)=>{
      from.addEventListener('play',()=>{if(compareSync&&!lock){lock=true;to.play().catch(()=>{});lock=false;}});
      from.addEventListener('pause',()=>{if(compareSync&&!lock){lock=true;to.pause();lock=false;}});
      from.addEventListener('seeked',()=>{if(compareSync&&!lock&&Math.abs(to.currentTime-from.currentTime)>.3){lock=true;to.currentTime=from.currentTime;setTimeout(()=>{lock=false;},50);}});
    };
    link(medias[0],medias[1]);link(medias[1],medias[0]);
  }
  root.append(bar,panes);
  return root;
}

/* ---------- 5. slideshow ---------- */
let slidePaused=false,xSlideToggle=null;
function slideshowMode(){
  const entry=entries[index],root=xRoot('slideshow');
  const secs=Number(localStorage.slideSecs)||10,randomStart=localStorage.slideRandom!=='false';
  const media=xPlayer(entry,{controls:false});
  if(media.tagName==='VIDEO'){
    media.loop=true;
    if(randomStart)media.addEventListener('loadedmetadata',()=>{if(media.duration>secs*2)media.currentTime=Math.random()*(media.duration-secs);},{once:true});
    if(slidePaused)media.autoplay=false;
  }
  const next=autoAdvance(()=>advance(1,false)),arm=()=>next(slidePaused?0:secs*1000);
  arm();
  const bar=document.createElement('div');bar.className='x-toolbar x-bottom';
  const toggle=document.createElement('button');toggle.type='button';toggle.innerHTML=window.icon(slidePaused?'play':'pause',16);
  toggle.onclick=()=>{slidePaused=!slidePaused;toggle.innerHTML=window.icon(slidePaused?'play':'pause',16);if(media.tagName==='VIDEO'){if(slidePaused)media.pause();else media.play().catch(()=>{});}arm();};
  xSlideToggle=()=>toggle.onclick();xCleanup.push(()=>{xSlideToggle=null;});
  const select=document.createElement('select');
  for(const value of [3,5,10,15,30,60]){const option=document.createElement('option');option.value=value;option.textContent=value+' s';select.append(option);}
  select.value=String(secs);
  select.onchange=()=>{localStorage.slideSecs=select.value;render();};
  const rand=document.createElement('label');
  const check=document.createElement('input');check.type='checkbox';check.checked=randomStart;
  check.onchange=()=>{localStorage.slideRandom=check.checked;render();};
  rand.append(check,' '+xt('Inicio al azar','Random start','Início aleatório'));
  bar.append(toggle,select,rand);
  root.append(media,xCaption(entry),bar);
  root.dataset.paused=slidePaused;
  return root;
}

/* ---------- 6. quick review (triage) ---------- */
// "kept" survives restarts: saved per folder, by file name + size (ids change on every scan)
const TRIAGE_KEY='triageKept';
const triageKept={
  _folder:null,_set:new Set(),
  _key:entry=>entry.name+'|'+entry.bytes,
  _load(){const folder=$('path').dataset.full||'';if(folder===this._folder)return;this._folder=folder;let all={};try{all=JSON.parse(localStorage[TRIAGE_KEY]||'{}')||{};}catch{}this._set=new Set(Array.isArray(all[folder])?all[folder]:[]);},
  _save(){let all={};try{all=JSON.parse(localStorage[TRIAGE_KEY]||'{}')||{};}catch{}if(this._set.size)all[this._folder]=[...this._set];else delete all[this._folder];try{localStorage[TRIAGE_KEY]=JSON.stringify(all);}catch{}},
  has(entry){this._load();return !!entry&&this._set.has(this._key(entry));},
  add(entry){this._load();this._set.add(this._key(entry));this._save();},
  clear(){this._load();this._set.clear();this._save();},
  get size(){this._load();return this._set.size;}
};
function triageNext(step){
  const list=ordered();if(!list.length)return;
  let at=list.indexOf(entries[index]);
  for(let tries=0;tries<list.length;tries++){
    at=(at+step+list.length)%list.length;
    if(!triageKept.has(list[at])){index=entries.indexOf(list[at]);render();return;}
  }
  $('status').textContent=xt('Todo revisado ✓','All reviewed ✓','Tudo revisado ✓');
}
function triageKeep(){const entry=entries[index];if(!entry)return;triageKept.add(entry);triageNext(1);}
function triageMode(){
  const entry=entries[index],root=xRoot('triage');
  const media=xPlayer(entry);
  xAutoNext(media,entry,7000,triageNext);   // skips what was already kept, like the buttons
  if(media.tagName==='VIDEO')media.loop=false;
  const list=ordered();
  const left=list.filter(item=>!triageKept.has(item)).length;
  const bar=document.createElement('div');bar.className='x-toolbar x-bottom';
  const mk=(text,title,fn,cls)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.title=title;if(cls)b.className=cls;b.onclick=fn;return b;};
  const counter=document.createElement('span');
  {const kept=triageKept.size;counter.textContent=xt('✓ conservados '+kept+' · pendientes '+left,'✓ kept '+kept+' · left '+left,'✓ mantidos '+kept+' · pendentes '+left);}
  bar.append(
    mk(xt('✓ Conservar','✓ Keep','✓ Manter'),'K',triageKeep,'keep'),
    mk(xt('⏭ Saltar','⏭ Skip','⏭ Pular'),'S / →',()=>triageNext(1)),
    mk(xt('Eliminar','Delete','Excluir'),ON_MAC?'⌫ / D':'Del / D',()=>askTrash(entry,media),'danger'),
    mk('↺',xt('Olvidar conservados','Forget kept','Esquecer mantidos'),()=>{triageKept.clear();render();}),
    counter);
  root.append(media,xCaption(entry,triageKept.has(entry)?'✓':''),bar);
  return root;
}

/* ---------- keys for the extra modes ---------- */
document.addEventListener('keydown',event=>{
  if(!extraMode||browsing||mosaic||event.ctrlKey||event.metaKey||event.altKey||event.defaultPrevented)return;
  const target=event.target,tag=target.tagName;
  if((tag==='INPUT'&&target.type!=='range')||tag==='SELECT'||tag==='TEXTAREA'||target.isContentEditable)return;
  if(document.querySelector('dialog[open]'))return;
  const grid=extraMode==='masonry'||extraMode==='wall';
  const next=['ArrowRight','ArrowDown','PageDown','KeyN'],prev=['ArrowLeft','ArrowUp','PageUp','KeyP'];
  let handled=true;
  if(extraMode==='triage'&&event.code==='KeyK')triageKeep();
  else if(extraMode==='triage'&&event.code==='KeyS')triageNext(1);
  else if(extraMode==='triage'&&(event.code==='Delete'||event.code==='Backspace'||event.code==='KeyD')){const video=$('stage').querySelector('video');askTrash(entries[index],video);}
  else if(!grid&&event.code==='Space'){
    const media=$('stage').querySelector('video');
    if(xSlideToggle)xSlideToggle();   // the whole show stops, not just the video on screen
    else if(media){if(media.paused)media.play().catch(()=>{});else media.pause();}
    else if(extraMode==='carousel'&&window.xCarouselAuto)window.xCarouselAuto();
    else if(xStillHold)xStillHold();
  }
  else if(!grid&&next.includes(event.code)&&!event.repeat){if(extraMode==='triage')triageNext(1);else advance(1);}
  else if(!grid&&prev.includes(event.code)&&!event.repeat){if(extraMode==='triage')triageNext(-1);else advance(-1);}
  else if(!grid&&!playerKeys&&event.code==='KeyM'&&!event.repeat){const all=[...$('stage').querySelectorAll('video')],mute=!all.every(v=>v.muted);for(const v of all)v.muted=mute;}
  else if(!grid&&!playerKeys&&event.code==='KeyF'&&!event.repeat){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else $('stage').requestFullscreen().catch(()=>{});}
  else if(!grid&&event.code==='KeyR'&&event.shiftKey&&!event.repeat)$('dice').click();
  else if(!grid&&extraMode!=='compare'&&event.code==='KeyR'&&!event.repeat){   // R: another one, only here
    const others=ordered().filter(e=>e!==entries[index]);
    if(others.length){index=entries.indexOf(others[Math.floor(Math.random()*others.length)]);render();try{markCurrent();}catch{}}
  }
  else handled=false;
  if(handled)event.preventDefault();
});
paintModes();

/* ---------- sidebar layouts: one button, one menu, last choice remembered (default: list) ---------- */
const SIDE_INFO={
  list:{icon:'sList',name:()=>xt('Lista','List','Lista'),hint:()=>xt('Miniatura y nombre (por defecto)','Thumbnail and name (default)','Miniatura e nome (padrão)')},
  compact:{icon:'sCompact',name:()=>xt('Compacta','Compact','Compacta'),hint:()=>xt('Solo nombres, caben muchos más','Names only, fits many more','Só nomes, cabem muitos mais')},
  details:{icon:'sDetails',name:()=>xt('Detalles','Details','Detalhes'),hint:()=>xt('Miniatura, nombre, tamaño y fecha','Thumbnail, name, size and date','Miniatura, nome, tamanho e data')},
  grid:{icon:'sGrid',name:()=>xt('Cuadrícula','Grid','Grade'),hint:()=>xt('Cuadraditos solo con la imagen','Small squares, image only','Quadradinhos só com a imagem')},
  masonry:{icon:'sMasonry',name:()=>xt('Masonry','Masonry','Masonry'),hint:()=>xt('Tarjetas de distinta altura, como el muro','Cards of different heights, like the wall','Cartões de alturas diferentes, como o mural')},
  cards:{icon:'sCards',name:()=>xt('Tarjetas','Cards','Cartões'),hint:()=>xt('Tarjetas verticales con nombre','Portrait cards with name','Cartões verticais com nome')}
};
const sideMenu=document.createElement('div');
sideMenu.id='sideViewMenu';sideMenu.setAttribute('role','menu');sideMenu.hidden=true;
document.body.append(sideMenu);
function paintSideButton(){
  const b=$('listView'),info=SIDE_INFO[sideView];
  b.innerHTML=window.icon(info.icon,18)+window.icon('chevron',14);b.title=info.name();b.setAttribute('aria-haspopup','menu');b.setAttribute('aria-expanded',!sideMenu.hidden);
}
function closeSideMenu(){sideMenu.hidden=true;paintSideButton();}
function buildSideMenu(){
  sideMenu.replaceChildren(...SIDE_VIEWS.map(id=>{
    const info=SIDE_INFO[id],item=document.createElement('button');
    item.type='button';item.setAttribute('role','menuitemradio');item.setAttribute('aria-checked',id===sideView);
    const icon=document.createElement('span');icon.className='mode-icon';icon.innerHTML=window.icon(info.icon,20);
    const text=document.createElement('span');text.className='mode-text';
    const name=document.createElement('strong');name.textContent=info.name();
    const hint=document.createElement('small');hint.textContent=info.hint();
    text.append(name,hint);item.append(icon,text);
    item.onclick=()=>{sideView=id;localStorage.setItem('sideView',id);closeSideMenu();applySideView();renderList();};
    return item;
  }));
}
$('listView').onclick=event=>{
  event.stopPropagation();
  if(!sideMenu.hidden){closeSideMenu();return;}
  buildSideMenu();
  const box=$('listView').getBoundingClientRect();
  sideMenu.hidden=false;
  const width=sideMenu.offsetWidth,height=sideMenu.offsetHeight;
  sideMenu.style.left=Math.max(6,Math.min(box.left,innerWidth-width-6))+'px';
  sideMenu.style.top=(box.bottom+6+height>innerHeight?Math.max(6,box.top-height-6):box.bottom+6)+'px';
  paintSideButton();
};
document.addEventListener('pointerdown',event=>{if(!sideMenu.hidden&&!sideMenu.contains(event.target)&&event.target!==$('listView'))closeSideMenu();},true);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!sideMenu.hidden){closeSideMenu();$('listView').focus();}},true);
applySideView();paintSideButton();

/* ---- Settings dialog: side navigation, one section at a time (same look as the [PROYECTO-B] options) ---- */
(function settingsNav(){
  const dialog=document.getElementById('settingsDialog'),body=dialog?.querySelector('.settings-body');
  if(!dialog||!body)return;
  const cards=[...body.querySelectorAll(':scope>.set-card')];
  const ICONS=['palette','layoutApp','info','window','keyboard','github'];
  const shell=document.createElement('div');shell.className='set-shell';
  const nav=document.createElement('nav');nav.className='set-nav';nav.setAttribute('role','tablist');
  body.before(shell);shell.append(nav,body);
  body.classList.add('set-pane');
  const mark=document.createElement('span');mark.className='set-mark';mark.setAttribute('aria-hidden','true');nav.prepend(mark);
  const foot=document.createElement('div');foot.className='set-foot';
  foot.innerHTML='<img src="build/icon.png" alt=""><span><b>GooseViewer</b><small id="setFootVer"></small></span>';
  try{window.library.appInfo().then(info=>{foot.querySelector('#setFootVer').textContent='v'+info.version;});}catch{}
  const tabs=cards.map((card,i)=>{
    const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');
    b.innerHTML='<i aria-hidden="true">'+window.icon(ICONS[i]||'info',18)+'</i><span></span>';
    b.onclick=()=>show(i);nav.append(b);return b;
  });
  function labels(){tabs.forEach((b,i)=>{b.querySelector('span').textContent=cards[i].querySelector('h3')?.textContent||'';});}
  let current=0;
  function place(i){
    current=i;const b=tabs[i];
    if(b&&b.offsetHeight){mark.style.height=b.offsetHeight+'px';mark.style.transform='translateY('+b.offsetTop+'px)';mark.classList.add('ready');}
  }
  try{new ResizeObserver(()=>place(current)).observe(nav);}catch{}
  function show(i){
    cards.forEach((c,k)=>c.classList.toggle('active',k===i));
    tabs.forEach((b,k)=>b.setAttribute('aria-selected',String(k===i)));
    place(i);
    body.scrollTop=0;try{localStorage.settingsSection=String(i);}catch{}
    try{rails.get(body)?.measure?.();}catch{}
  }
  nav.addEventListener('keydown',e=>{
    const k=e.key==='ArrowDown'||e.key==='ArrowRight'?1:e.key==='ArrowUp'||e.key==='ArrowLeft'?-1:0;
    if(!k)return;e.preventDefault();const cur=tabs.findIndex(b=>b.getAttribute('aria-selected')==='true');
    const n=(cur+k+tabs.length)%tabs.length;show(n);tabs[n].focus();
  });
  nav.append(foot);
  labels();
  new MutationObserver(labels).observe(body,{subtree:true,childList:true,characterData:true});
  let first=true;
  new MutationObserver(()=>{if(dialog.open){labels();if(first){first=false;}const s=Number(localStorage.settingsSection);show(Number.isInteger(s)&&s>=0&&s<cards.length?s:0);}}).observe(dialog,{attributes:true,attributeFilter:['open']});
  show(0);
  try{attachRail(body,{mount:dialog});}catch{}
})();

/* ---------- language: cards in the settings (the hidden select stays as the source of truth) ---------- */
(function langPicker(){
  const sel=$('language');if(!sel)return;
  const LANGS=[['es','ES','Español'],['en','EN','English'],['pt','PT','Português']];
  const grid=$('langGrid');
  function paint(){
    grid.setAttribute('aria-label',t('langLabel'));
    paintChoices(grid,LANGS.map(([code,short,name])=>{
      const item=document.createElement('button');item.type='button';item.className='lang-card';item.lang=code;item.setAttribute('role','radio');item.setAttribute('aria-checked',code===sel.value);
      item.innerHTML='<span class="lang-code">'+short+'</span><span class="lang-name">'+name+'</span><i class="tick" aria-hidden="true">✓</i>';
      item.onclick=()=>{if(sel.value!==code){sel.value=code;sel.dispatchEvent(new Event('change'));}};
      return item;
    }));
  }
  sel.addEventListener('change',paint);
  paint();
  // labels that used to stay in Spanish whatever the language
  const STATIC=[
    ['count',{aria:['Tarjetas','Cards','Cartões']}],
    ['dice',{aria:['Al azar','Random','Aleatório'],title:['Al azar','Random','Aleatório']}],
    ['previous',{aria:['Anterior','Previous','Anterior']}],['next',{aria:['Siguiente','Next','Próximo']}],
    ['sort',{aria:['Orden','Sort','Ordem']}],['size',{aria:['Tamaño','Size','Tamanho']}],
    ['sizeMin',{aria:['Tamaño mínimo','Minimum size','Tamanho mínimo'],ph:['mín 30m','min 30m','mín 30m'],title:['Ej: 30m, 500mb, 1.5g','e.g. 30m, 500mb, 1.5g','Ex.: 30m, 500mb, 1.5g']}],
    ['sizeMax',{aria:['Tamaño máximo','Maximum size','Tamanho máximo'],ph:['máx 1gb','max 1gb','máx 1gb'],title:['Ej: 30m, 500mb, 1.5g','e.g. 30m, 500mb, 1.5g','Ex.: 30m, 500mb, 1.5g']}],
    ['date',{aria:['Fecha','Date','Data']}],['type',{aria:['Tipo','Type','Tipo']}],
    ['deleteSelected',{aria:['Eliminar','Delete','Excluir'],title:['Eliminar','Delete','Excluir']}],
    ['top',{aria:['Volver arriba','Back to top','Voltar ao topo'],title:['Volver arriba','Back to top','Voltar ao topo']}]
  ];
  function paintStatic(){
    const col=Math.max(0,['es','en','pt'].indexOf(sel.value));
    for(const [id,map] of STATIC){
      const el=$(id);if(!el)continue;
      if(map.aria)el.setAttribute('aria-label',map.aria[col]);
      if(map.title)el.title=map.title[col];
      if(map.ph)el.placeholder=map.ph[col];
    }
  }
  sel.addEventListener('change',paintStatic);paintStatic();
})();

/* brand: "GV" when the header is too narrow for the full name */
{
  const brand=document.querySelector('.control-dock .brand');
  if(brand&&!brand.querySelector('.bn-full')){
    const text=[...brand.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
    if(text){
      const full=document.createElement('span');full.className='bn-full';full.textContent=text.textContent.trim();
      const short=document.createElement('span');short.className='bn-short';short.textContent='GV';short.setAttribute('aria-hidden','true');
      text.replaceWith(full,short);brand.title=full.textContent;
    }
  }
}

/* short windows: fold the top panel automatically instead of showing clipped rows; restore when tall again (manual choice wins) */
(()=>{
  let auto=false,manual=false;
  const check=()=>{
    const short=innerHeight<=700,folded=document.body.classList.contains('dock-collapsed');
    if(!short)manual=false;
    if(short&&!folded&&!auto&&!manual){auto=true;setDock(true);}
    else if(!short&&auto){auto=false;if(folded)setDock(false);}
  };
  addEventListener('resize',check);
  $('dockToggle').addEventListener('click',()=>{auto=false;manual=true;});
  setTimeout(check,400);
})();

/* ---------- side panel: thumbnail size for the Grid and Cards views ---------- */
{
  const bar=document.createElement('div');bar.className='side-zoom';bar.hidden=true;
  const label=xt('Tamaño de las miniaturas ('+APP_MOD+' + rueda)','Thumbnail size ('+APP_MOD+' + wheel)','Tamanho das miniaturas ('+APP_MOD+' + roda)');
  const dot=n=>'<svg width="'+n+'" height="'+n+'" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="3" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="1.5"/></svg>';
  const small=document.createElement('span');small.className='sz-s';small.innerHTML=dot(10);
  const big=document.createElement('span');big.className='sz-b';big.innerHTML=dot(16);
  const range=document.createElement('input');range.type='range';range.step='2';range.title=label;range.setAttribute('aria-label',label);
  bar.append(small,range,big);
  $('list').before(bar);
  const mode=()=>(!browsing&&(sideView==='grid'||sideView==='cards'||sideView==='masonry'))?sideView:'';
  const paint=()=>{
    const m=mode();bar.hidden=!m;if(!m)return;
    const c=SIDE_CELL[m];range.min=c.min;range.max=c.max;range.value=sideCell(m);
  };
  let pending=0;
  const apply=value=>{
    const m=mode();if(!m)return;
    const c=SIDE_CELL[m];value=Math.round(Math.max(c.min,Math.min(c.max,value)));
    localStorage.setItem('xSideCell_'+m,String(value));range.value=value;
    if(!pending)pending=requestAnimationFrame(()=>{pending=0;keepListScroll=true;renderList();});
  };
  range.oninput=()=>apply(Number(range.value));
  $('list').addEventListener('wheel',event=>{
    if(!(event.ctrlKey||event.metaKey)||!mode())return;
    event.preventDefault();event.stopImmediatePropagation();
    apply(sideCell(mode())*Math.exp(-event.deltaY*.0016));
  },{passive:false,capture:true});
  const original=applySideView;
  applySideView=function(){original();paint();};
  paint();
}

/* ---------- Detach: floating mini players (as many as you want, videos or photos) that live outside every mode ---------- */
const miniWins=new Set();let miniSeq=0;
const miniStill=entry=>!!(entry&&(entry.gif||entry.photo));
const miniItems=w=>filteredEntries().map(match=>match.entry).filter(entry=>miniStill(entry)===miniStill(w.entry));   // always the library list as it is right now, of the same kind
function miniStep(w,dir,manual){
  if(!miniWins.has(w))return;
  const list=miniItems(w);if(!list.length)return;
  const at=list.indexOf(w.entry),next=at<0?0:at+dir;
  if(!manual&&!$('loop').checked&&(next>=list.length||next<0))return;
  miniLoad(w,list[(next+list.length)%list.length]);
}
function miniDice(w){
  if(!miniWins.has(w))return;
  const all=miniItems(w),pool=all.filter(entry=>entry!==w.entry),list=pool.length?pool:all;
  if(!list.length)return;
  const orient=diceOrient();
  if(orient==='all'){miniLoad(w,list[Math.floor(Math.random()*list.length)]);return;}
  pickByOrient(list.filter(entry=>entry!==w.entry),orient).then(entry=>{if(entry&&miniWins.has(w))miniLoad(w,entry);});
}
function miniLoad(w,entry){
  if(!miniWins.has(w)||!entry)return;
  xGrabProgress(entry);
  const prev=w.body.querySelector('video');
  if(w.entry&&prev&&typeof xSaveProgress==='function')xSaveProgress(w.entry,prev);
  if(w.release){w.release();w.release=null;}
  for(const video of w.body.querySelectorAll('video')){video.pause();video.removeAttribute('src');video.load();}
  w.body.replaceChildren();
  w.entry=entry;w.title.textContent=entry.name;w.title.title=entry.name;
  if(w.os)w.os.document.title=entry.name;
  const media=makeMedia(entry);media._entry=entry;
  const tile=document.createElement('div');
  w.body.append(tile);
  if(miniStill(entry)){
    // photos and GIFs: wheel zooms toward the pointer, drag pans; the dice and the arrow keys change the picture
    w.keys=null;tile.className='tile mini-photo';tile.style.overflow='hidden';tile.append(media);
    attachPhotoZoom(tile,media,entry);
    const dice=document.createElement('button');dice.type='button';dice.className='tile-dice photo-dice';
    dice.innerHTML=icon('dice',16);dice.title=dice.ariaLabel=t('ctxSwap');
    dice.onclick=event=>{event.stopPropagation();miniDice(w);};dice.onkeydown=event=>event.stopPropagation();
    const tools=document.createElement('div');tools.className='photo-tools';tools.append(buildDiceOrient(),dice);tile.append(tools);   // also in the detached window's full screen
    let sleepT=0;const wake=()=>{tile.classList.add('tools-on');clearTimeout(sleepT);sleepT=setTimeout(()=>tile.classList.remove('tools-on'),2200);};
    tile.addEventListener('pointermove',wake);tile.addEventListener('pointerdown',wake);wake();
    tile.oncontextmenu=event=>showCtx(event,entry.name,[{icon:'close',label:loaderText('Cerrar reproductor','Close player','Fechar reprodutor'),run:()=>miniClose(w)},...commonItems(entry)]);
  }else{
    tile.className='tile individual-player';
    // the player engine keeps one global "current player" for the keyboard and its cleanup: the mini one must not steal them from the main view
    const outerRelease=releasePlayer,outerKeys=playerKeys;
    individualPlayer(media,entry,tile,{step:(dir,manual)=>miniStep(w,dir,manual),dice:()=>miniDice(w)});
    w.release=releasePlayer;w.keys=tile._keys||playerKeys;releasePlayer=outerRelease;playerKeys=outerKeys;
    const resume=xProgressMap.get(entry.id);
    if(resume)media.addEventListener('loadedmetadata',()=>{if(media.duration>resume+.5)media.currentTime=resume;},{once:true});
  }
  spinWhileLoading(tile,media);
}
const MINI_SVG=d=>'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
// "always on top": only for the detached window of its own, off unless the user turns it on (remembered)
function miniPaintPin(w){
  if(!w.pin)return;
  const on=!!w.pinned,label=on?loaderText('Siempre encima: activado (clic para quitar)','Always on top: on (click to turn off)','Sempre por cima: ativado (clique para desativar)'):loaderText('Mantener siempre encima de otras ventanas','Keep above other windows','Manter sempre acima das outras janelas');
  w.pin.innerHTML=MINI_SVG('<path d="M12 17v5"/><path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/>');
  w.pin.title=label;w.pin.setAttribute('aria-label',label);w.pin.setAttribute('aria-pressed',on);w.pin.classList.toggle('on',on);
}
function miniSetPin(w,on){
  w.pinned=!!on;localStorage.xMiniPin=on?'1':'0';
  if(w.os)window.library.miniPin('gv-mini-'+w.id,w.pinned);
  miniPaintPin(w);
}
function miniPaintPop(w){
  const out=!!w.os,label=out?loaderText('Volver a la app','Back into the app','Voltar ao app'):loaderText('Sacar a una ventana (para otra pantalla)','Pop out to a window (for another screen)','Abrir em janela (para outra tela)');
  w.pop.innerHTML=MINI_SVG(out?'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m9 10 3 3 3-3"/>':'<rect x="3" y="7" width="14" height="13" rx="2"/><path d="M13 3h8v8M21 3l-9 9"/>');
  w.pop.title=label;w.pop.setAttribute('aria-label',label);
}
// the mini player as a real window: it can be dragged to another screen and stays on top of the others
function miniPop(w){
  if(!miniWins.has(w)||w.os)return;
  // opens in the middle of the app window (each new one a little lower and to the right of the one before)
  const W=720,H=520,n=Math.max(0,[...miniWins].filter(x=>x.os).length),off=(n%6)*32;
  const left=Math.round(screenX+(outerWidth-W)/2+off),top=Math.round(screenY+(outerHeight-H)/2+off);
  const win=window.open('about:blank','gv-mini-'+w.id,'popup,width='+W+',height='+H+',left='+left+',top='+top);
  if(!win){toast(loaderText('No se pudo abrir la ventana','Could not open the window','Não foi possível abrir a janela'));return;}
  const doc=win.document;
  doc.title=w.entry?w.entry.name:'GooseViewer';
  for(const attr of document.documentElement.attributes)doc.documentElement.setAttribute(attr.name,attr.value);
  const link=doc.createElement('link');link.rel='stylesheet';link.href=new URL('style.css',document.baseURI).href;doc.head.append(link);
  doc.body.className=document.body.className;doc.body.style.margin='0';doc.body.style.overflow='hidden';
  cursorIdle(doc);bindCtx(doc);
  doc.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&doc.documentElement.classList.contains('os-full')){event.preventDefault();doc.querySelector('.fs-btn')?.click();return;}
    const tg=event.target,tag=tg&&tg.tagName||'';
    if(w.keys&&!event.ctrlKey&&!event.altKey&&!event.metaKey&&!event.defaultPrevented&&!((tag==='INPUT'&&tg.type!=='range')||tag==='SELECT'||tag==='TEXTAREA')){runPlayerKey(event,w.keys,tag);return;}   // the detached video answers to the keyboard in its own window
    if(w.entry&&miniStill(w.entry)&&!event.ctrlKey&&!event.altKey&&!event.metaKey){
      if(event.key==='ArrowRight'||event.code==='KeyN'){event.preventDefault();miniStep(w,1,true);}
      else if(event.key==='ArrowLeft'||event.code==='KeyP'){event.preventDefault();miniStep(w,-1,true);}
      else if(event.key==='r'||event.key==='R'){event.preventDefault();miniDice(w);}
    }
  });
  const entry=w.entry;
  // pause here: the player is rebuilt inside the new window and resumes from where it was
  const video=w.body.querySelector('video');if(video&&entry)xSaveProgress(entry,video);
  if(w.release){w.release();w.release=null;}
  w.os=win;w.el.classList.add('mini-os');
  w.pinned=localStorage.xMiniPin==='1';miniPaintPin(w);
  if(w.pinned)setTimeout(()=>window.library.miniPin('gv-mini-'+w.id,true),400);
  doc.body.append(w.el);
  w.watch=setInterval(()=>{if(win.closed)miniClose(w);},600);
  miniPaintPop(w);
  miniLoad(w,entry);
}
function miniDock(w){
  if(!miniWins.has(w)||!w.os)return;
  const win=w.os,entry=w.entry;
  const video=w.body.querySelector('video');if(video&&entry)xPushProgress(entry,video);
  if(w.release){w.release();w.release=null;}
  clearInterval(w.watch);w.os=null;
  w.el.classList.remove('mini-os');
  document.body.append(w.el);
  try{win.close();}catch{}
  miniPaintPop(w);
  miniLoad(w,entry);
}
addEventListener('pagehide',()=>{for(const w of miniWins)if(w.os){try{w.os.close();}catch{}}});
function miniClose(w){
  if(!w||!miniWins.has(w))return;
  clearInterval(w.watch);if(w.os){const os=w.os;w.os=null;try{os.close();}catch{}}
  const video=w.body.querySelector('video');
  if(w.entry&&video&&typeof xSaveProgress==='function')xPushProgress(w.entry,video);
  if(w.release){w.release();w.release=null;}
  for(const v of w.body.querySelectorAll('video')){v.pause();v.removeAttribute('src');v.load();}
  removeEventListener('resize',w.fit);
  w.el.remove();miniWins.delete(w);
}
function miniGeometry(){
  let g;try{g=JSON.parse(localStorage.xMini2||'null');}catch{}
  const vw=innerWidth,vh=innerHeight;
  g=g||{w:520,h:430,x:Math.round((vw-520)/2),y:Math.round((vh-430)/2)};   // first time: in the middle of the app
  g.w=Math.max(320,Math.min(g.w,vw-12));g.h=Math.max(240,Math.min(g.h,vh-12));
  g.x=Math.max(6,Math.min(g.x,vw-g.w-6));g.y=Math.max(6,Math.min(g.y,vh-g.h-6));
  return g;
}
// a card (library, wall, carousel, mosaic tile...) dropped on a detached player plays in it; it works in the window of its own too
function miniDropTarget(w){
  const el=w.el;
  const pick=event=>{const d=xDragText(event);if(d.startsWith('entry:'))return entries.find(x=>x.id===d.slice(6));if(d.startsWith('slot:'))return slots[Number(d.slice(5))];return null;};
  el.addEventListener('dragover',event=>{if(xDragHas(event)){event.preventDefault();event.dataTransfer.dropEffect='copy';el.classList.add('mini-drop');}});
  el.addEventListener('dragleave',event=>{if(!event.relatedTarget||!el.contains(event.relatedTarget))el.classList.remove('mini-drop');});
  el.addEventListener('drop',event=>{event.preventDefault();event.stopPropagation();el.classList.remove('mini-drop');const e=pick(event);if(e)miniLoad(w,e);});
}
function openMini(entry){
  if(!entry)return;
  const w={id:++miniSeq,el:null,body:null,title:null,pop:null,entry:null,release:null,fit:null,os:null};
  const el=document.createElement('div');el.className='mini-win';el.setAttribute('role','dialog');
  const label=loaderText('Reproductor desacoplado','Detached player','Reprodutor desacoplado');el.setAttribute('aria-label',label);
  const bar=document.createElement('div');bar.className='mini-bar';
  const grip=document.createElement('span');grip.className='mini-grip';grip.innerHTML=window.icon('detach',14);
  const title=document.createElement('span');title.className='mini-title';
  const close=document.createElement('button');close.type='button';close.className='mini-close';close.innerHTML=window.icon('close',14);
  close.title=close.ariaLabel=loaderText('Cerrar reproductor','Close player','Fechar reprodutor');
  close.onclick=()=>miniClose(w);
  const pop=document.createElement('button');pop.type='button';pop.className='mini-pop';
  pop.onclick=()=>{if(w.os)miniDock(w);else miniPop(w);};
  const pin=document.createElement('button');pin.type='button';pin.className='mini-pin';
  pin.onclick=()=>miniSetPin(w,!w.pinned);
  w.pin=pin;
  bar.append(grip,title,pin,pop,close);
  const body=document.createElement('div');body.className='mini-body';
  el.append(bar,body);
  const g=miniGeometry();
  {const k=[...miniWins].length%6;g.x=Math.min(g.x+k*28,Math.max(6,innerWidth-g.w-6));g.y=Math.min(g.y+k*28,Math.max(6,innerHeight-g.h-6));}
  const apply=()=>{el.style.left=g.x+'px';el.style.top=g.y+'px';el.style.width=g.w+'px';el.style.height=g.h+'px';};
  const save=()=>{localStorage.xMini2=JSON.stringify(g);};
  apply();
  el.addEventListener('pointerdown',()=>{for(const o of miniWins)o.el.style.zIndex='';el.style.zIndex=71;},true);   // the one you touch comes to the front
  // move: drag the title bar
  bar.addEventListener('pointerdown',event=>{
    if(event.button!==0||event.target.closest('button'))return;
    const sx=event.clientX,sy=event.clientY,ox=g.x,oy=g.y;
    bar.setPointerCapture(event.pointerId);el.classList.add('moving');
    const move=e=>{g.x=Math.max(6-g.w+80,Math.min(ox+e.clientX-sx,innerWidth-80));g.y=Math.max(0,Math.min(oy+e.clientY-sy,innerHeight-40));apply();};
    const up=()=>{bar.removeEventListener('pointermove',move);bar.removeEventListener('pointerup',up);bar.removeEventListener('pointercancel',up);el.classList.remove('moving');save();};
    bar.addEventListener('pointermove',move);bar.addEventListener('pointerup',up);bar.addEventListener('pointercancel',up);
  });
  // resize: eight handles around the edge
  for(const dir of ['n','s','e','w','ne','nw','se','sw']){
    const h=document.createElement('i');h.className='mini-rs mini-rs-'+dir;h.dataset.dir=dir;
    h.addEventListener('pointerdown',event=>{
      if(event.button!==0)return;event.preventDefault();event.stopPropagation();
      const sx=event.clientX,sy=event.clientY,o={...g};
      h.setPointerCapture(event.pointerId);el.classList.add('moving');
      const move=e=>{
        const dx=e.clientX-sx,dy=e.clientY-sy;
        if(dir.includes('e'))g.w=Math.max(320,o.w+dx);
        if(dir.includes('s'))g.h=Math.max(240,o.h+dy);
        if(dir.includes('w')){const ww=Math.max(320,o.w-dx);g.x=o.x+(o.w-ww);g.w=ww;}
        if(dir.includes('n')){const hh=Math.max(240,o.h-dy);g.y=o.y+(o.h-hh);g.h=hh;}
        apply();
      };
      const up=()=>{h.removeEventListener('pointermove',move);h.removeEventListener('pointerup',up);h.removeEventListener('pointercancel',up);el.classList.remove('moving');save();};
      h.addEventListener('pointermove',move);h.addEventListener('pointerup',up);h.addEventListener('pointercancel',up);
    });
    el.append(h);
  }
  const fit=()=>{Object.assign(g,{x:Math.max(6,Math.min(g.x,innerWidth-g.w-6)),y:Math.max(6,Math.min(g.y,innerHeight-g.h-6))});g.w=Math.min(g.w,innerWidth-12);g.h=Math.min(g.h,innerHeight-12);apply();};
  addEventListener('resize',fit);
  document.body.append(el);
  Object.assign(w,{el,body,title,pop,fit});
  miniWins.add(w);miniDropTarget(w);
  miniPaintPop(w);
  miniLoad(w,entry);
  miniPop(w);   // "Desacoplar" = a real window of its own (it can go to another screen); the button inside brings it back into the app
}
