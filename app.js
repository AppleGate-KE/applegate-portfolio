const $=id=>document.getElementById(id), root=document.documentElement;
const system=matchMedia('(prefers-color-scheme: light)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let mode='Dark';try{mode=localStorage.apexTheme||mode}catch{}
function apply(){
 root.classList.toggle('light',mode==='Light'||mode==='System'&&system.matches);
 for(const b of $('choices').children)b.setAttribute('aria-pressed',b.textContent===mode);
 render()
}
function toggle(button,panel,open){
 $(button).setAttribute('aria-expanded',open);
 if(panel==='nav')$(panel).classList.toggle('open',open);else $(panel).hidden=!open
}
document.onclick=e=>{
 toggle('menu','nav',!!e.target.closest('#menu')&&!$('nav').classList.contains('open'));
 toggle('theme','choices',!!e.target.closest('#theme')&&$('choices').hidden)
}
document.onkeydown=e=>{if(e.key==='Escape'){if(!$('choices').hidden)$('theme').focus();toggle('theme','choices',false);toggle('menu','nav',false)}}
for(const b of $('choices').children)b.onclick=()=>{mode=b.textContent;try{localStorage.apexTheme=mode}catch{}apply();$('theme').focus()}
system.onchange=apply;
function highlight(){
 let current='home';
 for(const id of ['projects','research','about','contact'])if(!$(id).hidden&&$(id).getBoundingClientRect().top<innerHeight*.38)current=id;
 for(const a of $('nav').children)a.classList.toggle('active',a.hash==='#'+current)
}
onscroll=highlight;highlight();

// Layered, procedurally generated terrain. The scan is composited over a cached bitmap.
const c=document.querySelector('canvas'),ctx=c.getContext('2d'),base=document.createElement('canvas'),g=base.getContext('2d');
let running=!reduced.matches,phase=.62,visible=true,last=0;
function render(){
 const w=c.width=base.width=Math.round(c.clientWidth*1.6),h=c.height=base.height=Math.round(c.clientHeight*1.6);
 let seed=71;const rand=()=>((seed=seed*16807%2147483647)/2147483647),sin=Math.sin,exp=Math.exp;
 let light=root.classList.contains('light');
 g.fillStyle=light?'#175c73':'#78d8ff';
 for(let n=0;n<1400;n++){g.globalAlpha=rand()*.38;g.fillRect(rand()*w,rand()*h,1.8,1.8)}
 const cols=310,rows=165,edge=Array(cols).fill(h);
 for(let j=0;j<rows;j++){
 const z=j/rows;
 for(let k=0;k<cols;k++){
 const x=k/cols,peak=(a,b,s,r)=>exp(-(((x-a)/s)**2+((z-b)/r)**2));
 let v=.47*peak(.59,.38,.145,.21)+.24*peak(.75,.48,.13,.19)+.26*peak(.36,.53,.14,.19)+.22*peak(.96,.42,.13,.18)+.14*peak(.55,.73,.22,.14);
 let rough=0;
 for(let f=1;f<34;f*=2)rough+=(sin(f*(x*27+z*9)+sin(z*15)*1.4)*sin(f*(z*12-x*6))+.5*sin(f*(x*49-z*16)))/f;
 v*=1+rough*.17;
 const y=(.99-z*.54-v)*h;
 if(y>edge[k]+2)continue;edge[k]=y;
 let brightness=Math.min(1,.13+v*1.9+rand()*.31)*Math.min(1,(1-z)*6,z*5);
 g.fillStyle=light?'#005e76':v>.34?'#99fff1':v>.22?'#49efdd':v>.13?'#28c6db':'#348ef3';
 g.globalAlpha=brightness;
 const size=(1.3+rand()*1.85)*Math.min(1,w/1050);
 g.fillRect(x*w,y,size,size);
 if(rand()<.38){g.globalAlpha=brightness*.62;g.fillRect(x*w+rand()*5,y-rand()**3*85,1.8,1.8)}
 if(rand()<.00055&&y<h*.85){g.fillStyle=light?'#005889':'white';g.globalAlpha=.92;g.fillRect(x*w-6,y,14,1.6);g.fillRect(x*w,y-6,1.6,14)}
 }}
 paint()
}
function paint(){
 let w=c.width,h=c.height;ctx.clearRect(0,0,w,h);ctx.drawImage(base,0,0);
 ctx.globalCompositeOperation='source-atop';const p=phase*w;
 let glow=ctx.createLinearGradient(p-95,0,p+30,0);glow.addColorStop(0,'#fff0');glow.addColorStop(.76,'#caffffcc');glow.addColorStop(1,'#fff0');ctx.fillStyle=glow;ctx.fillRect(p-95,0,125,h);ctx.globalCompositeOperation='source-over'
}
function tick(t){if(running&&visible&&t-last>40){phase=(phase+.003)%1.2;paint();last=t}if(running&&visible)requestAnimationFrame(tick)}
function sync(){
 $('motion').innerHTML='Terrain simulation <b aria-hidden="true">'+(running?'Ⅱ':'▶')+'</b>';
 $('motion').setAttribute('aria-label',(running?'Pause':'Play')+' terrain simulation');
 if(running&&visible)requestAnimationFrame(tick)
}
$('motion').onclick=()=>{running=!running;sync()};reduced.onchange=()=>{running=!reduced.matches;sync()};
new IntersectionObserver(([e])=>{if(visible!==e.isIntersecting){visible=e.isIntersecting;sync()}}).observe(c);
new ResizeObserver(render).observe(c);apply();sync()
const {profile:p,items}=window.APPLEGATE_PORTFOLIO;
const q=s=>document.querySelector(s);
function add(parent,tag,text,cls){
 const n=document.createElement(tag);n.textContent=text||'';if(cls)n.className=cls;parent.append(n);return n
}
function link(parent,text,url){
 if(!url||!(/^(https?:\/\/|media\/|deepglobe\/|mailto:)/i.test(url)))return;
 const a=add(parent,'a',text,'btn');a.href=url;a.rel='noopener';if(!url.startsWith('mailto:'))a.target='_blank'
}
function pic(parent,url,alt){const im=add(parent,'img');im.src=url;im.alt=alt;im.loading='lazy';return im}
document.title=p.name+' — '+p.role;
q('meta[name=description]').content=p.intro;
q('.intro .label').textContent=p.role;
q('h1').textContent=p.name;add(q('h1'),'span','.');
q('.intro p').textContent=p.intro;
q('footer span').textContent='© '+new Date().getFullYear()+' '+p.name;
const bio=q('#about div');
if(p.portrait)pic(bio,p.portrait,p.name).className='portrait';
add(bio,'p',p.bio);add(bio,'p',p.skills);link(bio,'View CV',p.cv);
q('#contact p').textContent=p.contactText;
for(const [key,label] of Object.entries({email:p.email,github:'GitHub',linkedin:'LinkedIn',scholar:'Google Scholar',orcid:'ORCID',website:'Website'}))if(p[key])link(q('#contact .actions'),label,key==='email'?'mailto:'+p[key]:p[key]);
function viewer(parent,item){
 if(item.deepglobe){
 const panel=$('demo').content.firstElementChild.cloneNode(true);parent.append(panel);
 const part=id=>panel.querySelector('#'+id);
 const tile=part('tile'),layer=part('layer'),slide=part('slide'),left=part('left'),right=part('right'),tag=part('tag'),caption=part('caption');
 slide.oninput=()=>slide.parentNode.style.setProperty('--x',slide.value+'%');
 function update(){
 const t=tile.value,l=layer.value;left.src='deepglobe/'+t+'0.webp';right.src='deepglobe/'+t+l+'.webp';
 tag.textContent=right.alt=layer.selectedOptions[0].textContent;
 caption.textContent='Tile mIoU '+['0.05','0.41','0.65'][t]+' · '+(l==='3'?'Red marks misclassified pixels.':'Cyan urban · Yellow agriculture · Magenta rangeland · Green forest · Blue water · White barren')
 }
 tile.onchange=layer.onchange=update;update();link(panel,'Original figure','deepglobe/results.png')
 }else if(item.cover)pic(parent,item.cover,item.title).className='cover';
}
function comparison(parent,i){
 const box=add(parent,'div','','compare custom'),a=i.beforeLabel||'Original',b=i.afterLabel||'Prediction';
 pic(box,i.after,b);pic(box,i.before,a).className='before';add(box,'i');add(box,'small',a);add(box,'small',b,'tag');
 const slider=add(box,'input');slider.type='range';slider.value=55;slider.setAttribute('aria-label','Compare '+a+' and '+b);slider.oninput=()=>box.style.setProperty('--x',slider.value+'%')
}
function entry(parent,i){
 const row=add(parent,'article');row.id='work-'+i.id;
 if(i.deepglobe||i.cover)viewer(row,i);else row.className='plain';
 const body=add(row,'div','','copy');
 const info=[i.featured?'Featured':'',i.category,i.status,i.year].filter(Boolean);
 if(info.length)add(body,'div',info.join(' · '),'label');
 add(body,'h3',i.title);if(i.summary)add(body,'p',i.summary);
 if(i.technologies)add(body,'p',i.technologies,'tech');
 const d=add(row,'details','','full');add(d,'summary',i.type==='project'?'View case study':'Read more');
 if(i.before&&i.after)comparison(d,i);
 for(const [key,title] of Object.entries({problem:'Problem and objectives',method:'Methodology',results:'Results and evaluation',next:'Future work',body:''})){
 if(i[key]){if(title)add(d,'h4',title);add(d,'p',i[key])}}
 const links=add(d,'div','','actions');
 for(const [key,label] of Object.entries({repo:'Repository',demo:'Demonstration',url:'Resource'}))link(links,label,i[key]);
 for(const f of i.attachments){
 if(/\.(png|webp|jpe?g|gif)$/i.test(f.path)){const a=add(links,'a','','photo');a.href=f.path;a.target='_blank';a.rel='noopener';pic(a,f.path,f.name);add(a,'small',f.name)}
 else link(links,f.name,f.path)
 }
 if(d.children.length===2&&!links.children.length)d.remove();
 else {const a=add(body,'a','Open details','btn primary');a.href='#'+row.id;
 a.onclick=()=>{d.open=true;requestAnimationFrame(()=>d.scrollIntoView())};
 d.ontoggle=()=>{a.hidden=d.open;d.querySelector('summary').textContent=d.open?'Close details':'Open details';if(!d.open&&location.hash==='#'+row.id)history.replaceState(null,'',location.pathname+location.search)}}
 return row
}
const projects=items.filter(i=>i.type==='project').sort((a,b)=>Number(b.featured)-Number(a.featured));
const search=q('#filters input'),category=q('#filters select');
for(const v of new Set(projects.map(i=>i.category).filter(Boolean)))category.add(new Option(v,v));
const rows=projects.map(i=>entry($('cards'),i)),empty=add($('cards'),'p','No matching projects. Try another search.');
function filter(){rows.forEach((r,j)=>{const i=projects[j];r.hidden=!!((category.value&&category.value!==i.category)||![i.title,i.category,i.summary,i.technologies].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))});empty.hidden=rows.some(r=>!r.hidden)}
search.oninput=category.onchange=filter;filter();$('filters').hidden=rows.length<2;
for(const [type,title] of Object.entries({publication:'Publications & manuscripts',research:'Research interests',note:'Research notes'})){
 const list=items.filter(i=>i.type===type);if(!list.length)continue;
 add($('research'),'h2',title);list.forEach(i=>entry($('research'),i))
}
for(const id of ['research','projects']){
 if(!$(id).querySelector('article')){ $(id).hidden=true;document.querySelectorAll('a[href="#'+id+'"]').forEach(a=>{if(!a.matches('.skip'))a.hidden=true;else a.href='#about'})}
}
function deepLink(){
 if(!location.hash.startsWith('#work-'))return;
 const r=$(location.hash.slice(1));if(!r)return;
 search.value=category.value='';filter();const d=r.querySelector('details');if(d)d.open=true;r.scrollIntoView()
}
onhashchange=deepLink;deepLink();
