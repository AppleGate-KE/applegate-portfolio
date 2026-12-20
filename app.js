'use strict';
(() => {
const data = window.APPLEGATE_PORTFOLIO || {profile:{},items:[]};
const profile = data.profile || {}, items = Array.isArray(data.items) ? data.items : [];
const $=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const text=(id,value)=>{$(id).textContent=value||''};
const safeURL=(value,media=false)=>{
 if(typeof value!=='string'||!value)return '';
 if(media&&/^media\/[A-Za-z0-9_.-]+$/.test(value))return value;
 try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}
};
const link=(label,url,cls='btn secondary',media=false)=>{const safe=safeURL(url,media);if(!safe)return null;const a=el('a',cls,label);a.href=safe;if(!safe.startsWith('media/')){a.target='_blank';a.rel='noopener noreferrer'}return a};
const appendLink=(parent,label,url,cls,media)=>{const a=link(label,url,cls,media);if(a)parent.append(a)};
const tags=(v)=>{const box=el('div','tags');String(v||'').split(',').map(t=>t.trim()).filter(Boolean).forEach(t=>box.append(el('span','tag',t)));return box};
const title=profile.name||'Emmanuel';
document.title=title+' — Digital Research and Engineering Hub – Portfolio';
text('intro',profile.intro||'I’m Emmanuel. My current focus is computer vision, with wider research interests in autonomous systems and robotics.');
text('person',title);text('role',profile.role);text('bio',profile.bio);
$('skills').replaceWith(tags(profile.skills));
text('contact-text',profile.contactText||'Open to research discussions and engineering collaborations.');
text('copyright','© '+new Date().getFullYear()+' '+title);
if(profile.portrait&&safeURL(profile.portrait,true)) {const img=el('img');img.src=safeURL(profile.portrait,true);img.alt=title;$('portrait').replaceChildren(img);$('portrait').hidden=false}
const cv=safeURL(profile.cv,true);
document.querySelectorAll('.cv-link').forEach(a=>{if(cv){a.hidden=false;a.href=cv;a.target='_blank';a.rel='noopener noreferrer'}});
const contacts=$('contact-links');
if(typeof profile.email==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)){const a=el('a','','Email '+profile.email+' ↗');a.href='mailto:'+profile.email;contacts.append(a)}
[['GitHub','github'],['LinkedIn','linkedin'],['Google Scholar','scholar'],['ORCID','orcid'],['Personal website','website']].forEach(([label,k])=>appendLink(contacts,label+' ↗',profile[k],''));
if(!contacts.children.length)contacts.append(el('p','empty','Contact links will be added soon.'));
let theme;try{theme=localStorage.getItem('ag-theme')}catch{}
function setTheme(value){document.documentElement.dataset.theme=value;try{localStorage.setItem('ag-theme',value)}catch{}$('theme').textContent=value==='dark'?'☀':'☾';$('theme').setAttribute('aria-label','Switch to '+(value==='dark'?'light':'dark')+' theme')}
setTheme(theme==='light'?'light':'dark');$('theme').addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
$('menu').addEventListener('click',()=>{const open=$('navigation').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});
$('navigation').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('navigation').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}));
const detail=$('detail');
$('close-detail').addEventListener('click',()=>detail.close());detail.addEventListener('click',e=>{if(e.target===detail){const r=detail.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)detail.close()}});
// Media gallery: uploaded images are displayed within the case study.
const isFigurePath = value => /\.(png|jpe?g|webp|gif)(?:[?#].*)?$/i.test(value);
const humanFileName = value => String(value || 'Research figure')
  .replace(/\.[^.]+$/, '').replace(/[_-]+/g,' ').trim() || 'Research figure';

function renderMedia(box, item){
 const images=[], documents=[];
 (Array.isArray(item.attachments)?item.attachments:[]).forEach(file=>{
  if(!file||typeof file!=='object')return;
  const url=safeURL(file.path,true);
  if(!url)return;
  const label=file.name||'Attachment';
  (isFigurePath(url)?images:documents).push({url,label});
 });
 if(images.length){
  box.append(el('h3','','Figures & experimental results'));
  const gallery=el('div','research-gallery');
  images.forEach(({url,label})=>{
   const caption=humanFileName(label);
   const figure=el('figure','research-figure');
   const full=el('a','figure-open');
   full.href=url;full.target='_blank';full.rel='noopener noreferrer';
   full.setAttribute('aria-label','View full-size figure: '+caption);
   const image=el('img','research-figure-image');
   image.src=url;image.alt=caption;image.loading='lazy';image.decoding='async';
   full.append(image);
   const footer=el('figcaption','research-caption');
   footer.append(el('span','figure-caption-text',caption));
   const original=el('a','figure-original','Open full size ↗');
   original.href=url;original.target='_blank';original.rel='noopener noreferrer';
   footer.append(original);
   figure.append(full,footer);gallery.append(figure);
  });
  box.append(gallery);
 }
 if(documents.length){
  box.append(el('h3','','Documents & files'));
  documents.forEach(({url,label})=>appendLink(box,label+' ↗',url,'attachment',true));
 }
}
function openDetail(item){
 const box=$('detail-body');box.replaceChildren();
 const meta=el('div','project-meta');meta.append(el('span','category',item.category||item.type),el('span','status',item.sample?'Example only':item.status||'Published'));box.append(meta,el('h2','',item.title),el('p','',item.summary||''));
 if(item.cover&&safeURL(item.cover,true)){const image=el('img');image.src=safeURL(item.cover,true);image.alt=item.title+' illustration';box.append(image)}
 box.append(tags(item.technologies));
 [['Problem & objectives','problem'],['Approach & methodology','method'],['Results & evaluation','results'],['Future work','next'],['Content','body']].forEach(([label,key])=>{if(item[key])box.append(el('h3','',label),el('p','',item[key]))});
 const links=el('div','actions');appendLink(links,'Source code ↗',item.repo);appendLink(links,'Watch demo ↗',item.demo);appendLink(links,'Read / open resource ↗',item.url);if(links.children.length)box.append(links);
 renderMedia(box,item);
 detail.showModal();detail.scrollTop=0;$('close-detail').focus()
}
const projects=items.filter(i=>i.type==='project').sort((a,b)=>Number(!!b.featured)-Number(!!a.featured));
const categories=['All',...new Set(projects.map(x=>x.category).filter(Boolean))];
let filter='All';
function renderFilters(){const v=$('filters');v.replaceChildren();categories.forEach(c=>{const b=el('button','filter'+(filter===c?' active':''),c);b.setAttribute('aria-pressed',String(filter===c));b.addEventListener('click',()=>{filter=c;renderFilters();renderProjects();const target=[...v.children].find(n=>n.textContent===c);target?.focus()});v.append(b)})}
function projectCard(item,index){
 const card=el('article','project');const cover=el('div','project-image r'+(index%3));const url=safeURL(item.cover,true);
 if(url){const img=el('img');img.src=url;img.alt=item.title+' cover';img.loading='lazy';cover.append(img)}else{cover.classList.add('placeholder');let symbol=item.category==='Computer Vision'?'⌖':item.category==='Robotics'?'⚙':'◎';cover.append(el('span','diagram',symbol));cover.setAttribute('aria-hidden','true')}
 const body=el('div','project-body');const meta=el('div','project-meta');meta.append(el('span','category',item.category||'Engineering'),el('span','status',item.sample?'Sample project':item.status||'Project'));body.append(meta,el('h3','',item.title),el('p','',item.summary),tags(item.technologies));
 const b=el('button','','View case study ↗');b.addEventListener('click',()=>openDetail(item));b.setAttribute('aria-label','View case study: '+item.title);body.append(b);card.append(cover,body);return card
}
function renderProjects(){const q=$('search').value.trim().toLowerCase();const visible=projects.filter(i=>(filter==='All'||i.category===filter)&&[i.title,i.summary,i.technologies,i.category].join(' ').toLowerCase().includes(q));$('project-list').replaceChildren(...visible.map(projectCard));$('sample-info').hidden=!visible.some(i=>i.sample);$('project-empty').hidden=visible.length>0;$('project-empty').textContent=projects.length?'No projects match your search.':'Projects will be added here soon.'}
renderFilters();renderProjects();$('search').addEventListener('input',renderProjects);
const research=items.filter(i=>i.type==='research');
$('research-list').replaceChildren(...research.map((i)=>{const card=el('article','focus-card');if(i.category)card.append(el('p','domain',i.category));card.append(el('h3','',i.title),el('p','',i.summary));if(i.body||i.url||i.cover||(Array.isArray(i.attachments)&&i.attachments.length)){const b=el('button','btn secondary','Read more ↗');b.style.marginTop='15px';b.addEventListener('click',()=>openDetail(i));card.append(b)}return card}));
if(!research.length)$('research-list').append(el('p','empty','Research topics will be updated soon.'));
function renderEntries(type,id,empty){const list=$(id);const entries=items.filter(i=>i.type===type);if(!entries.length){list.append(el('p','empty',empty));return}entries.forEach(i=>{const card=el('article','entry');const main=el('div');main.append(el('h3','',i.title),el('p','',[i.year,i.summary].filter(Boolean).join(' · ')));const b=el('button','','Read ↗');b.setAttribute('aria-label','Read '+i.title);b.addEventListener('click',()=>openDetail(i));card.append(main,b);list.append(card)})}
renderEntries('publication','publication-list','Publications will be listed here when available.');
renderEntries('note','note-list','Research notes are coming soon.');
})();
