/// v0.01

// (()=>{const c=document.getElementById('play'),g=c.getContext('2d'),N=15,S=600/(N+1);
// const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// let open,order,path,t;
// const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
// function make(){open=new Set([0]);const st=[0];
// const nb=(i,d)=>{const x=i%N,y=i/N|0;return [[x+d,y],[x-d,y],[x,y+d],[x,y-d]].filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N).map(([a,b])=>b*N+a)};
// while(st.length){const i=st.at(-1),n=nb(i,2).filter(j=>!open.has(j));if(!n.length){st.pop();continue}const j=n[Math.random()*n.length|0];open.add(j);open.add((i+j)/2);st.push(j)}
// const prev=new Map([[0,null]]);order=[0];
// for(let k=0;k<order.length;k++)for(const j of nb(order[k],1))if(open.has(j)&&!prev.has(j)){prev.set(j,order[k]);order.push(j)}
// path=[];for(let i=N*N-1;i!=null;i=prev.get(i))path.unshift(i);t=0}
// const box=(i,col,a)=>{g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.rect((i%N+.5)*S+2,((i/N|0)+.5)*S+2,S-4,S-4);g.fill()};
// function draw(){g.clearRect(0,0,600,600);const a=css('--a'),ink=css('--ink'),hot=css('--hot');
// for(let i=0;i<N*N;i++)if(!open.has(i))box(i,ink,.14);
// order.slice(0,t).forEach(i=>box(i,a,.32));
// path.slice(0,Math.max(0,t-order.length)).forEach(i=>box(i,hot,1))}
// document.getElementById('new').onclick=()=>{make();if(still){t=999;draw()}};make();if(still){t=999;draw()}else setInterval(()=>{if(++t>order.length+path.length+30)make();draw()},45)})();
// (()=>{const still=matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>document.querySelector(s),pages=[...document.querySelectorAll('.page')];
// document.querySelectorAll('.p,footer>*').forEach((e,i)=>{e.classList.add('in');e.style.setProperty('--i',i%6+1)});
// let first=1,timer;
// function show(){const id=pages.some(p=>'#'+p.id===location.hash)?location.hash.slice(1):'home';
// const swap=()=>{pages.forEach(p=>p.classList.toggle('on',p.id===id));document.querySelectorAll('nav div a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo({top:0,behavior:'instant'})};
// clearTimeout(timer);if(first||still){swap();first=0;return}
// const w=$('#wipe');w.classList.remove('go');void w.offsetWidth;w.classList.add('go');timer=setTimeout(swap,400)}
// addEventListener('hashchange',show);show();
// addEventListener('scroll',()=>$('#bar').style.width=100*scrollY/Math.max(1,document.body.scrollHeight-innerHeight)+'%',{passive:true});
// const words=['AI student','Problem solver','Compiler builder','Web developer'];let w=0,n=0,d=1;
// if(still)$('#type').textContent=words[0];else(function type(){n+=d;$('#type').textContent=words[w].slice(0,n);let ms=d>0?90:40;
// if(n===words[w].length){d=-1;ms=1400}else if(!n){d=1;w=(w+1)%words.length}setTimeout(type,ms)})();
// if(!still&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.p,.btn').forEach(e=>{
// e.onpointermove=v=>{const r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;
// e.style.transform=e.matches('.btn')?`translate(${x*12}px,${y*10}px)`:`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.02)`};
// e.onpointerleave=()=>e.style.transform=''})})();
// (()=>{const r=document.documentElement,b=document.getElementById('mode');
// const dark=()=>r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
// const label=()=>{b.textContent=dark()?'Light':'Dark';b.setAttribute('aria-label','Switch to '+b.textContent.toLowerCase()+' theme')};
// try{const s=localStorage.getItem('theme');if(s)r.dataset.theme=s}catch(e){}
// b.onclick=()=>{r.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}label()};label()})();




// v0.02
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement,body=document.body;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const defaults={mode:'auto',accent:'violet',motion:!reduced,glow:true,size:100};
let S={...defaults};
try{Object.assign(S,JSON.parse(localStorage.getItem('portfolio-settings')||'{}'))}catch(e){}

/* settings */
function apply(){
  root.dataset.mode=S.mode;root.dataset.accent=S.accent;
  root.style.fontSize=S.size+'%';
  body.classList.toggle('calm',!S.motion);
  $('#glow').style.opacity=S.glow?'':'0';
  $$('[data-key]').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S[g.dataset.key])));
  $('#optMotion').checked=S.motion;$('#optGlow').checked=S.glow;$('#optSize').value=S.size;
  if(window.redrawMaze)window.redrawMaze();
  try{localStorage.setItem('portfolio-settings',JSON.stringify(S))}catch(e){}
}
$$('[data-key]').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(b){S[g.dataset.key]=b.dataset.v;apply()}});
$('#optMotion').onchange=e=>{S.motion=e.target.checked;apply()};
$('#optGlow').onchange=e=>{S.glow=e.target.checked;apply()};
$('#optSize').oninput=e=>{S.size=+e.target.value;apply()};
$('#reset').onclick=()=>{S={...defaults};apply()};

/* menu + settings panels */
const menu=$('#menu'),mb=$('#menuBtn'),set=$('#set'),sb=$('#setBtn'),scrim=$('#scrim');
function toggleMenu(o){menu.classList.toggle('open',o);menu.inert=!o;mb.classList.toggle('x',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu');body.style.overflow=o?'hidden':''}
function toggleSet(o){set.classList.toggle('open',o);set.inert=!o;scrim.classList.toggle('on',o);sb.setAttribute('aria-expanded',o);if(o)$('#setX').focus()}
mb.onclick=()=>{toggleSet(false);toggleMenu(!menu.classList.contains('open'))};
sb.onclick=()=>{toggleMenu(false);toggleSet(true)};
$('#setX').onclick=scrim.onclick=()=>{toggleSet(false);sb.focus()};
menu.onclick=e=>{if(e.target.closest('a'))toggleMenu(false)};
addEventListener('keydown',e=>{if(e.key==='Escape'){toggleMenu(false);toggleSet(false)}});

/* scroll progress, reveal, active link */
addEventListener('scroll',()=>$('#bar').style.width=100*scrollY/Math.max(1,body.scrollHeight-innerHeight)+'%',{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
const secObs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('#menu a').forEach(a=>a.classList.toggle('cur',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section[id],footer[id]').forEach(s=>secObs.observe(s));

/* cursor glow + card tilt */
if(matchMedia('(hover:hover)').matches){
  addEventListener('pointermove',e=>{const g=$('#glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'},{passive:true});
  $$('.p').forEach(c=>{
    c.addEventListener('pointermove',v=>{if(body.classList.contains('calm'))return;const r=c.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateY(-4px)`});
    c.addEventListener('pointerleave',()=>c.style.transform='');
  });
}

/* typing roles */
const words=['AI student','Problem solver','Compiler builder','Web developer'];let wi=0,n=0,d=1;
(function type(){
  if(body.classList.contains('calm')){$('#type').textContent=words[0];return setTimeout(type,800)}
  n+=d;$('#type').textContent=words[wi].slice(0,n);let ms=d>0?90:40;
  if(n===words[wi].length){d=-1;ms=1400}else if(!n){d=1;wi=(wi+1)%words.length}
  setTimeout(type,ms)})();

/* maze */
(()=>{const c=$('#play'),g=c.getContext('2d'),N=15,S2=600/(N+1);let open,order,path,t;
const css=v=>getComputedStyle(root).getPropertyValue(v).trim();
function make(){open=new Set([0]);const st=[0];
const nb=(i,d)=>{const x=i%N,y=i/N|0;return [[x+d,y],[x-d,y],[x,y+d],[x,y-d]].filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N).map(([a,b])=>b*N+a)};
while(st.length){const i=st.at(-1),m=nb(i,2).filter(j=>!open.has(j));if(!m.length){st.pop();continue}const j=m[Math.random()*m.length|0];open.add(j);open.add((i+j)/2);st.push(j)}
const prev=new Map([[0,null]]);order=[0];
for(let k=0;k<order.length;k++)for(const j of nb(order[k],1))if(open.has(j)&&!prev.has(j)){prev.set(j,order[k]);order.push(j)}
path=[];for(let i=N*N-1;i!=null;i=prev.get(i))path.unshift(i);t=0}
const box=(i,col,a)=>{g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.roundRect((i%N+.5)*S2+2,((i/N|0)+.5)*S2+2,S2-4,S2-4,6);g.fill()};
function draw(){g.clearRect(0,0,600,600);const a=css('--a'),ink=css('--ink'),hot=css('--hot');
for(let i=0;i<N*N;i++)if(!open.has(i))box(i,ink,.14);
order.slice(0,t).forEach(i=>box(i,a,.35));
path.slice(0,Math.max(0,t-order.length)).forEach(i=>box(i,hot,1))}
const calm=()=>body.classList.contains('calm');
window.redrawMaze=()=>{if(order&&calm()){t=999;draw()}};
$('#new').onclick=()=>{make();if(calm()){t=999;draw()}};
make();setInterval(()=>{if(calm()){if(t<999){t=999;draw()}return}if(t>=999)make();if(++t>order.length+path.length+30)make();draw()},45)})();

apply();
