// The header and server-rendered chapters work independently of WebGL.
const loader=document.querySelector('#site-loader');
const counter=loader.querySelector('.load-counter');
const cells=[...counter.querySelectorAll('.load-cell')];
const dock=document.querySelector('#dock-return');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let target=.01,shown=.01,app,frame,last=performance.now(),done=loader.hidden;
let visibleValue=1;
function roll(value){
 if(value===visibleValue)return;
 const old=String(visibleValue).padStart(3,'0'),next=String(value).padStart(3,'0');visibleValue=value;
 cells[0].classList.toggle('is-visible',value===100);
 cells.forEach((cell,i)=>{
  if(old[i]===next[i])return;
  const drum=cell.querySelector('.load-drum');
  drum.replaceChildren(...[old[i],next[i]].map(d=>{const span=document.createElement('span');span.textContent=d;return span;}));
  drum.getAnimations().forEach(a=>a.cancel());
  drum.animate([{transform:'translateY(0)'},{transform:'translateY(-1em)'}],{duration:reduced.matches?0:150,delay:reduced.matches?0:(2-i)*10,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
 });
}
function paint(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 shown=reduced.matches?target:shown+(target-shown)*(1-Math.exp(-dt*19));
 const value=Math.floor(shown*100);
 loader.dataset.progress=value;
 counter.setAttribute('aria-valuenow',value);
 roll(value>=76?76:value>=48?48:value>=24?24:1);
 app?.setLoadingProgress(shown);
 if(app){
  const anchor=app.loadingAnchor(),size=parseFloat(getComputedStyle(counter).fontSize),theta=reduced.matches?Math.PI:shown*Math.PI;
  const margin=size*.65,w=counter.offsetWidth/2;
  const x=anchor.x-Math.sin(theta)*(anchor.rx+w+margin);
  const y=anchor.y+Math.cos(theta)*(anchor.ry+size*.8);
  counter.style.left=`${Math.max(18+w,Math.min(innerWidth-18-w,x))}px`;
  counter.style.top=`${Math.max(90,Math.min(innerHeight-size*.65-15,y))}px`;
 }
 frame=requestAnimationFrame(paint);
}

function finish(skip=false){
 cancelAnimationFrame(frame);
 done=true;
 document.body.classList.remove('is-loading');
 if(app){
  app.revealExperience(skip);
  dock.disabled=false;
 }
 loader.dataset.state='ready';
 loader.dataset.progress=100;
 counter.setAttribute('aria-valuenow',100);
 if(skip||reduced.matches)loader.hidden=true;
 else{
  roll(100);
  loader.classList.add('is-finished');
  // Only the overlay fades. Scrolling and the gallery are already live.
  setTimeout(()=>{loader.hidden=true;},400);
 }
}

function jump(){
 if(!done&&location.hash&&location.hash!=='#top')finish(true);
}
window.addEventListener('hashchange',jump);
jump();
if(!done)frame=requestAnimationFrame(paint);

// The HTML has already requested every photo. Decode them in parallel, without
// letting an unavailable photo or a web font block the scene or the links.
const photos=[...document.querySelectorAll('link[as="image"][fetchpriority="low"]')];
const total=photos.length+4;
let ready=0;
function mark(){
 ready++;
 target=.01+.97*ready/total;
}
for(const link of photos){
 const img=new Image();
 img.fetchPriority='low';
 img.decoding='async';
 img.src=link.href;
 img.decode().then(mark,mark);
}

// A stalled request must not trap readers on the counter.
const fallback=setTimeout(()=>{
 if(done)return;
 if(!app)document.body.classList.add('static-site');
 finish(true);
},10000);
try{
 app=await import('./app.js?v=early-1');
 document.body.classList.remove('static-site');
 mark();
 if(done)finish(true);
 else{
  // All five covers are in flight. Only the visible pair and renderer need
  // to be ready before the visitor can use the opening gallery.
  const visible=app.covers.slice(0,2).map(cover=>cover.then(mark));
  await Promise.all([...visible,app.prepareScene().then(mark)]);
  if(!done)finish();
 }
}catch(error){
 console.warn('Using the static homepage.',error);
 finish(true);
 document.body.classList.add('static-site');
 dock.disabled=true;
}finally{
 clearTimeout(fallback);
 window.removeEventListener('hashchange',jump);
}
