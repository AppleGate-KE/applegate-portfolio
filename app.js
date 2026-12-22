const words={
'Home':'Ana sayfa','Projects':'Projeler','Research':'Araştırma','About':'Hakkımda','Contact':'İletişim','Language':'Dil','About me':'Hakkımda','Get in touch':'İletişim','Back to top':'Başa dön','Explore projects':'Projeleri keşfet','View research':'Araştırmaları incele','Skip to projects':'Projelere geç','Appearance':'Görünüm','Navigation':'Gezinme','Dark':'Koyu','Light':'Açık','System':'Sistem','Search projects':'Proje ara','All categories':'Tüm kategoriler','Category':'Kategori','Terrain simulation':'Arazi simülasyonu','Pause terrain simulation':'Arazi simülasyonunu duraklat','Play terrain simulation':'Arazi simülasyonunu başlat','Illustrative three-dimensional mountain point cloud':'Üç boyutlu temsili dağ nokta bulutu',
'Publications & manuscripts':'Yayınlar ve makale taslakları','Research interests':'Araştırma alanları','Research notes':'Araştırma notları','View CV':'Özgeçmiş','Website':'Web sitesi','Featured':'Öne çıkan','Completed':'Tamamlandı','In Progress':'Devam ediyor','Research interest':'Araştırma alanı','Planning':'Planlama','Published':'Yayımlandı','Computer Vision':'Bilgisayarlı Görü','Autonomous Systems':'Otonom Sistemler','Robotics':'Robotik','Artificial Intelligence':'Yapay Zekâ','Other Engineering':'Diğer mühendislik alanları','Open details':'Ayrıntıları aç','Close details':'Ayrıntıları kapat','View case study':'Çalışmayı incele','Read more':'Devamını oku','Problem and objectives':'Problem ve amaçlar','Methodology':'Yöntem','Results and evaluation':'Sonuçlar ve değerlendirme','Future work':'Gelecek çalışmalar','Repository':'Kod deposu','Demonstration':'Demo','Resource':'Kaynak','No matching projects. Try another search.':'Eşleşen proje bulunamadı. Farklı bir arama deneyin.',
'Original':'Orijinal','Compare':'Karşılaştır','Prediction':'Tahmin','Ground truth':'Referans','Error map':'Hata haritası','Satellite':'Uydu','Satellite tile':'Uydu görüntü parçası','Satellite image':'Uydu görüntüsü','Model prediction':'Model tahmini','Comparison layer':'Karşılaştırma katmanı','Reveal satellite image':'Uydu görüntüsünü göster','Median · 291781':'Ortanca · 291781','Worst · 711893':'En düşük · 711893','Best · 638937':'En yüksek · 638937','Tile mIoU':'Parça mIoU','Original figure':'Orijinal şekil','Red marks misclassified pixels.':'Kırmızı, yanlış sınıflandırılan pikselleri gösterir.','Cyan urban · Yellow agriculture · Magenta rangeland · Green forest · Blue water · White barren':'Camgöbeği kent · Sarı tarım · Eflatun mera · Yeşil orman · Mavi su · Beyaz çorak arazi',
'Research Engineer':'Araştırma Mühendisi','Research engineer':'Araştırma mühendisi','Computer Vision, Autonomous Systems, Robotics':'Bilgisayarlı Görü, Otonom Sistemler, Robotik',
'Satellite Land Cover Segmentation Using U-Net and ResNet34':'U-Net ve ResNet34 ile uydu görüntülerinde arazi örtüsü segmentasyonu',
'Unpublished research manuscript investigating image restoration, CNN robustness and model retraining for degraded steel surface defect images in industrial inspection applications.':'Endüstriyel denetimde bozulmuş çelik yüzey kusuru görüntüleri için görüntü restorasyonunu, CNN dayanıklılığını ve modelin yeniden eğitimini inceleyen yayımlanmamış makale.',
'Open to research discussions, technical collaboration and R&D engineering opportunities.':'Araştırma görüşmelerine, teknik iş birliklerine ve Ar-Ge mühendisliği fırsatlarına açığım.',
'Machine perception':'Makine algısı','Intelligent navigation':'Akıllı navigasyon','Robotic intelligence':'Robotik zekâ',
'Visual understanding, object detection, tracking and image-based sensing.':'Görsel anlama, nesne tespiti, takip ve görüntü tabanlı algılama.',
'Localization, mapping, decision-making and motion planning.':'Konum belirleme, haritalama, karar verme ve hareket planlama.',
'Robot perception, control, manipulation and integration of intelligent systems.':'Robot algısı, kontrol, manipülasyon ve akıllı sistemlerin entegrasyonu.',
'Development and evaluation of a U-Net semantic segmentation model with a pretrained ResNet34 encoder for automatic land cover mapping using DeepGlobe 2018 satellite imagery.':'DeepGlobe 2018 uydu görüntülerinden otomatik arazi örtüsü haritalaması için önceden eğitilmiş ResNet34 kodlayıcılı bir U-Net anlamsal segmentasyon modelinin geliştirilmesi ve değerlendirilmesi.'
};
Object.assign(words,{"I work on computer vision, exploring how machines interpret images and navigate the physical world.": "Bilgisayarlı görü üzerine çalışıyor, makinelerin görüntüleri nasıl yorumladığını ve fiziksel dünyada nasıl yol bulduğunu araştırıyorum.", "My primary research interest is computer vision and machine perception. I am also interested in the connection between visual understanding, intelligent navigation and robotics. This hub is a space to share my engineering projects, experiments and research as they develop.": "Başlıca araştırma alanlarım bilgisayarlı görü ve makine algısı. Görsel anlama, akıllı navigasyon ve robotik arasındaki bağlantıyla da ilgileniyorum. Burada mühendislik projelerimi, deneylerimi ve araştırmalarımı paylaşıyorum.", "Open to research discussions, technical collaboration and engineering opportunities.": "Araştırma görüşmelerine, teknik iş birliklerine ve mühendislik fırsatlarına açığım.", "Satellite land cover segmentation": "Uydu görüntülerinde arazi örtüsü segmentasyonu", "I trained a U-Net with a ResNet34 encoder to classify each pixel into one of six land cover types. How well does it recognize classes that appear less often?": "Her pikseli altı arazi örtüsü sınıfından birine atamak için ResNet34 kodlayıcılı bir U-Net eğittim. Model daha seyrek görülen sınıfları ne ölçüde tanıyabiliyor?", "Agriculture had the strongest segmentation performance. Rangeland remained difficult. The three tiles in the viewer show why an aggregate score can hide large differences between scenes.": "En başarılı segmentasyon tarım alanlarında elde edildi. Mera sınıfı ise zorlayıcıydı. Üç örnek, genel puanın görüntüler arasındaki önemli farkları nasıl gizleyebildiğini gösteriyor.", "I split DeepGlobe into 560 training, 121 validation and 122 test tiles. I used ImageNet weights for the ResNet34 encoder, weighted cross-entropy and Dice loss to address class imbalance, and AdamW for optimization. The pipeline included data augmentation, exponential moving average weights and test-time augmentation.": "DeepGlobe veri kümesini eğitim için 560, doğrulama için 121 ve test için 122 görüntü parçasına ayırdım. ResNet34 kodlayıcısında ImageNet ağırlıklarını, sınıf dengesizliği için ağırlıklı çapraz entropi ve Dice kaybını, optimizasyon için AdamW kullandım. Veri artırma, ağırlıkların üstel hareketli ortalaması ve test sırasında veri artırma uyguladım.", "On this test split, the model achieved a mean intersection over union of 0.677 (95% bootstrap interval 0.632–0.713) and Cohen’s κ of 0.780. Mean IoU measures the overlap between predicted and reference regions, averaged across classes.": "Test kümesinde ortalama IoU 0,677 (%95 bootstrap aralığı 0,632–0,713), Cohen κ katsayısı ise 0,780 oldu. Ortalama IoU, tahmin ve referans bölgelerinin kesişiminin birleşimine oranını sınıflar üzerinden ortalar.", "Should We Restore, Retrain or Do Neither? CNN-Based Classification of Degraded Steel Surface Defect Images": "Görüntüyü iyileştirmeli mi, modeli yeniden eğitmeli mi, yoksa ikisini de yapmamalı mı? Bozulmuş çelik yüzey kusuru görüntülerinin CNN ile sınıflandırılması", "Unpublished manuscript · Emmanuel Otieno and Muhammed Ali Pala": "Yayımlanmamış makale · Emmanuel Otieno ve Muhammed Ali Pala", "When inspection images degrade, does restoring the image help a classifier identify steel defects? We compare restoration, retraining and an unchanged model using ResNet18 and the NEU-CLS dataset. Across eight degradation conditions, we evaluate both how faithfully restoration reconstructs the image and how accurately the network classifies defects.": "Denetim görüntüleri bozulduğunda görüntü restorasyonu çelik kusurlarının tespitine yardımcı olur mu? ResNet18 ve NEU-CLS veri kümesiyle restorasyon, yeniden eğitim ve değişiklik yapılmayan modelin performansını karşılaştırıyoruz. Sekiz bozulma koşulunda hem görüntünün aslına uygunluğunu hem de kusur sınıflandırma doğruluğunu değerlendiriyoruz."});
let language=new URLSearchParams(location.search).get('lang');
if(!['en','tr'].includes(language)){try{language=localStorage.apexLanguage}catch{}}
const turkish=language==='tr',T=value=>turkish&&Object.hasOwn(words,value)?words[value]:value;
document.documentElement.lang=turkish?'tr':'en';
for(const b of document.querySelectorAll('#choices button'))b.dataset.mode=b.textContent;
for(const b of document.querySelectorAll('[data-locale]')){
 const active=b.dataset.locale===document.documentElement.lang;
 b.setAttribute('aria-pressed',active);b.onclick=()=>{
 if(active)return;
 const url=new URL(location.href);url.searchParams.set('lang',b.dataset.locale);
 try{localStorage.apexLanguage=b.dataset.locale;sessionStorage.apexScroll=JSON.stringify([url.href,scrollY])}catch{}
 location.replace(url.href)
 }}
if(turkish)for(const parent of [document.body,document.getElementById('demo').content]){
 const walker=document.createTreeWalker(parent,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){const n=walker.currentNode;n.nodeValue=T(n.nodeValue)}
 for(const node of parent.querySelectorAll('*'))for(const key of ['aria-label','placeholder','alt'])if(node.hasAttribute(key))node.setAttribute(key,T(node.getAttribute(key)))
}
const $=id=>document.getElementById(id), root=document.documentElement;
const system=matchMedia('(prefers-color-scheme: light)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
let mode='Dark';try{mode=localStorage.apexTheme||mode}catch{}
function apply(){
 root.classList.toggle('light',mode==='Light'||mode==='System'&&system.matches);
 for(const b of $('choices').children)b.setAttribute('aria-pressed',b.dataset.mode===mode);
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
for(const b of $('choices').children)b.onclick=()=>{mode=b.dataset.mode;try{localStorage.apexTheme=mode}catch{}apply();$('theme').focus()}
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
 let light=false;
 g.fillStyle=light?'#175c73':'#78d8ff';
 for(let n=0;n<1400;n++){g.globalAlpha=rand()*.38;g.fillRect(rand()*w,rand()*h,1.8,1.8)}
 const cols=light?Math.max(330,Math.round(w/3.7)):310,rows=light?218:165,edge=Array(cols).fill(h);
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
 g.fillStyle=light?(v>.32?'#005754':v>.19?'#00677d':'#114683'):v>.34?'#99fff1':v>.22?'#49efdd':v>.13?'#28c6db':'#348ef3';
 g.globalAlpha=light?Math.min(1,Math.sqrt(brightness)*1.38*Math.min(1,v*9+.38)):brightness;
 const size=light?(2.15+rand()*1.85)*Math.min(1,Math.max(.65,w/1100)):(1.3+rand()*1.85)*Math.min(1,w/1050);
 g.fillRect(x*w,y,size,size);
 if(rand()<.38){g.globalAlpha=brightness*.62;g.fillRect(x*w+rand()*5,y-rand()**3*85,1.8,1.8)}
 if(rand()<.00055&&y<h*.85){g.fillStyle=light?'#005889':'white';g.globalAlpha=.92;g.fillRect(x*w-6,y,14,1.6);g.fillRect(x*w,y-6,1.6,14)}
 }}
 paint()
}
function paint(){
 if(c.hidden||!c.width||!c.height)return;
 
 let w=c.width,h=c.height;ctx.clearRect(0,0,w,h);ctx.drawImage(base,0,0);
 ctx.globalCompositeOperation='source-atop';const p=phase*w;
 let glow=ctx.createLinearGradient(p-95,0,p+30,0);glow.addColorStop(0,'#fff0');glow.addColorStop(.76,'#caffffcc');glow.addColorStop(1,'#fff0');ctx.fillStyle=glow;ctx.fillRect(p-95,0,125,h);ctx.globalCompositeOperation='source-over'
}
const titlePair=(en,tr)=>turkish?tr:en;
const shots=[...document.querySelectorAll('.scene .shot')];
const hero=document.querySelector('.hero'),strip=$('strip'),play=$('playScene');
const scenes=[titlePair('Autonomous navigation','Otonom navigasyon'),titlePair('Machine vision','Makine görüşü'),titlePair('Terrain mapping','Arazi haritalama')];
const labels=[titlePair('Concept illustration of a rover sensing its surroundings','Çevresini algılayan bir gezgin robotun temsili görseli'),titlePair('Concept illustration of optical steel inspection','Optik çelik muayenesinin temsili görseli'),titlePair('Simulated point cloud of mountainous terrain','Dağlık araziyi gösteren nokta bulutu simülasyonu')];
const settings=window.APPLEGATE_PORTFOLIO.profile;
const customShots=shots.map((shot,i)=>{
 const key='visual'+(i+1);
 if(settings.galleryMode!=='custom'||!settings[key])return false;
 const img=document.createElement('img');img.src=settings[key];img.className='shot userShot';
 scenes[i]=(turkish&&settings['tr_'+key+'Label'])||settings[key+'Label']||titlePair('Image ','Görsel ')+(i+1);
 labels[i]=scenes[i];img.alt=labels[i];shot.hidden=true;shot.after(img);shots[i]=img;return true
});
const firstScene=({steel:1,terrain:2})[settings.visualDefault]||0;
let current=firstScene,elapsed=0,frame=0;
try{current=Number(sessionStorage.demoIndex??firstScene);if(!shots[current])current=0;if(sessionStorage.demoPaused==='yes')running=false}catch{}
const buttons=scenes.map((name,i)=>{
 const el=document.createElement('button');el.textContent=name;el.onclick=()=>show(i);strip.append(el);
 if(i<2)shots[i].alt=labels[i];else shots[i].setAttribute('aria-label',labels[i]);return el
});
function show(i){
 current=i;elapsed=0;
 try{sessionStorage.demoIndex=i}catch{}
 shots.forEach((s,k)=>{s.classList.toggle('live',k===i);s.setAttribute('aria-hidden',k!==i);buttons[k].setAttribute('aria-pressed',k===i);buttons[k].style.setProperty('--progress','0%')});
 $('credit').textContent=customShots[i]?'':i===2?titlePair('Terrain simulation','Arazi simülasyonu'):titlePair('AI illustration','Yapay zekâ görseli');
 if(i===2)paint();
}
function tick(t){
 if(!running||!visible)return;
 if(t-last>=33){
 const dt=Math.min(90,t-last);last=t;elapsed+=dt;
 if(elapsed>=8500)show((current+1)%3);
 buttons[current].style.setProperty('--progress',elapsed/85+'%');
 if(current===2){phase=(phase+dt*.00008)%1.2;paint()}
 }
 frame=requestAnimationFrame(tick)
}
function sync(){
 cancelAnimationFrame(frame);
 const label=running?titlePair('Pause slideshow','Slayt gösterisini duraklat'):titlePair('Play slideshow','Slayt gösterisini başlat');
 play.title=label;play.setAttribute('aria-label',label);play.textContent=running?'Ⅱ':'▶';
 hero.classList.toggle('paused',!running||!visible);
 if(running&&visible)frame=requestAnimationFrame(tick)
}
play.onclick=()=>{running=!running;try{sessionStorage.demoPaused=running?'no':'yes'}catch{}sync()};
reduced.onchange=()=>{running=!reduced.matches;sync()};
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(hero);
new ResizeObserver(render).observe(c);apply();show(current);sync();
const {profile:p,items}=window.APPLEGATE_PORTFOLIO;
if(turkish)for(const obj of [p,...items])for(const k of Object.keys(obj))if(!k.startsWith('tr_')&&typeof obj[k]==='string'&&!['id','type','name','url','repo','demo'].includes(k))obj[k]=obj['tr_'+k]||T(obj[k]);
const q=s=>document.querySelector(s);
function add(parent,tag,text,cls){
 const n=document.createElement(tag);n.textContent=T(text||'');if(cls)n.className=cls;parent.append(n);return n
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
function framing(parent,box){
 const btn=add(parent,'button','','btn frameSwitch');
 function refresh(){const full=box.classList.contains('uncut');btn.textContent=full?titlePair('Wide preview','Geniş önizleme'):titlePair('Full image','Tam görsel');btn.setAttribute('aria-pressed',full)}
 btn.onclick=()=>{box.classList.toggle('uncut');refresh()};refresh()
}
function viewer(parent,item){
 if(item.deepglobe){
 const panel=$('demo').content.firstElementChild.cloneNode(true);parent.append(panel);
 const part=id=>panel.querySelector('#'+id);
 const tile=part('tile'),layer=part('layer'),slide=part('slide'),left=part('left'),right=part('right'),tag=part('tag'),caption=part('caption');
 slide.oninput=()=>slide.parentNode.style.setProperty('--x',slide.value+'%');
 function update(){
 const t=tile.value,l=layer.value;left.src='deepglobe/'+t+'0.webp';right.src='deepglobe/'+t+l+'.webp';
 tag.textContent=right.alt=layer.selectedOptions[0].textContent;
 caption.textContent=T('Tile mIoU')+' '+['0.05','0.41','0.65'][t]+' · ' +T(l==='3'?'Red marks misclassified pixels.':'Cyan urban · Yellow agriculture · Magenta rangeland · Green forest · Blue water · White barren')
 }
 tile.onchange=layer.onchange=update;update();framing(panel,panel.querySelector('.compare'));link(panel,'Original figure','deepglobe/results.png')
 }else if(item.cover)pic(parent,item.cover,item.title).className='cover';
}
function comparison(parent,i){
 const box=add(parent,'div','','compare custom'),a=i.beforeLabel||T('Original'),b=i.afterLabel||T('Prediction');
 pic(box,i.after,b);pic(box,i.before,a).className='before';add(box,'i');add(box,'small',a);add(box,'small',b,'tag');
 framing(parent,box);const slider=add(box,'input');slider.type='range';slider.value=55;slider.setAttribute('aria-label',T('Compare')+' '+a+' / '+b);slider.oninput=()=>box.style.setProperty('--x',slider.value+'%')
}
function entry(parent,i){
 const row=add(parent,'article');row.id='work-'+i.id;
 if(i.deepglobe||i.cover)viewer(row,i);else row.className='plain';
 const body=add(row,'div','','copy');
 const info=[i.featured?T('Featured'):'',i.category,i.status,i.year].filter(Boolean);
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
 d.ontoggle=()=>{a.hidden=d.open;d.querySelector('summary').textContent=T(d.open?'Close details':'Open details');if(!d.open&&location.hash==='#'+row.id)history.replaceState(null,'',location.pathname+location.search)}}
 return row
}
const projects=items.filter(i=>i.type==='project').sort((a,b)=>Number(b.featured)-Number(a.featured));
const search=q('#filters input'),category=q('#filters select');
for(const v of new Set(projects.map(i=>i.category).filter(Boolean)))category.add(new Option(v,v));
const rows=projects.map(i=>entry($('cards'),i)),empty=add($('cards'),'p','No matching projects. Try another search.');
function filter(){rows.forEach((r,j)=>{const i=projects[j];r.hidden=!!((category.value&&category.value!==i.category)||![i.title,i.category,i.summary,i.technologies].join(' ').toLocaleLowerCase(root.lang).includes(search.value.trim().toLocaleLowerCase(root.lang)))});empty.hidden=rows.some(r=>!r.hidden)}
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

try{
 const [href,y]=JSON.parse(sessionStorage.apexScroll||'[]');sessionStorage.removeItem('apexScroll');
 if(href===location.href)requestAnimationFrame(()=>scrollTo({top:y,behavior:'instant'}))
}catch{}
