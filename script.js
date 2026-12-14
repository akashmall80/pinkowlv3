document.querySelectorAll('.pat').forEach(function(p){var n=+p.dataset.n,h='';for(var i=0;i<n;i++)h+='<svg class="o" viewBox="0 0 100 120"><use href="#owl"/></svg>';p.innerHTML=h});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('on');io.unobserve(x.target)}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
var bar=document.getElementById('bar'),wrap=document.querySelector('.heroWrap'),hero=document.getElementById('hero'),h1=document.getElementById('h1');
function onScroll(){
 var m=document.documentElement.scrollHeight-innerHeight;bar.style.width=(scrollY/m*100)+'%';
 var p=Math.min(1,Math.max(0,scrollY/(wrap.offsetHeight-innerHeight)));
 hero.style.setProperty('--p',p);h1.style.setProperty('--s',1+p*.35);
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// ads / film mode
var root=document.documentElement,bA=document.getElementById('mAds'),bF=document.getElementById('mFilm');
function setMode(m){root.dataset.mode=m;bA.setAttribute('aria-pressed',m!=='film');bF.setAttribute('aria-pressed',m==='film');try{localStorage.setItem('pnk-mode',m)}catch(e){}}
bA.onclick=function(){setMode('ads')};bF.onclick=function(){setMode('film')};
var saved=null;try{saved=localStorage.getItem('pnk-mode')}catch(e){}
setMode(saved==='film'?'film':'ads');
// work filter
var ft=document.getElementById('ftog'),fc=document.getElementById('fchips'),cur='all';
ft.onclick=function(){var o=fc.classList.toggle('open');ft.setAttribute('aria-expanded',o)};
function applyFilter(){document.querySelectorAll('.wt').forEach(function(w){w.classList.toggle('hide',cur!=='all'&&w.dataset.cat!==cur)});
 document.querySelectorAll('.fchips button').forEach(function(b){b.classList.toggle('on',b.dataset.f===cur)})}
document.querySelectorAll('.fchips button').forEach(function(b){b.onclick=function(){cur=b.dataset.f;applyFilter()}});
bA.addEventListener('click',function(){cur='all';applyFilter()});bF.addEventListener('click',function(){cur='all';applyFilter()});
// draggable owl stickers
var cols=['#7dff82','#ff10a6','#e8b8dc','var(--text)'];
for(var i=0;i<6;i++){(function(i){
 var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 100 120');s.setAttribute('class','stk o');
 var r=(i%2?1:-1)*(6+i*4);s.style.setProperty('--r',r+'deg');s.style.transform='rotate('+r+'deg)';s.style.color=cols[i%4];
 s.style.left=(8+i*15)+'%';s.style.top=(18+(i%3)*22)+'vh';s.innerHTML='<use href="#owl"/>';
 hero.appendChild(s);
 var ox,oy,sx,sy;
 s.addEventListener('pointerdown',function(e){s.setPointerCapture(e.pointerId);s.classList.add('drag');ox=e.clientX;oy=e.clientY;sx=s.offsetLeft;sy=s.offsetTop;e.preventDefault()});
 s.addEventListener('pointermove',function(e){if(!s.classList.contains('drag'))return;s.style.left=(sx+e.clientX-ox)+'px';s.style.top=(sy+e.clientY-oy)+'px'});
 s.addEventListener('pointerup',function(){s.classList.remove('drag')});
})(i)}

// logo strip: one row, one direction, loops seamlessly
(function(){var t=document.querySelector('.lt');if(!t)return;
var B=[["Academy", "assets/brands/academy.png", "#ffffff"], ["Prime Focus", "assets/brands/prime-focus.png", "#ffffff"], ["Meta", "assets/brands/meta.png", "#ffffff"], ["Netflix", "assets/brands/netflix.png", "#ffffff"], ["BatX", "assets/brands/batx.png", "#ffffff"], ["Facebook", "assets/brands/facebook.png", "#ffffff"], ["LBB", "assets/brands/lbb.png", "#53c4c9"], ["District by Zomato", "assets/brands/district.png", "#8201fb"], ["love.hair Studio", "assets/brands/love-hair.png", "#f7dcd3"], ["Oberoi Realty", "assets/brands/oberoi.png", "#ffffff"]];
for(var r=0;r<4;r++)B.forEach(function(b){var d=document.createElement('div');d.className='lg';d.style.background=b[2];
 var i=new Image();i.src=b[1];i.alt=r?'':b[0];i.loading='lazy';d.appendChild(i);t.appendChild(d)})})();

// PHOTO GALLERIES (auto-detect). Photos are found by number: 1.jpg, 2.jpg, 3.jpg ... (jpg/jpeg/png/webp)
//  - Founders' galleries:  assets/bts/ishita/  and  assets/bts/varun/
//  - Crew directory:       assets/crew/<name-as-slug>/   e.g. assets/crew/aanya-kapoor/
// Add/remove photos and the gallery updates itself. Edit the CREW list below to change names and roles.
(function(){
var EXT=['jpg','jpeg','png','webp'],MAX=20;
var OWL='<svg viewBox="0 0 100 120"><use href="#owl"/></svg>';
var CREW=[
 {name:'Satvik Bhat',role:'Cinematographer'},
 {name:'Vipul Nigam',role:'Sound Designer'},
 {name:'Doona Bose',role:'Production Designer'},
 {name:'Akshata Mani',role:'HMU'}
];
function probe(u){return new Promise(function(ok){var im=new Image();im.onload=function(){ok(u)};im.onerror=function(){ok(null)};im.src=u})}
function find(dir,n){return EXT.map(function(e){return dir+'/'+n+'.'+e}).reduce(function(p,u){return p.then(function(f){return f||probe(u)})},Promise.resolve(null))}
function scanDir(dir){
 if(window.__EMB)return Promise.resolve(window.__EMB[dir]||[]);
 var out=[];function next(n){if(n>MAX)return Promise.resolve(out);return find(dir,n).then(function(u){if(!u)return out;out.push(u);return next(n+1)})}
 return next(1)}
function pad(x){return x<10?'0'+x:''+x}
function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
var MIN_SLOTS=4; // always show at least this many frames (empty ones are owl placeholders). Set 0 to show only real photos.
var COLS=['#ff10a6','#7dff82','#e8b8dc','#ffffff'];
function mount(box,L,hint){
 clearInterval(box._tm);
 var items=L.slice();while(items.length<MIN_SLOTS)items.push(null);
 var cur=0,many=items.length>1;
 function fill(u,i,big){return u?'<img src="'+u+'" alt="'+(big?'Behind the scenes':'')+'">':OWL+(big?'<em>Add '+hint+(i+1)+'.jpg</em>':'')}
 var h='<div class="main"><span class="ct"></span>'+(many?'<button class="ar pv" aria-label="Previous photo">&larr;</button><button class="ar nx" aria-label="Next photo">&rarr;</button>':'');
 items.forEach(function(u,i){h+='<div class="fr" style="background:'+COLS[i%4]+'">'+fill(u,i,1)+'</div>'});
 h+='</div>';
 if(many){h+='<div class="ths">';items.forEach(function(u,i){h+='<button class="th" aria-label="Photo '+(i+1)+'" style="background:'+COLS[i%4]+'">'+fill(u,i,0)+'</button>'});h+='</div>'}
 box.innerHTML=h;
 var fr=box.querySelectorAll('.fr'),th=box.querySelectorAll('.th'),ct=box.querySelector('.ct');
 function go(n){cur=(n+items.length)%items.length;fr.forEach(function(f,i){f.classList.toggle('on',i===cur)});th.forEach(function(t,i){t.classList.toggle('on',i===cur)});ct.textContent=pad(cur+1)+' / '+pad(items.length)}
 function auto(){clearInterval(box._tm);if(!many||matchMedia('(prefers-reduced-motion:reduce)').matches)return;box._tm=setInterval(function(){go(cur+1)},3500)}
 th.forEach(function(t,i){t.onclick=function(){go(i);auto()}});
 if(many){
  box.querySelector('.pv').onclick=function(e){e.stopPropagation();go(cur-1);auto()};
  box.querySelector('.nx').onclick=function(e){e.stopPropagation();go(cur+1);auto()};
  box.querySelector('.main').onclick=function(){go(cur+1);auto()};
  box.onmouseenter=function(){clearInterval(box._tm)};box.onmouseleave=auto;
 }
 go(0);auto();
}
// founders' galleries
document.querySelectorAll('.person .bts').forEach(function(box){
 scanDir('assets/bts/'+box.dataset.who).then(function(L){mount(box,L,'assets/bts/'+box.dataset.who+'/')});
});
// crew directory
var grid=document.getElementById('dgrid');if(!grid)return;
var az=document.getElementById('az'),view=document.getElementById('cview'),cn=document.getElementById('cname'),cr=document.getElementById('crole'),left=document.getElementById('cleft');
var cur=-1,filt='ALL';
CREW.forEach(function(m){m.dir=m.dir||'assets/crew/'+slug(m.name);m.p=scanDir(m.dir)});
function select(i,scroll){
 cur=i;var m=CREW[i];cn.textContent=m.name;cr.textContent=m.role;
 grid.querySelectorAll('.dc').forEach(function(b){b.classList.toggle('on',+b.dataset.i===i)});
 m.p.then(function(L){if(cur!==i)return;
  mount(view,L,m.dir+'/')});
 if(scroll&&matchMedia('(max-width:760px)').matches)left.scrollIntoView({behavior:'smooth',block:'start'});
}
function draw(){
 grid.innerHTML='';
 CREW.forEach(function(m,i){
  if(filt!=='ALL'&&m.name.charAt(0).toUpperCase()!==filt)return;
  var b=document.createElement('button');b.className='dc'+(i===cur?' on':'');b.dataset.i=i;
  b.innerHTML='<div class="ph">'+OWL+'</div><b></b><span></span>';
  b.querySelector('b').textContent=m.name;b.querySelector('span').textContent=m.role;
  b.onclick=function(){select(i,true)};grid.appendChild(b);
  m.p.then(function(L){if(L.length){var ph=b.querySelector('.ph');ph.innerHTML='<img src="'+L[0]+'" alt="'+m.name+'">'}});
 });
}
var letters=[];CREW.forEach(function(m){var l=m.name.charAt(0).toUpperCase();if(letters.indexOf(l)<0)letters.push(l)});letters.sort();
['ALL'].concat(letters).forEach(function(l){
 var b=document.createElement('button');b.textContent=l;b.className=l==='ALL'?'on':'';
 b.onclick=function(){filt=l;az.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});draw()};az.appendChild(b);
});
draw();select(0);
})();

// WORK THUMBNAILS (auto-detect). Put images in assets/work/ads/ (1.jpg .. 10.jpg) and assets/work/film/ (1.jpg .. 7.jpg).
// The number is the tile number shown on the site. jpg/jpeg/png/webp all work. Missing = plain tile.
// Optional per tile in index.html:  data-yt="YOUTUBE_VIDEO_ID"  (auto thumbnail)  or  data-thumb="any/image/path-or-url"
(function(){
var EXT=['jpg','jpeg','png','webp'];
function probe(u){return new Promise(function(ok){var im=new Image();im.onload=function(){ok(u)};im.onerror=function(){ok(null)};im.src=u})}
document.querySelectorAll('.wt').forEach(function(a){
 var dir='assets/work/'+(a.classList.contains('only-film')?'film':'ads'),n=parseInt(a.querySelector('.wn').textContent,10),p;
 if(a.dataset.thumb)p=probe(a.dataset.thumb);
 else if(a.dataset.yt)p=probe('https://img.youtube.com/vi/'+a.dataset.yt+'/hqdefault.jpg');
 else if(window.__EMB&&window.__EMB.W)p=Promise.resolve(window.__EMB.W[dir+'/'+n]||null);
 else p=EXT.reduce(function(q,e){return q.then(function(f){return f||probe(dir+'/'+n+'.'+e)})},Promise.resolve(null));
 p.then(function(u){if(!u)return;var im=new Image();im.className='wth';im.alt='';im.loading='lazy';im.src=u;a.insertBefore(im,a.firstChild);a.classList.add('has')});
});
})();
