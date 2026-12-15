"use strict";
const $=selector=>document.querySelector(selector);
function el(tag,cls,value){
 const node=document.createElement(tag);
 if(cls)node.className=cls;
 if(value!=null)node.textContent=value;
 return node;
}
let language='en';
try { if(localStorage.getItem('yellowstone-trip-language')==='zh') language='zh'; } catch {}
let filter='all';
let pinRegion='tetons';
const openDays=new Set([3]);
const t=pair=>pair[language];
const phrase=(en,zh)=>language==='zh'?zh:en;
const gmap=pin=>new URL('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(pin.coords?pin.coords.join(','):pin.query)).href;
function external(name,url){
 const a=el('a',null,name);
 a.href=url;
 a.target='_blank';
 a.rel='noopener noreferrer';
 return a;
}
function assetUrl(key){
 return window.tripImageData?.[key] ?? 'assets/'+key+'.webp';
}
function makeImage(key,caption){
 const img=el('img');
 img.src=assetUrl(key);
 img.alt=caption;
 img.loading='lazy';
 img.decoding='async';
 return img;
}
function renderDays(){
 const container=$('#days');
 container.replaceChildren();
 for(const d of days){
  const card=el('article','day');
  card.id='day-'+d.num;
  card.hidden=filter!=='all'&&filter!==d.region;
  const disclosure=el('details');
  disclosure.open=openDays.has(d.num);
  disclosure.addEventListener('toggle',()=>{if(disclosure.open)openDays.add(d.num);else openDays.delete(d.num);});
  const summary=el('summary');
  const date=el('span','day-date',phrase('Dec '+(19+d.num),'12 月 '+(19+d.num)+' 日'));
  date.prepend(el('em',null,phrase('DAY '+String(d.num).padStart(2,'0'),'第 '+d.num+' 天')));
  const heading=el('div','day-head');
  heading.append(el('h3',null,t(d.title)),el('p',null,t(d.summary)));
  const toggle=el('span','toggle','+');
  toggle.setAttribute('aria-hidden','true');
  summary.append(date,heading,toggle);
  const body=el('div','day-body');
  body.append(renderDayPhotos(d.num));
  const notes=el('div','day-notes');
  for(const n of d.notes){
   const item=el('div','note');
   item.append(el('h4',null,t(n.title)),el('p',null,t(n.body)));
   if(n.links.length){
    const refs=el('div','links');
    n.links.forEach(ref=>refs.append(external(t(ref)+' ↗',ref.url)));
    item.append(refs);
   }
   notes.append(item);
  }
  if(d.pins.length){
   const links=el('div','day-map-pins');
   for(const id of d.pins){
    const pin=pins.find(p=>p.id===id);
    links.append(external(t(pin.title)+' ↗',gmap(pin)));
   }
   notes.append(links);
  }
  body.append(notes);
  disclosure.append(summary,body);
  card.append(disclosure);
  container.append(card);
 }
}
function renderDayPhotos(dayNumber){
 const photos=dayPhotos[dayNumber-1];
 const section=el('section','day-photos');
 const header=el('div','day-photos-header');
 header.append(el('h4',null,phrase('Day '+dayNumber+' in pictures','第 '+dayNumber+' 天 · 照片')));
 const grid=el('div','day-photos-grid');
 for(const [index,photo] of photos.entries()){
  const title=t(photo.title);
  const card=el('figure','day-photo-card');
  card.hidden=index>=4;
  const source=photo.source||(photo.asset&&assetUrl(photo.asset));
  const button=el('button','day-photo-trigger');
  button.type='button';
  button.setAttribute('aria-label',phrase('View photo: ','查看照片：')+title);
  const img=photo.asset?makeImage(photo.asset,title):el('img');
  if(!photo.asset){
   img.alt=title;
   img.loading='lazy';
   img.decoding='async';
   img.referrerPolicy='no-referrer';
   let retried=false;
   img.addEventListener('error',()=>{
    if(!retried&&photo.backup){retried=true;img.src=photo.backup;return;}
    const fallback=external(phrase('Open photo at source ↗','打开来源照片 ↗'),source);
    fallback.className='photo-fallback';
    button.replaceWith(fallback);
   });
   img.src=photo.local||photo.url;
  }
  button.append(img);
  button.addEventListener('click',()=>{
   const large=$('#large-photo');
   large.referrerPolicy='no-referrer';
   large.src=img.currentSrc||img.src;
   large.alt=title;
   $('#photo-caption').textContent=title;
   $('#photo-viewer').showModal();
  });
  const caption=el('figcaption','day-photo-caption');
  caption.append(el('span',null,title));
  if(photo.source)caption.append(external(phrase('Source ↗','来源 ↗'),photo.source));
  card.append(button,caption);
  grid.append(card);
 }
 if(photos.length>4){
  const more=el('button','show-day-photos');
  more.type='button';
  more.setAttribute('aria-expanded','false');
  grid.id='day-photos-'+dayNumber;
  more.setAttribute('aria-controls',grid.id);
  function togglePhotos(expanded){
   Array.from(grid.children).forEach((card,i)=>{card.hidden=i>=4&&!expanded;});
   more.setAttribute('aria-expanded',String(expanded));
   more.textContent=expanded?phrase('Show fewer','收起照片'):phrase('See all '+photos.length+' photos','查看全部 '+photos.length+' 张照片');
  }
  togglePhotos(false);
  more.addEventListener('click',()=>togglePhotos(more.getAttribute('aria-expanded')!=='true'));
  header.append(more);
 }
 section.append(header,grid);
 return section;
}
function renderFilters(focus=false){
 const list=$('#day-filters');
 list.replaceChildren();
 for(const [id,label] of Object.entries(regions)){
  const b=el('button',null,t(label));
  b.type='button';
  b.dataset.region=id;
  b.setAttribute('aria-pressed',String(filter===id));
  b.addEventListener('click',()=>{
   filter=id;
   renderFilters(true);
   for(const d of days)$('#day-'+d.num).hidden=filter!=='all'&&filter!==d.region;
  });
  list.append(b);
 }
 if(focus)list.querySelector('[aria-pressed="true"]').focus();
}
function renderPins(){
 const list=$('#pins');
 list.replaceChildren();
 $('#copy-status').textContent='';
 for(const pin of pins.filter(item=>item.group===pinRegion)){
  const row=el('div','pin-row');
  row.append(el('strong',null,t(pin.title)));
  const meta=el('div','pin-meta');
  if(pin.coords){
   const coordinates=pin.coords.join(', ');
   const copy=el('button',null,phrase('Copy','复制'));
   copy.type='button';
   copy.setAttribute('aria-label',phrase('Copy coordinates for ','复制坐标：')+t(pin.title));
   copy.addEventListener('click',async()=>{
    try{
     await navigator.clipboard.writeText(coordinates);
     $('#copy-status').textContent=phrase('Copied ','已复制 ')+coordinates;
    } catch {
     $('#copy-status').textContent=coordinates;
    }
   });
   meta.append(el('code',null,coordinates),copy);
  }
  meta.append(external(phrase('Open in Maps ↗','地图导航 ↗'),gmap(pin)));
  if(pin.source){
   if(pin.source.url)meta.append(external(t(pin.source),pin.source.url));
   else meta.append(el('span','pin-tag',t(pin.source)));
  }
  row.append(meta);
  list.append(row);
 }
}
function renderGallery(){
 const list=$('#gallery');
 list.replaceChildren();
 for(const [key,title] of gallery){
  const visibleTitle=t(title);
  const fig=el('figure');
  const preview=el('button','photo-button');
  preview.type='button';
  preview.setAttribute('aria-label',phrase('View photo: ','查看照片：')+visibleTitle);
  preview.append(makeImage(key,visibleTitle));
  preview.addEventListener('click',()=>{
   const image=$('#large-photo');
   image.src=assetUrl(key);
   image.alt=visibleTitle;
   $('#photo-caption').textContent=visibleTitle;
   $('#photo-viewer').showModal();
  });
  fig.append(preview,el('figcaption',null,visibleTitle));
  list.append(fig);
 }
}
function renderLanguage(){
 document.documentElement.lang=language==='zh'?'zh-CN':'en';
 document.title=phrase('December 2026 Yellowstone & Grand Teton Trip','2026 年 12 月黄石与大提顿之旅');
 document.querySelectorAll('[data-en][data-zh]').forEach(node=>{node.textContent=node.dataset[language];});
 document.querySelectorAll('[data-alt-en][data-alt-zh]').forEach(node=>{node.alt=language==='zh'?node.dataset.altZh:node.dataset.altEn;});
 $('#photo-viewer button').setAttribute('aria-label',phrase('Close photo','关闭照片'));
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));
 $('.mast nav').setAttribute('aria-label',phrase('Sections','章节导航'));
 $('#day-filters').setAttribute('aria-label',phrase('Filter days','筛选日期'));
 $('#route-svg-title').textContent=phrase('Winter routes through Jackson, West Yellowstone and Gardiner','杰克逊、西黄石及加德纳冬季路线示意');
 document.querySelectorAll('.snapshot-date').forEach((node,index)=>{
  node.textContent=language==='zh'?['12/20–22','12/23–27','12/28–30'][index]:['DEC 20–22','DEC 23–27','DEC 28–30'][index];
 });
 const select=$('#region-select');
 select.replaceChildren();
 for(const id of ['tetons','yellowstone','vegas']){
  const option=el('option',null,t(regions[id]));
  option.value=id;
  select.append(option);
 }
 select.value=pinRegion;
 $('#road-links').replaceChildren(...[sources.grte,sources.yell,sources.wy,sources.id,sources.mt].map(ref=>external(t(ref)+' ↗',ref.url)));
 renderFilters();renderDays();renderPins();renderGallery();
}
function openDayFromHash(){
 const hash=location.hash.match(/^#day-(\d+)$/);
 if(!hash)return;
 const item=$('#day-'+Number(hash[1]));
 if(!item)return;
 if(item.hidden){
  filter='all';renderFilters();
  document.querySelectorAll('.day').forEach(node=>{node.hidden=false;});
 }
 item.querySelector('details').open=true;
 requestAnimationFrame(()=>item.scrollIntoView({block:'start'}));
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{
 language=b.dataset.lang;
 try {localStorage.setItem('yellowstone-trip-language',language);} catch {}
 for(const d of days){const details=$('#day-'+d.num+' details');if(details?.open)openDays.add(d.num);else openDays.delete(d.num);}
 renderLanguage();
}));
$('#region-select').addEventListener('change',event=>{pinRegion=event.target.value;renderPins();});
document.querySelectorAll('[data-jump]').forEach(a=>a.addEventListener('click',event=>{
 event.preventDefault();
 const hash=a.getAttribute('href');
 if(location.hash!==hash)history.pushState(null,'',hash);
 openDayFromHash();
}));
window.addEventListener('hashchange',openDayFromHash);
window.addEventListener('beforeprint',()=>document.querySelectorAll('.day details').forEach(node=>{node.dataset.wasOpen=String(node.open);node.open=true;}));
window.addEventListener('afterprint',()=>document.querySelectorAll('.day details').forEach(node=>{node.open=node.dataset.wasOpen==='true';delete node.dataset.wasOpen;}));
renderLanguage();
openDayFromHash();
