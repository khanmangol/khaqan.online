

(function(){
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const INK='#0B1B3F',ROYAL='#1F3F8F',CORAL='#FF4B3A',MIST='#DDE3EE',CX=500,CY=280,rad=d=>d*Math.PI/180,f=n=>n.toFixed(1),cl=x=>Math.max(0,Math.min(1,x)),REV=.5,DW=1.7;
const IC={
search:'<circle cx="10" cy="10" r="6.5"/><line x1="15" y1="15" x2="21" y2="21"/>',
layers:'<polygon points="12,3 21,8 12,13 3,8"/><polyline points="3,12.5 12,17.5 21,12.5"/><polyline points="3,17 12,22 21,17"/>',
people:'<circle cx="12" cy="8" r="3.2"/><path d="M5.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="4.3" cy="10" r="2"/><circle cx="19.7" cy="10" r="2"/><path d="M1 17.5c0-2 1.3-3.4 3.2-3.7M23 17.5c0-2-1.3-3.4-3.2-3.7"/>',
gear:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.2 2.2M16.9 16.9l2.2 2.2M4.9 19.1l2.2-2.2M16.9 7.1l2.2-2.2"/>',
nodes:'<circle cx="5" cy="5" r="2.3"/><circle cx="19" cy="5" r="2.3"/><circle cx="5" cy="19" r="2.3"/><circle cx="19" cy="19" r="2.3"/><circle cx="12" cy="12" r="2.3"/><path d="M6.7 6.7l3.6 3.6M17.3 6.7l-3.6 3.6M6.7 17.3l3.6-3.6M17.3 17.3l-3.6-3.6"/>',
bulb:'<path d="M9.3 17.5h5.4M10.3 20.8h3.4M12 3a6 6 0 0 0-3.6 10.8c.6.5.9 1.2.9 2v.2h5.4v-.2c0-.8.3-1.5.9-2A6 6 0 0 0 12 3z"/>',
chart:'<path d="M2 21h20M4 21v-5h3v5M10.5 21v-8h3v8M17 21v-11h3v11"/><polyline points="3,10 9,6 13,8 20,3"/><polyline points="16.5,3 20,3 20,6.5"/>',
target:'<circle cx="11" cy="13" r="8.5"/><circle cx="11" cy="13" r="4.6"/><path d="M11 13L21 3M17.5 3H21v3.5"/>',
flask:'<path d="M8.5 3h7M10 3v6l-5.5 9.5a1.5 1.5 0 0 0 1.3 2.5h12.4a1.5 1.5 0 0 0 1.3-2.5L14 9V3M7.3 15h9.4"/>',
refresh:'<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9"/><polyline points="18.6,3 18.6,7.3 14.3,7.3"/><polyline points="5.4,21 5.4,16.7 9.7,16.7"/>',
check:'<circle cx="12" cy="12" r="9"/><polyline points="7.5,12.4 10.8,15.6 16.6,9"/>'};
const D={
asi2:{core:'ASI<sup>2</sup>',L:[['r',216,180,'people','EHS','Engaged Human Sensors: data gathered ethically, from people who take part.'],['',784,180,'nodes','PIPO','Patterns, Insights, Predictions, Outcomes: the value found in that data.'],['',742,2,'flask','HIVE','Hyper Iterative Value Experimentation: the proof of concept, across both.'],['r',262,440,'gear','Platform','The data, AI and infrastructure that run the methods.']]},
platform:{core:'Middleware',coreSize:27,L:[['c',500,0,'people','Front end','What clients and users see.'],['r',332,84,'bulb','Artificial intelligence','Computer vision, language processing, prediction engines and process automation.'],['r',332,304,'chart','Data science core','Statistics, predictive analytics, visualisation, segmentation, simulation and decision support.'],['c',500,398,'layers','Central data core','One shared base of data.'],['',668,304,'nodes','Regional databases','Data held where it belongs.'],['',674,66,'gear','Development and operations','Building, releasing and running the system.'],['c',500,500,'refresh','Infrastructure backbone','What everything stands on.']]},
ehs:{L:[['c',240,398,'people','Engage','Offer something people value, built around their interests.'],['c',492,398,'check','Consent','People choose what they share.'],['c',744,398,'refresh','Exchange','Data flows in at scale, and value flows back to people.']]},
pipo:{core:'PIPO',coreSize:38,L:[['r',258,84,'nodes','Patterns','AI helps identify the patterns inside large amounts of data.'],['',742,84,'bulb','Insights','Patterns become insights that can be acted on.'],['',742,346,'chart','Predictions','Insights become scenarios of what could happen.'],['r',258,346,'target','Outcomes','Predictions lead to outcomes, which feed the next cycle.']]},
hive:{core:'HIVE',coreSize:36,L:[['',690,30,'bulb','Ideation','Identify the challenge and the idea.'],['',742,226,'search','Hypothesis','State it so that it can be tested.'],['',690,424,'gear','Prototyping','Build quickly and adapt.'],['r',310,424,'check','Validation','Judge the prototype against set criteria.'],['r',258,226,'chart','Analysis and learning','Use the findings to improve it.'],['r',310,30,'refresh','Implementation and iteration','Put it to work and keep improving.']]}};

const ring=(n,start,F,hub)=>{const R=196,r=134,m=(R+r)/2,sp=360/n,P=(q,d)=>f(CX+q*Math.cos(rad(d)))+','+f(CY+q*Math.sin(rad(d)));let h='';
  for(let i=0;i<n;i++){const a0=start+i*sp+4,a1=a0+sp-8,d=9,c=rad((a0+a1)/2),big=a1-d-a0>180?1:0;
    h+=`<g class="am-part" data-k="${i}"><path fill="${F[i%F.length][0]}" d="M${P(R,a0)} A${R},${R} 0 ${big} 1 ${P(R,a1-d)} L${P(m,a1+3)} L${P(r,a1-d)} A${r},${r} 0 ${big} 0 ${P(r,a0)} L${P(m,a0+d+3)} Z"/><text class="am-num" font-size="34" style="fill:${F[i%F.length][1]}" x="${f(CX+m*Math.cos(c))}" y="${f(CY+m*Math.sin(c)+11)}">${i+1}</text></g>`}
  return h+hub};
const DISC=`<circle class="am-hub" cx="500" cy="280" r="88" fill="${CORAL}"/>`,A=[INK,'#fff'],B=[ROYAL,'#fff'];
const SVG={
asi2(){const g=(k,fill,ink,r,R,a0,a1,name,q,am,size)=>{const P=(q,d)=>f(CX+q*Math.cos(rad(d)))+','+f(CY+q*Math.sin(rad(d)));return `<g class="am-part" data-k="${k}"><path fill="${fill}" d="M${P(R,a0)} A${R},${R} 0 0 1 ${P(R,a1)} L${P(r,a1)} A${r},${r} 0 0 0 ${P(r,a0)} Z"/><text class="am-num" font-size="${size}" style="fill:${ink}" x="${f(CX+q*Math.cos(rad(am)))}" y="${f(CY+q*Math.sin(rad(am))+size*.34)}">${name}</text></g>`};
  return g(0,ROYAL,'#fff',108,206,181,269,'EHS',157,225,34)+g(1,ROYAL,'#fff',108,206,271,359,'PIPO',157,315,34)+g(2,INK,'#fff',214,266,181,359,'HIVE',240,270,34)+g(3,MIST,INK,108,266,3,177,'Platform',188,90,38)+`<circle class="am-hub" cx="500" cy="280" r="94" fill="${CORAL}"/>`},
platform(){const l=(k,x1,y1,x2,y2)=>`<g class="am-part" data-k="${k}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ROYAL}" stroke-width="5" stroke-linecap="round"/><circle cx="${x1}" cy="${y1}" r="8" fill="${ROYAL}"/><circle cx="${x2}" cy="${y2}" r="8" fill="${ROYAL}"/></g>`;
  return l(0,500,100,500,142)+l(1,352,150,412,190)+l(2,352,340,412,298)+l(3,500,346,500,386)+l(4,648,340,588,298)+l(5,648,150,588,190)+l(6,500,466,500,488)+`<circle class="am-hub" cx="500" cy="244" r="88" fill="${CORAL}"/>`},
pipo:()=>ring(4,180,[A,B],DISC),
hive(){let hx='';for(let k=0;k<6;k++)hx+=f(CX+88*Math.cos(rad(k*60)))+','+f(CY+88*Math.sin(rad(k*60)))+' ';return ring(6,-90,[A,B],`<polygon class="am-hub" points="${hx}" fill="${CORAL}"/>`)},
ehs(){const F=[[MIST,INK],[ROYAL,'#fff'],[CORAL,INK]],hh=x=>130-(x-120)*90/744;let h='<g class="am-src">';
  for(let j=0;j<7;j++)h+=`<rect width="9" height="9" fill="${INK}" opacity="0"/>`;h+='</g>';
  for(let i=0;i<3;i++){const x0=120+i*252,x1=x0+240;
    h+=`<g class="am-part" data-k="${i}"><polygon fill="${F[i][0]}" points="${x0},${f(250-hh(x0))} ${x1},${f(250-hh(x1))} ${x1},${f(250+hh(x1))} ${x0},${f(250+hh(x0))}"/><text class="am-num" font-size="56" style="fill:${F[i][1]}" x="${x0+120}" y="269">${i+1}</text></g>`}
  return h}};
const figs=[];
function make(el,key,steps){const d=D[key];let h=`<div class="am-sw"><div class="am-stage am-${key}${d.core?' am-ring':''}"><svg viewBox="0 0 1000 560" aria-hidden="true">${SVG[key]()}</svg>`;
  d.L.forEach((l,k)=>{h+=`<div class="am-lab ${l[0]}" data-k="${k}" style="left:${l[1]}px;top:${l[2]}px"><div class="n"><svg viewBox="0 0 24 24">${IC[l[3]]}</svg>${l[4]}</div><p>${l[5]}</p></div>`});
  if(d.core)h+=`<div class="am-core"${d.coreSize?` style="font-size:${d.coreSize}px"`:''}>${d.core}</div>`;
  h+='</div></div>';
  if(steps){h+='<ol class="am-steps">';d.L.forEach((l,k)=>{h+=`<li data-k="${k}"><b><i>0${k+1}</i>${l[4]}</b><span>${l[5]}</span></li>`});h+='</ol>'}
  el.innerHTML=h;const q=s=>el.querySelector(s),g={el,key,n:d.L.length,steps:!!steps,t0:performance.now(),vis:false,stage:q('.am-stage'),sw:q('.am-sw'),parts:[...el.querySelectorAll('[data-k]')],src:[...el.querySelectorAll('.am-src rect')]};
  if(reduce)el.classList.add('am-still');size(g);return g}
function size(g){const w=g.sw.clientWidth;if(!w)return;const s=w/1000;g.el.style.setProperty('--am-s',s.toFixed(4));g.el.classList.toggle('am-compact',g.steps||s<.72)}
function draw(g,now){const el=(now-g.t0)/1000,ns=g.n;let first=el<ns*REV,act,prog;
  if(reduce){first=false;act=-1;prog=1}else if(first){act=Math.floor(el/REV);prog=el/(ns*REV)}else{const c=(el-ns*REV)/DW;act=Math.floor(c)%ns;prog=(c%ns)/ns}
  g.parts.forEach(x=>{const k=+x.dataset.k;x.classList.toggle('act',k===act);x.classList.toggle('hid',first&&k>act)});
  if(g.src.length&&!reduce)g.src.forEach((r,j)=>{const ph=(now/2600+(j*3%7)/7)%1,o=(j-3)*36;r.setAttribute('x',f(14+ph*92));r.setAttribute('y',f(246+o*(1-.12*ph)));r.setAttribute('opacity',f(Math.sin(Math.PI*ph)*.9))})}
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{const g=figs.find(x=>x.el===e.target);if(!g)return;const was=g.vis;g.vis=e.isIntersecting;if(g.vis&&!was){size(g);g.t0=performance.now();g.stage.classList.add('am-in');if(reduce)draw(g,g.t0)}if(!g.vis)g.stage.classList.remove('am-in')}),{threshold:.2}):null;
function add(el,key,steps){const i=figs.findIndex(x=>x.el===el),g=make(el,key,steps);if(i>=0){g.vis=figs[i].vis;figs[i]=g;if(g.vis)requestAnimationFrame(()=>g.stage.classList.add('am-in'))}else{figs.push(g);if(io)io.observe(el);else{g.vis=true;g.stage.classList.add('am-in')}}return g}
document.querySelectorAll('[data-am]').forEach(el=>add(el,el.dataset.am,el.hasAttribute('data-am-steps')));
addEventListener('resize',()=>figs.forEach(size));

const pin=document.getElementById('am-pin');let flipSync=null;
if(pin){const cards=[...pin.querySelectorAll('.am-card')],dots=[...pin.querySelectorAll('.am-dots button')],mq=matchMedia('(max-width:900px)');let cur=-1;
  const set=i=>{if(i===cur)return;cur=i;cards.forEach((c,k)=>{c.classList.toggle('on',k===i);c.classList.toggle('past',k<i)});dots.forEach((d,k)=>{d.classList.toggle('on',k===i);d.setAttribute('aria-pressed',k===i)});
    const g=figs.find(x=>x.el===cards[i].querySelector('.am-fig'));if(g){size(g);g.t0=performance.now();g.stage.classList.remove('am-in');requestAnimationFrame(()=>g.stage.classList.add('am-in'));if(reduce)draw(g,g.t0)}};
  flipSync=()=>{if(mq.matches){if(cur!==-2){cur=-2;cards.forEach(c=>c.classList.remove('on','past'))}return}const r=pin.getBoundingClientRect(),span=r.height-innerHeight,p=span>0?cl(-r.top/span):0;set(Math.min(cards.length-1,Math.floor(p*cards.length*.999)))};
  dots.forEach((d,i)=>d.addEventListener('click',()=>{const span=pin.offsetHeight-innerHeight,top=pin.getBoundingClientRect().top+scrollY;scrollTo({top:top+span*((i+.5)/cards.length),behavior:reduce?'auto':'smooth'})}));
  flipSync();if(reduce){addEventListener('scroll',flipSync,{passive:true});addEventListener('resize',flipSync)}}
if(!reduce){const loop=now=>{if(flipSync)flipSync();figs.forEach(g=>{if(g.vis)draw(g,now)});requestAnimationFrame(loop)};requestAnimationFrame(loop)}
else figs.forEach(g=>draw(g,performance.now()));
})();
