(()=>{
const{EMAIL,PROJECTS}=window.SITE;
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#yr').textContent=new Date().getFullYear();
const mt=$('.mt');mt.innerHTML+=mt.innerHTML;mt.innerHTML+=mt.innerHTML;
setTimeout(()=>$('.ttl')?.remove(),2600);
addEventListener('pointermove',e=>{const c=e.target.closest?.('.card,.sc');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}});
const pg=$('.prog');addEventListener('scroll',()=>{pg.style.transform='scaleX('+Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight||1))+')'},{passive:true});
$('#grid').innerHTML=PROJECTS.map((p,i)=>`<article class="card rv${p.link?' lk':''}"><div class="th">${p.thumb?`<img src="${p.thumb}" alt="${p.title} thumbnail" loading="lazy">`:`<div class="ph"><b>0${i+1}</b></div>`}<span class="tag">${p.plat||'Coming soon'}</span></div><div class="cb"><small>${p.cat}</small><h3>${p.title}</h3><p>${p.desc}</p>${p.link?`<a class="btn" href="${p.link}" target="_blank" rel="noopener noreferrer">Watch project</a>`:`<span class="btn g off" aria-disabled="true">Coming soon</span>`}</div></article>`).join('');
/* --- asset discovery: relative paths only, so it works on github.io/<repo>/ --- */
const IMG=/\.(avif|webp|png|jpe?g|gif|svg|ico)$/i,slug=f=>f.split('/').pop().replace(/\.[^.]+$/,'').toLowerCase().replace(/[\s_]+/g,'-');
const probe=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(u);i.onerror=()=>r('');i.src=u});
const files=fetch('assets.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).catch(()=>[]);
async function find(name,exts=['jpg','png','webp','jpeg']){
const l=(await files).filter(f=>IMG.test(f.p)&&slug(f.p)===name).sort((x,y)=>y.t-x.t)[0];
if(l)return encodeURI(l.p)+'?v='+l.t;
for(const d of ['','assets/'])for(const e of exts){const u=d+name+'.'+e;if(await probe(u))return u}
return''}
PROJECTS.forEach(async(p,i)=>{if(p.thumb)return;const u=await find('project-'+(i+1)),th=document.querySelectorAll('#grid .th')[i];if(!u||!th)return;const im=new Image();im.alt=p.title+' thumbnail';im.loading='lazy';im.decoding='async';im.onload=()=>{th.querySelector('.ph')?.remove();th.prepend(im)};im.src=u});
find('avatar',[]).then(u=>{const a=$('.av img');if(u&&a&&!u.startsWith('avatar.jpg'))a.src=u});
find('favicon',['png','svg','ico','webp']).then(u=>{if(u){const l=$('#fav');l.removeAttribute('type');l.href=u}});
if(EMAIL){$('#em').innerHTML=`<a href="mailto:${EMAIL}">${EMAIL}</a>`;const s=$('#start');s.href='mailto:'+EMAIL;s.removeAttribute('target')}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv,.hd,.sig').forEach(el=>io.observe(el));
const b=$('.burger'),tg=o=>{document.body.classList.toggle('menu',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>tg(!document.body.classList.contains('menu'));
document.querySelectorAll('#menu a').forEach(a=>a.onclick=()=>tg(false));
if(window.gsap&&!RM){
gsap.registerPlugin(ScrollTrigger);
gsap.timeline({delay:1.5,defaults:{ease:'power3.out'}}).from('.bgword',{yPercent:-12,opacity:0,duration:1.4}).from('.av',{opacity:0,scale:1.06,duration:1.6},.2).from('.hero-in>*',{y:34,opacity:0,stagger:.12,duration:1},.5).from('.nav',{opacity:0,duration:.9,clearProps:'all'},.6);
const st={trigger:'.hero',start:'top top',end:'bottom top',scrub:true};
gsap.to('.bgword',{yPercent:-14,ease:'none',scrollTrigger:st});gsap.to('.av',{yPercent:8,ease:'none',scrollTrigger:st});
if(matchMedia('(pointer:fine)').matches){const a=gsap.quickTo('.av','x',{duration:1,ease:'power3'}),w=gsap.quickTo('.bgword','x',{duration:1.4,ease:'power3'});addEventListener('mousemove',e=>{const k=e.clientX/innerWidth-.5;a(k*-22);w(k*18)})}
}
if(matchMedia('(pointer:fine)').matches&&!RM){
const c=document.createElement('canvas');c.className='trail';c.setAttribute('aria-hidden','true');document.body.append(c);
const x=c.getContext('2d'),dp=Math.min(devicePixelRatio||1,2);let P=[],W,H,lx=0,ly=0;
const rs=()=>{W=innerWidth;H=innerHeight;c.width=W*dp;c.height=H*dp;x.setTransform(dp,0,0,dp,0,0)};rs();addEventListener('resize',rs);
addEventListener('pointermove',e=>{if(Math.hypot(e.clientX-lx,e.clientY-ly)>14){lx=e.clientX;ly=e.clientY;P.push({x:lx,y:ly,vx:(Math.random()-.5)*1.2,vy:(Math.random()-.5)*1.2,r:Math.random()*6.28,s:5+Math.random()*8,l:1,c:['#e50924','#ff3b52','#ffffff','#8f0716'][Math.random()*4|0]})}});
(function f(){x.clearRect(0,0,W,H);P=P.filter(p=>p.l>0);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.r+=.04;p.l-=.022;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.globalAlpha=p.l;x.fillStyle=p.c;x.beginPath();x.moveTo(0,-p.s);x.lineTo(p.s*.87,p.s*.5);x.lineTo(-p.s*.87,p.s*.5);x.closePath();x.fill();x.restore()}requestAnimationFrame(f)})();
}
})();