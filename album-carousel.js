(function(G){'use strict';

/* ── Auto-inject platform essentials ── */
function ensureMeta(name,content,attr){
  attr=attr||'name';
  if(!document.querySelector('meta['+attr+'="'+name+'"]')){
    var m=document.createElement('meta');m.setAttribute(attr,name);m.content=content;document.head.appendChild(m);
  }
}
function platformSetup(){
  if(!document.querySelector('meta[charset]')){var m=document.createElement('meta');m.setAttribute('charset','UTF-8');document.head.prepend(m)}
  ensureMeta('viewport','width=device-width,initial-scale=1.0,maximum-scale=5.0,user-scalable=yes');
}

/* ── All CSS injected by JS ── */
const CSS=`
*,*::before,*::after{box-sizing:border-box}
.ac-root{width:100%;max-width:56rem;margin:0 auto;padding:0 1rem}
.ac-w{position:relative;width:100%;overflow:hidden;border-radius:12px;background:#000;user-select:none;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif}
.ac-vp{position:relative;width:100%;overflow:hidden}
.ac-s{position:absolute;inset:0;opacity:0;pointer-events:none;background-size:cover;background-position:center;will-change:transform,opacity}
.ac-s.ac-on{opacity:1;pointer-events:auto;z-index:2}
.ac-cap{position:absolute;bottom:0;left:0;right:0;padding:60px 32px 28px;background:linear-gradient(transparent,rgba(0,0,0,.7));z-index:5;pointer-events:none}
.ac-ct{font-size:1.4rem;font-weight:700;color:#fff;margin:0 0 4px;transform:translateY(20px);opacity:0;transition:all .5s ease .15s}
.ac-cs{font-size:.85rem;color:rgba(255,255,255,.75);margin:0;transform:translateY(16px);opacity:0;transition:all .5s ease .3s}
.ac-on .ac-ct,.ac-on .ac-cs{transform:translateY(0);opacity:1}
.ac-arr{position:absolute;top:50%;z-index:10;width:44px;height:44px;border-radius:50%;border:2px solid rgba(255,255,255,.12);background:rgba(0,0,0,.25);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .25s;transform:translateY(-50%);padding:0;line-height:1}
.ac-arr:hover{background:rgba(255,255,255,.15);border-color:rgba(255,255,255,.25);transform:translateY(-50%) scale(1.08)}
.ac-arr:active{transform:translateY(-50%) scale(.94)}
.ac-arr svg{width:18px;height:18px;stroke:currentColor;stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round}
.ac-ap{left:12px}.ac-an{right:12px}
.ac-dots{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);z-index:10;display:flex;gap:7px;padding:5px 12px;border-radius:20px;background:rgba(0,0,0,.3);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.ac-d{width:7px;height:7px;border-radius:50%;border:none;background:rgba(255,255,255,.3);cursor:pointer;transition:all .3s;padding:0}
.ac-d:hover{background:rgba(255,255,255,.55)}
.ac-d.ac-on{background:#fff;transform:scale(1.4);box-shadow:0 0 8px rgba(255,255,255,.35)}
.ac-pg{position:absolute;top:0;left:0;right:0;height:3px;z-index:10;background:rgba(255,255,255,.1);overflow:hidden}
.ac-pb{height:100%;width:0%;border-radius:0 2px 2px 0}
.ac-cnt{position:absolute;top:12px;right:12px;z-index:10;color:rgba(255,255,255,.8);font-size:.78rem;font-weight:500;padding:4px 12px;border-radius:12px;background:rgba(0,0,0,.3);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);font-variant-numeric:tabular-nums}
.ac-fb{position:absolute;top:12px;left:12px;z-index:10;width:34px;height:34px;border-radius:50%;border:none;background:rgba(0,0,0,.3);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:rgba(255,255,255,.75);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .25s;padding:0}
.ac-fb:hover{background:rgba(0,0,0,.5);color:#fff}
.ac-fb svg{width:14px;height:14px;stroke:currentColor;stroke-width:2;fill:none}
.ac-th{display:flex;gap:6px;padding:10px 12px;overflow-x:auto;background:rgba(0,0,0,.85);scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.15) transparent}
.ac-th::-webkit-scrollbar{height:4px}
.ac-th::-webkit-scrollbar-thumb{background:rgba(255,255,255,.15);border-radius:2px}
.ac-t{width:56px;height:38px;border-radius:6px;overflow:hidden;cursor:pointer;border:2px solid transparent;transition:all .3s;flex-shrink:0;opacity:.45}
.ac-t:hover{opacity:.75}
.ac-t.ac-on{border-color:var(--ac-a,#818cf8);opacity:1;box-shadow:0 0 12px var(--ac-ag,rgba(129,140,248,.3))}
.ac-ti{width:100%;height:100%;background-size:cover;background-position:center}
.ac-fx-slide .ac-s{transition:transform var(--ac-sp,.6s) cubic-bezier(.4,0,.2,1),opacity var(--ac-sp,.6s)}
.ac-fx-slide .ac-s.ac-on{transform:translateX(0);opacity:1}
.ac-fx-slide .ac-s.ac-bf{transform:translateX(-100%);opacity:1}
.ac-fx-slide .ac-s.ac-af{transform:translateX(100%);opacity:1}
.ac-fx-fade .ac-s{transition:opacity var(--ac-sp,.6s) ease}
.ac-fx-fade .ac-s.ac-on{opacity:1}
.ac-fx-fade .ac-s.ac-bf,.ac-fx-fade .ac-s.ac-af{opacity:0}
.ac-fx-zoom .ac-s{transition:transform var(--ac-sp,.6s) cubic-bezier(.4,0,.2,1),opacity var(--ac-sp,.6s)}
.ac-fx-zoom .ac-s.ac-on{transform:scale(1);opacity:1}
.ac-fx-zoom .ac-s.ac-bf{transform:scale(.35) rotate(-4deg);opacity:0}
.ac-fx-zoom .ac-s.ac-af{transform:scale(1.5);opacity:0}
.ac-fx-flip .ac-vp{perspective:1200px}
.ac-fx-flip .ac-s{transition:transform var(--ac-sp,.6s) ease,opacity var(--ac-sp,.6s);backface-visibility:hidden;-webkit-backface-visibility:hidden}
.ac-fx-flip .ac-s.ac-on{transform:rotateY(0);opacity:1}
.ac-fx-flip .ac-s.ac-bf{transform:rotateY(-180deg);opacity:0}
.ac-fx-flip .ac-s.ac-af{transform:rotateY(180deg);opacity:0}
.ac-fx-cube .ac-vp{perspective:1200px}
.ac-fx-cube .ac-s{transition:transform var(--ac-sp,.6s) cubic-bezier(.4,0,.2,1),opacity var(--ac-sp,.6s)}
.ac-fx-cube .ac-s.ac-on{transform:rotateY(0) scale(1);opacity:1}
.ac-fx-cube .ac-s.ac-bf{transform:rotateY(-90deg) scale(.88);opacity:.25}
.ac-fx-cube .ac-s.ac-af{transform:rotateY(90deg) scale(.88);opacity:.25}
.ac-fx-cards .ac-s{transition:transform var(--ac-sp,.6s) cubic-bezier(.4,0,.2,1),opacity var(--ac-sp,.6s)}
.ac-fx-cards .ac-s.ac-on{transform:translateX(0) scale(1) rotate(0);opacity:1}
.ac-fx-cards .ac-s.ac-bf{transform:translateX(-45%) scale(.86) rotate(-3deg);opacity:0}
.ac-fx-cards .ac-s.ac-af{transform:translateX(45%) scale(.86) rotate(3deg);opacity:0}
.ac-w.ac-fs{position:fixed;inset:0;z-index:99999;border-radius:0}
.ac-w.ac-fs .ac-vp{height:100%!important;padding-bottom:0!important}
@media(max-width:640px){
.ac-root{padding:0 .5rem}
.ac-w{border-radius:8px}
.ac-arr{width:34px;height:34px}.ac-arr svg{width:14px;height:14px}
.ac-ap{left:6px}.ac-an{right:6px}
.ac-cap{padding:36px 14px 16px}.ac-ct{font-size:1rem}.ac-cs{font-size:.72rem}
.ac-t{width:42px;height:28px}
.ac-dots{gap:5px;padding:4px 10px}.ac-d{width:6px;height:6px}
.ac-cnt{font-size:.7rem;padding:3px 9px;top:8px;right:8px}
.ac-fb{width:28px;height:28px;top:8px;left:8px}.ac-fb svg{width:12px;height:12px}
}
@media(min-width:641px) and (max-width:1024px){
.ac-root{padding:0 .75rem}
}
`;

let injected=false;
function injectCSS(){if(injected)return;var s=document.createElement('style');s.id='ac-css';s.textContent=CSS;document.head.appendChild(s);injected=true}

/* ── Carousel constructor ── */
function AC(sel,opts){
  if(!(this instanceof AC))return new AC(sel,opts);
  this.el=typeof sel==='string'?document.querySelector(sel):sel;
  if(!this.el)return;
  opts=opts||{};var d=this.el.dataset;
  this.o={
    effect:d.effect||opts.effect||'slide',
    autoplay:d.autoplay!==undefined?d.autoplay!=='false':opts.autoplay!==false,
    interval:+(d.interval||opts.interval||4000),
    speed:+(d.speed||opts.speed||600),
    pause:opts.pauseOnHover!==false,
    arrows:d.arrows!=='false',dots:d.dots!=='false',thumbs:d.thumbs!=='false',
    caption:d.caption!=='false',progress:d.progress!=='false',counter:d.counter!=='false',
    fullscreen:d.fullscreen!=='false',keyboard:true,touch:true,
    accent:d.accent||opts.accent||'#818cf8',
    ratio:d.ratio||opts.ratio||'16/9',loop:true
  };
  this.data=[];this.cur=0;this.busy=false;this.tmr=null;this.psd=false;this.fs=false;
  this.sEls=[];this.dEls=null;this.tEls=null;this.cEl=null;this.pBar=null;this.wr=null;this.vp=null;this._kh=null;
  platformSetup();injectCSS();this._init();
}

AC.prototype._init=function(){this._parse();if(!this.data.length)return;this._build();this._bind();this.goTo(0,false);if(this.o.autoplay&&this.data.length>1)this._sched()};

AC.prototype._parse=function(){
  this.data=Array.prototype.slice.call(this.el.children).map(function(c){
    return{img:c.dataset.src||c.dataset.image||'',cap:c.dataset.caption||'',sub:c.dataset.subtitle||'',bg:c.dataset.bg||null};
  });
};

AC.prototype._build=function(){
  var self=this,o=this.o,n=this.data.length;

  /* Auto-wrap with centered root container */
  var root=document.createElement('div');root.className='ac-root';

  var w=this.wr=document.createElement('div');
  w.className='ac-w ac-fx-'+o.effect;
  w.style.setProperty('--ac-sp',o.speed+'ms');
  w.style.setProperty('--ac-a',o.accent);
  w.style.setProperty('--ac-ag',o.accent+'40');

  var vp=this.vp=document.createElement('div');vp.className='ac-vp';
  var p=o.ratio.split('/');vp.style.paddingBottom=((parseFloat(p[1])/parseFloat(p[0]))*100)+'%';

  this.sEls=this.data.map(function(s){
    var e=document.createElement('div');e.className='ac-s';
    if(s.img){e.style.backgroundImage='url('+s.img+')';e.style.backgroundSize='cover';e.style.backgroundPosition='center'}
    if(s.bg)e.style.background=s.bg;
    if(o.caption&&(s.cap||s.sub)){var cp=document.createElement('div');cp.className='ac-cap';if(s.cap)cp.innerHTML+='<h3 class="ac-ct">'+s.cap+'</h3>';if(s.sub)cp.innerHTML+='<p class="ac-cs">'+s.sub+'</p>';e.appendChild(cp)}
    vp.appendChild(e);return e;
  });

  if(o.progress&&o.autoplay&&n>1){var pg=document.createElement('div');pg.className='ac-pg';this.pBar=document.createElement('div');this.pBar.className='ac-pb';this.pBar.style.background=o.accent;pg.appendChild(this.pBar);vp.appendChild(pg)}
  if(o.arrows&&n>1){var mk=function(cls,svg,fn){var b=document.createElement('button');b.className='ac-arr '+cls;b.innerHTML='<svg viewBox="0 0 24 24">'+svg+'</svg>';b.addEventListener('click',fn);vp.appendChild(b)};mk('ac-ap','<polyline points="15 18 9 12 15 6"/>',function(){self.prev()});mk('ac-an','<polyline points="9 18 15 12 9 6"/>',function(){self.next()})}
  if(o.dots&&n>1){var ds=document.createElement('div');ds.className='ac-dots';this.dEls=this.data.map(function(_,i){var d=document.createElement('button');d.className='ac-d';d.addEventListener('click',function(){self.goTo(i)});ds.appendChild(d);return d});vp.appendChild(ds)}
  if(o.counter){this.cEl=document.createElement('div');this.cEl.className='ac-cnt';vp.appendChild(this.cEl)}
  if(o.fullscreen){var f=document.createElement('button');f.className='ac-fb';f.innerHTML='<svg viewBox="0 0 24 24"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3"/></svg>';f.addEventListener('click',function(){self.toggleFullscreen()});vp.appendChild(f)}

  w.appendChild(vp);

  if(o.thumbs&&n>1){var st=document.createElement('div');st.className='ac-th';this.tEls=this.data.map(function(s,i){var t=document.createElement('div');t.className='ac-t';var inn=document.createElement('div');inn.className='ac-ti';if(s.img)inn.style.backgroundImage='url('+s.img+')';else if(s.bg)inn.style.background=s.bg;else inn.style.background='#333';t.appendChild(inn);t.addEventListener('click',function(){self.goTo(i)});st.appendChild(t);return t});w.appendChild(st)}

  root.appendChild(w);
  this.el.innerHTML='';this.el.appendChild(root);this.el._ac=this;
};

AC.prototype._bind=function(){
  var self=this,o=this.o;
  if(o.pause&&this.data.length>1){this.wr.addEventListener('mouseenter',function(){self.psd=true;self._stop()});this.wr.addEventListener('mouseleave',function(){self.psd=false;if(o.autoplay)self._sched()})}
  if(o.keyboard){this._kh=function(e){if(e.key==='ArrowLeft')self.prev();else if(e.key==='ArrowRight')self.next();else if(e.key==='Escape'&&self.fs)self.toggleFullscreen()};document.addEventListener('keydown',this._kh)}
  if(o.touch){var sx=0;this.vp.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});this.vp.addEventListener('touchend',function(e){var dx=sx-e.changedTouches[0].clientX;if(Math.abs(dx)>40){dx>0?self.next():self.prev()}},{passive:true})}
};

AC.prototype.goTo=function(idx,anim){
  if(anim===undefined)anim=true;var self=this,n=this.data.length,o=this.o;
  if(this.busy&&anim)return;
  if(idx<0)idx=o.loop?n-1:0;if(idx>=n)idx=o.loop?0:n-1;
  if(idx===this.cur&&anim)return;var prev=this.cur;
  if(!anim){this.sEls.forEach(function(el){el.className='ac-s';el.style.transition='none'});this.sEls[idx].classList.add('ac-on');requestAnimationFrame(function(){self.sEls.forEach(function(el){el.style.transition=''})});this.cur=idx;this._ui();return}
  var dir;if(prev===n-1&&idx===0)dir=1;else if(prev===0&&idx===n-1)dir=-1;else dir=idx>prev?1:-1;
  this.busy=true;var cE=this.sEls[prev],nE=this.sEls[idx];
  nE.style.transition='none';nE.className='ac-s '+(dir>0?'ac-af':'ac-bf');nE.offsetHeight;nE.style.transition='';
  requestAnimationFrame(function(){requestAnimationFrame(function(){cE.classList.remove('ac-on');cE.classList.add(dir>0?'ac-bf':'ac-af');nE.classList.remove('ac-bf','ac-af');nE.classList.add('ac-on');setTimeout(function(){cE.className='ac-s';self.busy=false},o.speed+60)})});
  this.cur=idx;this._ui();if(o.autoplay&&!this.psd)this._sched();
};

AC.prototype.next=function(){this.goTo(this.cur+1)};
AC.prototype.prev=function(){this.goTo(this.cur-1)};
AC.prototype._ui=function(){var c=this.cur;if(this.dEls)this.dEls.forEach(function(d,i){d.classList.toggle('ac-on',i===c)});if(this.tEls){this.tEls.forEach(function(t,i){t.classList.toggle('ac-on',i===c)});if(this.tEls[c])this.tEls[c].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'})}if(this.cEl)this.cEl.textContent=(c+1)+' / '+this.data.length};
AC.prototype._sched=function(){var self=this;this._stop();this._prog();this.tmr=setTimeout(function(){if(!self.psd)self.next()},this.o.interval)};
AC.prototype._stop=function(){clearTimeout(this.tmr);this.tmr=null};
AC.prototype._prog=function(){if(!this.pBar)return;this.pBar.style.transition='none';this.pBar.style.width='0%';this.pBar.offsetHeight;this.pBar.style.transition='width '+this.o.interval+'ms linear';this.pBar.style.width='100%'};
AC.prototype.setEffect=function(fx){this.wr.className=this.wr.className.replace(/ac-fx-\w+/,'ac-fx-'+fx);this.o.effect=fx};
AC.prototype.toggleFullscreen=function(){this.fs=!this.fs;this.wr.classList.toggle('ac-fs',this.fs)};
AC.prototype.destroy=function(){this._stop();if(this._kh)document.removeEventListener('keydown',this._kh);delete this.el._ac};

function init(){document.querySelectorAll('[data-album-carousel]').forEach(function(el){if(!el._ac)new AC(el)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
G.AlbumCarousel=AC;
})(window);
