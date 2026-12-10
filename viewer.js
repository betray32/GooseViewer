const $ = id => document.getElementById(id);
const words = {
 es:['Carpeta de destino','Buscar en subcarpetas','Individual','Mosaico','Repetir lista','Miniaturas animadas','Buscar archivos','Elige una carpeta','Arrastra un vídeo aquí','No se pudo reproducir','Limpiar carpeta','Restablecer app','Incluir imágenes','¿Restablecer preferencias y limpiar la caché? Tus archivos se conservan.','Pantalla completa','Cancelar','Biblioteca','Nombre','Más recientes','Más antiguos','Mayor tamaño','Menor tamaño','Todo tamaño','Toda fecha','Todo tipo','Videos','Al azar','Volver arriba','Barajar grilla','← Volver'],
 en:['Target folder','Include subfolders','Single','Mosaic','Loop playlist','Animated thumbnails','Search files','Choose a folder','Drag a video here','Could not play','Clear folder','Reset app','Include images','Reset preferences and clear the cache? Your files will be kept.','Fullscreen','Cancel','Library','Name','Newest','Oldest','Largest','Smallest','Any size','Any date','Any type','Videos','Shuffle','Back to top','Shuffle grid','← Back'],
 pt:['Pasta de destino','Incluir subpastas','Individual','Mosaico','Repetir lista','Miniaturas animadas','Buscar arquivos','Escolha uma pasta','Arraste um vídeo aqui','Não foi possível reproduzir','Limpar pasta','Redefinir app','Incluir imagens','Redefinir preferências e limpar o cache? Seus arquivos serão mantidos.','Tela cheia','Cancelar','Biblioteca','Nome','Mais recentes','Mais antigos','Maior tamanho','Menor tamanho','Qualquer tamanho','Qualquer data','Qualquer tipo','Vídeos','Aleatório','Voltar ao topo','Embaralhar grade','← Voltar']
};
const keys=['folder','nested','single','mosaic','loop','preview','search','empty','drop','error','clear','reset','images','confirm','fullscreen','cancel','browse','name','new','old','large','small','size','date','type','videos','dice','top','shuffleGrid','back'];
const t = key => words[$('language').value][keys.indexOf(key)];
let entries=[], slots=[], index=0, mosaic=false, browsing=true, zoom=Number(localStorage.zoom)||120;

function source(entry){return 'goose://'+entry.id+'/media';}
function makeMedia(entry, preview=false){
  const el=document.createElement(entry.gif||entry.photo?'img':'video');
  el.src=source(entry);
  if(entry.gif||entry.photo) return el;
  el.muted=preview||mosaic;
  el.playsInline=true;
  el.preload=preview?'none':'metadata';
  el.loop=mosaic||preview;
  el.controls=!preview;
  el.autoplay=!preview;
  if(!preview) el.addEventListener('error',()=>{
    if(!el.dataset.convert){el.dataset.convert='1';el.src='goose://'+entry.id+'/convert';}
    else el.closest('.tile').querySelector('.caption').append(' · '+t('error'));
  });
  return el;
}
function advance(step, manual=true){
  if (!entries.length) return;
  const next=index+step;
  if(!manual&&!$('loop').checked&&next>=entries.length) return;
  index=(next+entries.length)%entries.length;
  if(mosaic) {
    const ordered=filteredEntries().map(match=>match.entry);
    if(!ordered.length)return;
    const current=ordered.findIndex(entry=>entry.id===slots[0]?.id);
    const start=(Math.max(0,current)+step+ordered.length)%ordered.length;
    slots=ordered.slice(start,start+Number($('count').value));
    index=entries.indexOf(slots[0]);
  }
  render();
}
let returnView=null;
function openIndividual(entry,view){
  const selected=entries.indexOf(entry);
  if(selected<0)return;
  returnView={view,scroll:$('list').scrollTop};
  index=selected;
  browsing=false;
  mosaic=false;
  render();
}

$('back').onclick=()=>{
  if(!returnView)return;
  const {view,scroll}=returnView;
  returnView=null;
  browsing=view==='library';
  mosaic=view==='mosaic';
  render();
  if(browsing){
    renderList();
    $('list').scrollTop=scroll;
  }
};

function render(){
  for(const video of $('stage').querySelectorAll('video')){video.removeAttribute('src');video.load();}
  $('stage').replaceChildren();
  document.body.classList.toggle('browsing',browsing);
  $('browse').setAttribute('aria-pressed',browsing);
  $('total').textContent=entries.length;
  $('single').setAttribute('aria-pressed',!mosaic&&!browsing);
  $('mosaic').setAttribute('aria-pressed',mosaic&&!browsing);
  const inMosaic=mosaic&&!browsing;
  $('back').hidden=!returnView||browsing||mosaic;
  $('mosaicDice').hidden=!inMosaic;
  $('dice').hidden=inMosaic;
  $('gridDice').hidden=inMosaic;
  $('mosaicDice').disabled=!entries.some(entry=>!entry.gif&&!entry.photo);
  $('count').disabled=!mosaic;
  const count=mosaic?Number($('count').value):1;
  const stage=$('stage');
  stage.dataset.count=count;
  if(browsing)return;
  if(!entries.length){const empty=document.createElement('p');empty.className='empty';empty.textContent=t('empty');stage.append(empty);return;}
  for(let i=0;i<count;i++){
    const entry=mosaic?slots[i]:entries[index];
    const tile=document.createElement('div');tile.className='tile';
    if(entry){
      const media=makeMedia(entry);
      if(!mosaic&&!entry.gif&&!entry.photo) media.addEventListener('ended',()=>advance(1,false));
      if(mosaic){
        media.controls=false;
        tile.classList.add('open-individual');
        tile.tabIndex=0;
        tile.setAttribute('role','button');
        tile.setAttribute('aria-label',entry.name);
        tile.onclick=()=>openIndividual(entry,'mosaic');
        tile.onkeydown=event=>{
          if(event.key!=='Enter'&&event.key!==' ')return;
          event.preventDefault();
          openIndividual(entry,'mosaic');
        };
      }
      tile.append(media);
      const caption=document.createElement('div');caption.className='caption';caption.textContent=entry.name;tile.append(caption);
    }else tile.textContent=t('drop');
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
    stage.append(tile);
  }
}
function filteredEntries(){
  const query=$('search').value.toLowerCase();
  const days=Number($('date').value);
  const cutoff=Date.now()-days*86400000;
  const size=$('size').value;
  const type=$('type').value;
  const matches=entries.map((entry,i)=>({entry,i})).filter(({entry})=>{
    const kind=entry.photo?'photo':entry.gif?'gif':'video';
    const sizeGroup=entry.bytes<25000000?'small':entry.bytes<100000000?'medium':'large';
    return entry.name.toLowerCase().includes(query)&&(!days||entry.modified>=cutoff)
      &&(!size||sizeGroup===size)&&(!type||kind===type);
  });
  const order=$('sort').value;
  if(order==='shuffle'){
    const videos=matches.filter(({entry})=>gridOrder.has(entry.id));
    videos.sort((a,b)=>gridOrder.get(a.entry.id)-gridOrder.get(b.entry.id));
    let cursor=0;
    return matches.map(match=>gridOrder.has(match.entry.id)?videos[cursor++]:match);
  }
  if(order!=='name')matches.sort(({entry:a},{entry:b})=>{
    if(order==='new')return b.modified-a.modified;
    if(order==='old')return a.modified-b.modified;
    if(order==='large')return b.bytes-a.bytes;
    return a.bytes-b.bytes;
  });
  return matches;
}

let gridOrder=new Map();
function shuffle(items){
  for(let i=items.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [items[i],items[j]]=[items[j],items[i]];
  }
  return items;
}
$('dice').onclick=()=>{
  const pool=filteredEntries().filter(({entry})=>!entry.gif&&!entry.photo);
  if(!pool.length)return;
  const alternatives=pool.filter(match=>match.i!==index);
  const choices=alternatives.length?alternatives:pool;
  index=choices[Math.floor(Math.random()*choices.length)].i;
  mosaic=false;browsing=false;render();
};
let mosaicSource='';
function syncMosaic(){
  const ordered=filteredEntries().map(match=>match.entry);
  const source=ordered.map(entry=>entry.id).join(',');
  if(source!==mosaicSource){
    slots=ordered.slice(0,Number($('count').value));
    mosaicSource=source;
  }
  return ordered;
}

function shuffleLibrary(){
  const ids=shuffle(entries.filter(entry=>!entry.gif&&!entry.photo).map(entry=>entry.id));
  gridOrder=new Map(ids.map((id,i)=>[id,i]));
  $('sort').value='shuffle';
  mosaicSource='';
  syncMosaic();
  renderList();
}
$('gridDice').onclick=shuffleLibrary;
$('mosaicDice').onclick=()=>{
  shuffleLibrary();
  render();
};
$('top').onclick=()=>$('list').scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
for(const id of ['size','date','type'])$(id).onchange=()=>renderList();
$('sort').onchange=()=>{
  if($('sort').value==='shuffle'&&!gridOrder.size){$('gridDice').click();return;}
  renderList();
};

let releaseList = () => {};
function renderList(){
  releaseList();
  const list=$('list');
  const matching=filteredEntries();
  $('total').textContent=matching.length;
  $('top').hidden=true;
  const videoCount=matching.filter(({entry})=>!entry.gif&&!entry.photo).length;
  $('dice').disabled=videoCount===0;
  $('gridDice').disabled=videoCount<2;
  const spacer=document.createElement('div');
  spacer.className='library-spacer';
  list.replaceChildren(spacer);
  list.scrollTop=0;
  const mounted=new Map();
  let frame=0;
  let hovered=null;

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
    row.className='entry';row.draggable=true;
    const title=document.createElement('span');
    title.textContent=entry.name;row.append(title);
    const badge=document.createElement('small');
    badge.textContent=entry.photo?'▧':entry.gif?'GIF':'▶';row.append(badge);
    row.ondragstart=event=>event.dataTransfer.setData('text/plain','entry:'+entry.id);
    row.onclick=()=>{
      if(browsing){openIndividual(entry,'library');return;}
      index=i;
      if(mosaic){
        const count=Number($('count').value);
        const empty=Array.from({length:count},(_,slot)=>slot).find(slot=>!slots[slot]);
        slots[empty??0]=entry;
      }
      render();
    };
    const media=makeMedia(entry,true);
    if(media.tagName==='VIDEO'){
      media.preload='auto';
      media.addEventListener('loadedmetadata',()=>{
        if(media.paused&&media.duration>0.15)media.currentTime=0.1;
      },{once:true});
    }
    row.prepend(media);
    row.addEventListener('pointerenter',event=>{
      if(!browsing||event.pointerType==='touch')return;
      hovered=row;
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
    const gap=12;
    const columns=browsing?Math.max(1,Math.min(matchMedia('(orientation: portrait)').matches?4:6,Math.floor((width+gap)/150))):1;
    const cardWidth=(width-gap*(columns-1))/columns;
    const height=browsing?Math.round(Math.min(cardWidth*1.48,330)):52;
    const pitch=height+gap;
    const rows=Math.ceil(matching.length/columns);
    spacer.style.height=Math.max(0,rows*pitch-gap)+'px';
    const firstRow=Math.floor(list.scrollTop/pitch);
    const endRow=Math.ceil((list.scrollTop+list.clientHeight)/pitch);
    const start=firstRow*columns,end=Math.min(matching.length,endRow*columns);
    for(const [i,row] of mounted){
      if(i<start||i>=end){unmount(row);mounted.delete(i);}
    }
    let playing=hovered&&browsing&&hovered.querySelector('video')?1:0;
    for(let i=start;i<end;i++){
      let row=mounted.get(i);
      if(!row){
        const match=matching[i];
        row=card(match.entry,match.i);spacer.append(row);mounted.set(i,row);
      }
      Object.assign(row.style,{left:(i%columns)*(cardWidth+gap)+'px',top:Math.floor(i/columns)*pitch+'px',width:cardWidth+'px',height:height+'px'});
      const video=row.querySelector('video');
      if(!video) continue;
      const priority=browsing&&hovered===row;
      const animate=!document.hidden&&(priority||($('preview').checked&&playing<3));
      if(animate){if(!priority)playing++;if(video.paused)video.play().catch(()=>{});}
      else {video.pause();if(video.readyState===1&&video.currentTime===0)video.currentTime=0.05;}
    }
  }
  function schedule(){
    if(!frame) frame=requestAnimationFrame(update);
  }
  function scroll(){schedule();}
  const resize=new ResizeObserver(schedule);
  resize.observe(list);
  list.addEventListener('scroll',scroll,{passive:true});
  document.addEventListener('visibilitychange',schedule);
  releaseList=()=>{
    cancelAnimationFrame(frame);resize.disconnect();
    list.removeEventListener('scroll',scroll);
    document.removeEventListener('visibilitychange',schedule);
    for(const row of mounted.values())unmount(row);
  };
  if(!matching.length){
    const empty=document.createElement('p');
    empty.className='library-empty';empty.textContent=entries.length?'0':t('empty');
    list.replaceChildren(empty);
  }else update();
}
async function scan(){
  $('choose').disabled=true;$('nested').disabled=true;$('images').disabled=true;$('clear').disabled=true;$('reset').disabled=true;
  try{entries=await window.library.scan($('nested').checked,$('images').checked);index=0;returnView=null;gridOrder.clear();if($('sort').value==='shuffle')$('sort').value='name';slots=entries.slice(0,Number($('count').value));$('status').textContent=entries.length;render();renderList();}
  catch(error){$('status').textContent=error.message;}
  finally{$('choose').disabled=false;$('nested').disabled=false;$('images').disabled=false;$('clear').disabled=false;$('reset').disabled=false;}
}
$('choose').onclick=async()=>{const target=await window.library.choose();if(target){$('path').textContent=target;$('clear').disabled=false;await scan();}};
$('nested').onchange=$('images').onchange=()=>{if($('path').textContent)scan();};
async function clearSelection(reset){
  $('choose').disabled=true;
  try{
    if(reset) await window.library.reset();
    else await window.library.clear();
    entries=[];slots=[];index=0;browsing=true;returnView=null;gridOrder.clear();mosaicSource='';
    $('path').textContent='';$('status').textContent='';$('search').value='';
    for(const id of ['size','date','type'])$(id).value='';
    $('sort').value='name';
    $('clear').disabled=true;
    if(reset){
      localStorage.clear();
      $('language').value='es';
      $('nested').checked=true;$('images').checked=false;
      $('preview').checked=true;$('loop').checked=true;$('count').value='4';
      mosaic=false;
      setZoom(120);language();
    }
    render();renderList();
  }catch(error){$('status').textContent=error.message;}
  finally{$('choose').disabled=false;}
}
$('clear').onclick=()=>clearSelection(false);
$('reset').onclick=()=>{
  $('resetDialog').returnValue='';
  $('resetDialog').showModal();
};
$('resetDialog').onclose=()=>{
  if($('resetDialog').returnValue==='reset') clearSelection(true);
};
$('browse').onclick=()=>{returnView=null;browsing=true;render();renderList();};
$('single').onclick=()=>{browsing=false;mosaic=false;render();};
$('mosaic').onclick=()=>{returnView=null;syncMosaic();browsing=false;mosaic=true;render();};
$('count').onchange=()=>{for(let i=0;i<Number($('count').value);i++) if(!slots[i])slots[i]=filteredEntries()[i]?.entry;render();};
$('previous').onclick=()=>advance(-1);
$('next').onclick=()=>advance(1);
$('preview').onchange=renderList;$('search').oninput=renderList;
function setZoom(value){zoom=Math.max(80,Math.min(180,value));localStorage.zoom=zoom;document.documentElement.style.fontSize=zoom+'%';$('zoom').textContent=zoom+'%';}
$('minus').onclick=()=>setZoom(zoom-10);$('plus').onclick=()=>setZoom(zoom+10);$('zoom').onclick=()=>setZoom(120);
function language(){localStorage.language=$('language').value;document.documentElement.lang=$('language').value;for(const id of ['dice','top']){$(id).title=t(id);$(id).setAttribute('aria-label',t(id));}$('gridDice').title=t('shuffleGrid');$('gridDice').setAttribute('aria-label',t('shuffleGrid'));$('mosaicDice').title=t('shuffleGrid');$('mosaicDice').setAttribute('aria-label',t('shuffleGrid'));for(const node of document.querySelectorAll('[data-t]'))node.textContent=t(node.dataset.t);$('search').placeholder=t('search');render();}
$('language').value=words[localStorage.language]?localStorage.language:'es';
$('language').onchange=language;setZoom(zoom);language();renderList();


async function toggleFullscreen(){
  try{
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch(error){$('status').textContent=error.message;}
}
$('fullscreen').onclick=toggleFullscreen;
document.addEventListener('fullscreenchange',()=>{
  $('fullscreen').setAttribute('aria-pressed',Boolean(document.fullscreenElement));
});
document.addEventListener('keydown',event=>{
  if(event.key==='F11'&&!event.repeat){
    event.preventDefault();
    toggleFullscreen();
  }
});

