(()=>{const W='919319436508',R=document.body.dataset.root||'',$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const wl=t=>`https://wa.me/${W}?text=${encodeURIComponent('Hello Aranya Immigration, I would like to know about '+t+' visa options. Please guide me.')}`;
const ic=p=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const CH='<path d="M21 12a8 8 0 0 1-12 7l-5 1 1.5-4.5A8 8 0 1 1 21 12z"/>',PH='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',CK='<path d="M5 12l5 5L20 7"/>';
$('#wa').href=$('#b2').href=wl('your');$('#wa').innerHTML=ic(CH);$('#b1').innerHTML=ic(PH)+'Call';$('#b2').innerHTML=ic(CH)+'WhatsApp';$('#b3').innerHTML=ic(CK)+'Assessment';$('#b3').href=R+'free-assessment/';
$('#bg').onclick=()=>$('#nav').classList.toggle('o');
const on=()=>$('#hd').classList.toggle('sc',scrollY>40);addEventListener('scroll',on,{passive:true});on();
const k=document.body.dataset.k;$$('#menu a.m').forEach(a=>{const h=a.getAttribute('href');if(h.includes('/'+k+'/')||(k==='home'&&h===(R||'./')))a.classList.add('on')});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');x.target.querySelectorAll('[data-n]').forEach(n=>{const t=+n.dataset.n,s=performance.now();(function u(now){const p=Math.min((now-s)/1400,1);n.textContent=Math.round(t*(1-Math.pow(1-p,3)))+(t>5?'+':'');if(p<1)requestAnimationFrame(u)})(s)});io.unobserve(x.target)}}),{threshold:.12});$$('.rv').forEach(e=>io.observe(e));
const tw=$('#tw');if(tw){let u='';try{u=sessionStorage.getItem('aw')}catch(x){}tw.href=u||wl('your')}
function toast(t){const e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),2600)}
window.nlj=()=>{const v=$('#nl');if(v&&v.checkValidity()&&v.value){toast('Thanks for subscribing!');v.value=''}else toast('Please enter a valid email')};
window.lead=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),m=`Hello Aranya Immigration, I am ${f.n}. I am interested in ${f.v} for ${f.c}. Qualification: ${f.q}. Phone: ${f.p}, Email: ${f.e}.`;try{sessionStorage.setItem('aw',`https://wa.me/${W}?text=${encodeURIComponent(m)}`)}catch(x){}location.href=R+'thank-you/'+(location.protocol==='file:'?'index.html':'')};
})();
(()=>{const h=document.querySelector('.hero'),sl=h&&h.querySelectorAll('.sl');
document.querySelectorAll('#menu>li').forEach(li=>{const a=li.querySelector(':scope>a.m');if(li.querySelector('.dd'))a.addEventListener('click',e=>{if(innerWidth<=980&&!li.classList.contains('open')){e.preventDefault();document.querySelectorAll('#menu>li.open').forEach(x=>x.classList.remove('open'));li.classList.add('open')}})});
if(!sl||!sl.length)return;const dots=h.querySelectorAll('.dt'),cap=document.getElementById('cap'),caps=(document.body.dataset.caps||'').split('|'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches;let i=0,t;
const show=n=>{i=(n+sl.length)%sl.length;sl.forEach((x,k)=>x.classList.toggle('on',k===i));dots.forEach((x,k)=>{x.classList.remove('on');if(k===i){void x.offsetWidth;x.classList.add('on')}});if(cap)cap.textContent=caps[i]||''};
const play=()=>{clearInterval(t);if(!rm)t=setInterval(()=>show(i+1),5600)};
h.querySelectorAll('.ar').forEach(b=>b.onclick=()=>{show(i+ +b.dataset.d);play()});dots.forEach((d,k)=>d.onclick=()=>{show(k);play()});
h.addEventListener('mouseenter',()=>{h.classList.add('hv');clearInterval(t)});h.addEventListener('mouseleave',()=>{h.classList.remove('hv');play()});
let x0=null;h.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});h.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50){show(i+(d<0?1:-1));play()}x0=null},{passive:true});
document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(t):play());
sl.forEach(x=>{const u=x.style.backgroundImage.slice(5,-2);const im=new Image();im.src=u});play()})();

/*PRO*/
(()=>{
document.addEventListener('error',e=>{const i=e.target;if(!i||i.tagName!=='IMG')return;const f=i.dataset.fb;if(f&&!i.dataset.t){i.dataset.t=1;i.src=f}else i.classList.add('bad')},true);
const ic=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg>`;
let lb,lbi,lbc,cur=null;
function lbx(){if(lb)return;lb=document.createElement('div');lb.className='lbx';lb.innerHTML='<button class="lx" aria-label="Close">'+ic('M6 6l12 12M18 6L6 18')+'</button><button class="lp" aria-label="Previous">'+ic('M15 6l-6 6 6 6')+'</button><img alt=""><button class="ln" aria-label="Next">'+ic('M9 6l6 6-6 6')+'</button><div class="lc"></div>';document.body.appendChild(lb);lbi=lb.querySelector('img');lbc=lb.querySelector('.lc');
lb.querySelector('.lx').onclick=close;lb.querySelector('.lp').onclick=()=>cur&&cur.go(-1);lb.querySelector('.ln').onclick=()=>cur&&cur.go(1);lb.onclick=e=>{if(e.target===lb)close()};
addEventListener('keydown',e=>{if(!lb.classList.contains('o'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')cur.go(-1);if(e.key==='ArrowRight')cur.go(1)})}
function close(){lb.classList.remove('o');document.body.classList.remove('noscroll')}
function paint(){const t=cur.list[cur.i];lbi.src=t.dataset.full;lbi.alt=t.dataset.cap;lbc.textContent=t.dataset.cap+'  ·  '+(cur.i+1)+' / '+cur.list.length}
document.querySelectorAll('[data-gal]').forEach(g=>{
 const main=g.querySelector('.gmain>img'),cap=g.querySelector('.gcap'),cnt=g.querySelector('.gcount');let list=[...g.querySelectorAll('.gt')],i=0,pend=list.length;
 const api={get list(){return list},get i(){return i},go:d=>show(i+d)};
 function show(n){if(!list.length)return;i=(n+list.length)%list.length;const t=list[i];main.classList.add('fd');const nm=new Image();nm.onload=()=>{main.src=t.dataset.full;main.alt=t.dataset.cap;main.classList.remove('fd')};nm.onerror=()=>{main.classList.remove('fd')};nm.src=t.dataset.full;
  list.forEach((x,k)=>x.classList.toggle('on',k===i));cap.textContent=t.dataset.cap;cnt.textContent=(i+1)+' / '+list.length;if(cur===api&&lb.classList.contains('o'))paint()}
 function ready(){list=[...g.querySelectorAll('.gt')];if(list.length<2)g.classList.add('one');if(list.length){cnt.textContent='1 / '+list.length}}
 function settle(b,ok){if(!ok)b.remove();if(--pend===0)ready()}
 list.forEach(b=>{const im=b.querySelector('img');if(im.complete)settle(b,im.naturalWidth>0);else{im.onload=()=>settle(b,true);im.onerror=()=>settle(b,false)}});
 list.forEach(b=>b.addEventListener('click',()=>show(list.indexOf(b))));
 g.querySelector('.gp').onclick=()=>show(i-1);g.querySelector('.gn').onclick=()=>show(i+1);
 const open=()=>{lbx();cur=api;paint();lb.classList.add('o');document.body.classList.add('noscroll')};
 main.onclick=open;g.querySelector('.gzoom').onclick=open;
 let x0=null;const gm=g.querySelector('.gmain');gm.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});gm.addEventListener('touchend',e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>45)show(i+(d<0?1:-1));x0=null},{passive:true});
});
const bf=document.querySelector('.bfilter');if(bf){bf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;bf.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;document.querySelectorAll('[data-cat]').forEach(c=>c.hidden=!(f==='all'||c.dataset.cat===f))})}
if(location.protocol==='file:'){document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href');if(/^([a-z]+:|#)/i.test(h))return;const p=h.split('#');if(p[0].endsWith('/')||p[0]==='.'||p[0]==='..')a.setAttribute('href',p[0].replace(/\/?$/,'/')+'index.html'+(p[1]?'#'+p[1]:''))})}
})();
