(()=>{const c=document.getElementById('play'),g=c.getContext('2d'),N=15,S=600/(N+1);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let open,order,path,t;
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
function make(){open=new Set([0]);const st=[0];
const nb=(i,d)=>{const x=i%N,y=i/N|0;return [[x+d,y],[x-d,y],[x,y+d],[x,y-d]].filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N).map(([a,b])=>b*N+a)};
while(st.length){const i=st.at(-1),n=nb(i,2).filter(j=>!open.has(j));if(!n.length){st.pop();continue}const j=n[Math.random()*n.length|0];open.add(j);open.add((i+j)/2);st.push(j)}
const prev=new Map([[0,null]]);order=[0];
for(let k=0;k<order.length;k++)for(const j of nb(order[k],1))if(open.has(j)&&!prev.has(j)){prev.set(j,order[k]);order.push(j)}
path=[];for(let i=N*N-1;i!=null;i=prev.get(i))path.unshift(i);t=0}
const box=(i,col,a)=>{g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.rect((i%N+.5)*S+2,((i/N|0)+.5)*S+2,S-4,S-4);g.fill()};
function draw(){g.clearRect(0,0,600,600);const a=css('--a'),ink=css('--ink'),hot=css('--hot');
for(let i=0;i<N*N;i++)if(!open.has(i))box(i,ink,.14);
order.slice(0,t).forEach(i=>box(i,a,.32));
path.slice(0,Math.max(0,t-order.length)).forEach(i=>box(i,hot,1))}
document.getElementById('new').onclick=()=>{make();if(still){t=999;draw()}};make();if(still){t=999;draw()}else setInterval(()=>{if(++t>order.length+path.length+30)make();draw()},45)})();
(()=>{const still=matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>document.querySelector(s),pages=[...document.querySelectorAll('.page')];
document.querySelectorAll('.p,footer>*').forEach((e,i)=>{e.classList.add('in');e.style.setProperty('--i',i%6+1)});
let first=1,timer;
function show(){const id=pages.some(p=>'#'+p.id===location.hash)?location.hash.slice(1):'home';
const swap=()=>{pages.forEach(p=>p.classList.toggle('on',p.id===id));document.querySelectorAll('nav div a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo({top:0,behavior:'instant'})};
clearTimeout(timer);if(first||still){swap();first=0;return}
const w=$('#wipe');w.classList.remove('go');void w.offsetWidth;w.classList.add('go');timer=setTimeout(swap,400)}
addEventListener('hashchange',show);show();
addEventListener('scroll',()=>$('#bar').style.width=100*scrollY/Math.max(1,document.body.scrollHeight-innerHeight)+'%',{passive:true});
const words=['AI student','Problem solver','Compiler builder','Web developer'];let w=0,n=0,d=1;
if(still)$('#type').textContent=words[0];else(function type(){n+=d;$('#type').textContent=words[w].slice(0,n);let ms=d>0?90:40;
if(n===words[w].length){d=-1;ms=1400}else if(!n){d=1;w=(w+1)%words.length}setTimeout(type,ms)})();
if(!still&&matchMedia('(hover:hover)').matches)document.querySelectorAll('.p,.btn').forEach(e=>{
e.onpointermove=v=>{const r=e.getBoundingClientRect(),x=(v.clientX-r.left)/r.width-.5,y=(v.clientY-r.top)/r.height-.5;
e.style.transform=e.matches('.btn')?`translate(${x*12}px,${y*10}px)`:`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) scale(1.02)`};
e.onpointerleave=()=>e.style.transform=''})})();
(()=>{const r=document.documentElement,b=document.getElementById('mode');
const dark=()=>r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
const label=()=>{b.textContent=dark()?'Light':'Dark';b.setAttribute('aria-label','Switch to '+b.textContent.toLowerCase()+' theme')};
try{const s=localStorage.getItem('theme');if(s)r.dataset.theme=s}catch(e){}
b.onclick=()=>{r.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('theme',r.dataset.theme)}catch(e){}label()};label()})();
