{
const root=document.documentElement;root.classList.add('js');
const $=(q,e=document)=>[...e.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)');
const bar=$('.bar')[0],menu=$('#menu')[0],burger=$('.burger')[0],pages=$('.page');


const panel=$('[data-panel]')[0],view=$('.view',panel)[0],ul=$('ul',panel)[0],lis=$('li',ul),shots=$('img',view);
const hero=$('.turn')[0];
const scroll=()=>{
  const y=scrollY;bar.classList.toggle('scrolled',y>60&&menu.hidden);
  const on=$('.page.on')[0];
  if(on?.id==='home'){
    if(!still.matches)hero.style.setProperty('--turn',Math.min(y,innerHeight*1.2)/innerHeight*38+'deg');
    const b=panel.getBoundingClientRect(),top=0,run=b.height-innerHeight-top,q=Math.max(0,Math.min(1,-(b.top+top)/run)),k=q*(lis.length-.02),a=Math.min(lis.length-1,Math.floor(k));
    const step=Math.max(0,Math.min(1,(k-a-.72)/.28)),to=lis[a+1]||lis[a];
    ul.style.transform=`translateY(${-(lis[a].offsetTop+(to.offsetTop-lis[a].offsetTop)*(still.matches?0:step)-lis[0].offsetTop)}px)`;
    lis.forEach((l,i)=>{l.classList.toggle('now',i===a);l.classList.toggle('past',i<a)});
    shots.forEach((s,i)=>s.classList.toggle('now',i===a));
  }
  let dark=!menu.hidden;
  if(!dark)for(const e of $('.page.on .open,.page.on .view,.page.on .field,.page.on .dawn,.dusk,.endk')){
    const b=e.getBoundingClientRect(),m=34;if(b.top>m||b.bottom<=m)continue;
    let k=(m-b.top)/b.height,s=e.classList;if(s.contains('dawn'))k=1-k;
    if(s.contains('field'))dark=(k>.09||e.previousElementSibling?.classList.contains('open'))&&k<.92;else if(s.contains('dawn')||s.contains('dusk'))dark=k>.5;else dark=true;
    break}
  bar.classList.toggle('on-night',dark);
  if(matchMedia('(hover:none)').matches)$('.page.on .big li').forEach(l=>{const b=l.getBoundingClientRect(),m=innerHeight*.5;l.classList.toggle('lit',b.top<=m&&b.bottom>m)});
};
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',()=>{scroll()});


const setMenu=o=>{menu.hidden=!o;burger.setAttribute('aria-expanded',o);burger.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':'';scroll()};
burger.onclick=()=>setMenu(menu.hidden);addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);burger.focus()}});
$('a',menu).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
matchMedia('(min-width:1001px)').addEventListener('change',e=>e.matches&&setMenu(false));


scroll();
}
