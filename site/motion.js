// Scroll choreography shares one clock with the disc scene.
const $ = s => document.querySelector(s);
const clamp = (v,a=0,b=1) => Math.max(a,Math.min(b,v));
const ease = v => {v=clamp(v);return v*v*(3-2*v);};
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
import {works, coverMarkup} from './works.js?v=twins-20261204';
import {initializeTimeline} from './timeline.js?v=compact-20260922';
export function initializeMotion(reader){
 const timelineFrame=initializeTimeline();
 // A long editorial sentence emerges word by word, retaining natural line breaks.
 const about=$('#about .lead');about.classList.add('word-reveal');
 about.innerHTML=about.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');
 $('#about .chapter-content').insertAdjacentHTML('beforeend','<figure class="campus-photo"><img src="./assets/memorial-glade.avif" alt="Doe Library and Memorial Glade at UC Berkeley" loading="lazy" width="1440" height="960"><figcaption>Berkeley, California</figcaption></figure>');
 const pubs=$('#publications');
 pubs.querySelector('.section-copy').remove();
 pubs.querySelector('.chapter-content').prepend(Object.assign(document.createElement('div'),{className:'orbit',id:'paper-orbit'}));
 const orbit=$('#paper-orbit');
 orbit.setAttribute('aria-label','Rotating publications and projects. Select a book to explore.');
 orbit.innerHTML=`<div class="orbit-cards">${Array.from({length:works.length*2},(_,i)=>{const p=works[i%works.length];return `<button class="paper-cover ${p.color}" data-work="${p.id}" aria-haspopup="dialog" aria-label="Explore ${p.title} — ${p.type}" ${i>=works.length?'aria-hidden="true" tabindex="-1"':''}>${coverMarkup(p)}</button>`;}).join('')}</div><div class="orbit-caption"><h2 id="title-publications">Publications & Projects</h2><p>Papers, ideas & tools</p></div>`;
 const selected = works.filter(p=>['kdd-digital-twins','adolescent-twins-paper','hero-evaluation','congestion-pricing','nova'].includes(p.id));
 pubs.querySelector('.chapter-content').insertAdjacentHTML('beforeend',`<div class="selected-work"><div class="selected-work-heading"><h3>Selected work</h3><a href="https://scholar.google.com/citations?user=uGJCTdgAAAAJ" target="_blank" rel="noopener">Google Scholar ↗</a></div>${selected.map(p=>`<article class="work-row"><div class="work-row-meta"><span>${p.year==='PROJECT'?'PROJECT':p.year}</span><span class="work-badge ${p.status==='Oral'?'oral':''}">${p.status}</span></div><div><h4><a href="${p.links[0].url}"${p.links[0].url.startsWith('http')?' target="_blank" rel="noopener"':''}>${p.title}</a></h4><p>${p.id==='kdd-digital-twins'?'Conference paper · ':p.id==='adolescent-twins-paper'?'Journal manuscript · ':''}${p.venue}</p></div><a class="work-row-link" href="${p.links[0].url}"${p.links[0].url.startsWith('http')?' target="_blank" rel="noopener"':''} aria-label="${p.links[0].label}: ${p.title}">↗</a></article>`).join('')}</div>`);
 const oldTitle=pubs.querySelector('.chapter-content > h2');if(oldTitle)oldTitle.remove();
 orbit.addEventListener('click',e=>{const card=e.target.closest('[data-work]');if(card)reader.open(card.dataset.work,card);});
 const contact=$('#contact');
 contact.querySelector('#title-contact').textContent='Let’s connect.';
 contact.querySelector('.chapter-content').classList.add('contact-message');
 contact.querySelector('.chapter-label').remove();
 const stage=document.createElement('div');stage.className='contact-stage';
 const message=contact.querySelector('.contact-message');stage.appendChild(message);contact.appendChild(stage);
 stage.insertAdjacentHTML('afterbegin','<div class="poster-wall" aria-hidden="true"></div><div class="contact-wash" aria-hidden="true"></div><div class="contact-prelude"><span>05 / CONTACT</span><p>Always happy to chat.</p></div>');
 stage.insertAdjacentHTML('beforeend','<footer><span>Olivia Zhang · Berkeley, CA</span><a href="./credits.html" target="_blank" rel="noopener">Photo credits</a><a href="#top" aria-label="Return to the disc gallery">Back to the discs ↑</a></footer>');
 // The wall is made from this portfolio’s own covers, campus views, and moments from the Memory timeline.
 const wall=$('.poster-wall');
 const wallDesigns=[
  ['citrus','Causal inference','The city, in motion.','NYC · Transportation · 2026'],
  ['blue','AI & public health','Human. Digital.','Adolescent digital twins · 2026'],
  ['olive','Open research','Nova','Learn. Question. Discover.'],
  ['coral','Biostatistics','Better questions.','Olivia Zhang · UC Berkeley'],
  ['cream','Mathematics','From ideas to evidence.','Causal inference · Public health'],
  ['cream','AI evaluation','Past labels, sharper answers.','HERO · 2026']
 ];
 const wallPhotos=[['memorial-glade.avif','Memorial Glade'],['nankai-friends.jpg','Nankai · Best friends'],['campanile-clock.avif','The Campanile'],['nankai-graduation-2026.jpg','Commencement · 2026','50% 30%'],['bay-from-tower.avif','The Bay from Berkeley'],['wheeler-hall.avif','Wheeler Hall'],['berkeley-2026.jpg','UC Berkeley · Spring 2025'],['campanile-way.avif','Campanile Way']];
 // Each tile, from the middle of the screen outward, takes the image whose nearest copy is farthest away, so repeats sit well apart.
 const cols=getComputedStyle(wall).gridTemplateColumns.split(' ').length,tiles=30,picks=Array(tiles).fill(null);
 const els=Array.from({length:tiles},()=>wall.appendChild(document.createElement('div')));els.forEach(el=>el.className='wall-poster');
 // Distances to the middle of the screen are taken after the wall's −7° tilt, in screen widths and heights so a tall phone counts its rows.
 const frame=stage.getBoundingClientRect(),box=wall.getBoundingClientRect(),tilt=-7*Math.PI/180,cx=box.left+box.width/2,cy=box.top+box.height/2;
 const centre=els.map(el=>{const r=el.getBoundingClientRect(),x=r.left+r.width/2-cx,y=r.top+r.height/2-cy;return Math.hypot((cx+x*Math.cos(tilt)-y*Math.sin(tilt)-frame.left)/frame.width-.5,(cy+x*Math.sin(tilt)+y*Math.cos(tilt)-frame.top)/frame.height-.5);});
 const order=[...Array(tiles).keys()].sort((a,b)=>centre[a]-centre[b]||a-b);
 const pool=[...wallPhotos,...wallDesigns],gap=(a,b)=>Math.hypot(a%cols-b%cols,(Math.floor(a/cols)-Math.floor(b/cols))*1.33);
 order.forEach(i=>{const near=picks.map((p,j)=>p&&gap(i,j)<1.5?p:null).filter(Boolean),photosNear=near.filter(p=>wallPhotos.includes(p)).length;
  const wantPhoto=photosNear<=near.length/2;
  const score=p=>{const d=Math.min(9,...picks.map((q,j)=>q===p?gap(i,j):9));return d*10+(wallPhotos.includes(p)===wantPhoto?1:0);};
  picks[i]=pool.reduce((best,p)=>score(p)>score(best)?p:best);});
 picks.forEach((p,i)=>{const el=els[i];if(wallPhotos.includes(p)){el.className='wall-poster campus-poster';el.innerHTML=`<img src="./assets/${p[0]}" alt="" loading="lazy"${p[2]?` style="object-position:${p[2]}"`:''}><span>${p[1]}</span>`;}else{el.className=`wall-poster ${p[0]}`;el.innerHTML=`<span class="poster-topic">${p[1]}</span><strong>${p[2]}</strong><span class="poster-note">${p[3]}</span>`;}});

 const revealNodes=[...document.querySelectorAll('#about .body-copy,#about .profile-details,#about .inline-links,#research .entry,#research .lead')];
 revealNodes.forEach(n=>n.classList.add('scroll-reveal'));
 const words=[...about.querySelectorAll('span')],cards=[...orbit.querySelectorAll('.paper-cover')],posters=[...wall.children];
 let phase=-Math.PI/8,hover=false,mouse=null,wallX=0,wallY=0,wallTargetX=0,wallTargetY=0,drag=null;
 const sizes={orbitW:0,orbitH:0,cardW:0,cardH:0};
 const measure=()=>{sizes.orbitW=orbit.clientWidth;sizes.orbitH=orbit.clientHeight;sizes.cardW=cards[0].offsetWidth;sizes.cardH=cards[0].offsetHeight;};new ResizeObserver(measure).observe(orbit);measure();
 document.addEventListener('pointermove',e=>{mouse=e.pointerType==='mouse'?{x:e.clientX,y:e.clientY}:null;},{passive:true});
 document.addEventListener('pointerout',e=>{if(!e.relatedTarget)mouse=null;},{passive:true});window.addEventListener('blur',()=>mouse=null);
 orbit.addEventListener('focusin',e=>{const i=cards.indexOf(e.target);if(i>=0&&e.target.matches(':focus-visible'))phase=-i*Math.PI*2/cards.length;});
 stage.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.target.closest('a,button,.contact-message'))return;drag={x:e.clientX,y:e.clientY,fromX:wallTargetX,fromY:wallTargetY};stage.setPointerCapture(e.pointerId);stage.classList.add('dragging');});
 stage.addEventListener('pointermove',e=>{if(!drag)return;wallTargetX=clamp(drag.fromX+e.clientX-drag.x,-innerWidth*.16,innerWidth*.16);wallTargetY=clamp(drag.fromY+e.clientY-drag.y,-innerHeight*.18,innerHeight*.18);});
 const release=()=>{drag=null;stage.classList.remove('dragging');};stage.addEventListener('pointerup',release);stage.addEventListener('pointercancel',release);
 return function animate(now,dt){
  timelineFrame();
  const vh=innerHeight,view=about.getBoundingClientRect();
  words.forEach((w,i)=>{const p=reduced.matches?1:ease((vh*.85-view.top-i*vh*.012)/(vh*.35));w.style.opacity=.16+.84*p;w.style.transform=`translateY(${(1-p)*12}px)`;});
  const portrait=$('.portrait');const pp=clamp((vh-$('#about').getBoundingClientRect().top)/(vh+$('#about').offsetHeight));portrait.style.transform=reduced.matches?'none':`translateY(${(pp-.5)*-65}px) rotate(${(1-pp)*-3}deg)`;
  revealNodes.forEach(el=>{const r=el.getBoundingClientRect();const p=reduced.matches?1:ease((vh*.94-r.top)/(vh*.32));el.style.opacity=.12+.88*p;el.style.transform=`translate3d(0,${(1-p)*32}px,0)`;});
  const rect=orbit.getBoundingClientRect(),visible=rect.bottom>0&&rect.top<vh;
  const pointed=visible&&mouse?document.elementFromPoint(mouse.x,mouse.y)?.closest('.paper-cover'):null;
  hover=!!pointed&&orbit.contains(pointed)&&Number(pointed.style.opacity)>.6;
  const focus=cards.some(card=>card===document.activeElement&&card.matches(':focus-visible'));
  orbit.dataset.hoveredWork=hover?pointed.dataset.work:'';
  const paused=hover||focus||reduced.matches||reader.isOpen;orbit.dataset.paused=String(paused);orbit.dataset.phase=phase.toFixed(4);
  if(visible&&!paused)phase=(phase+dt*Math.PI*2/80)%(Math.PI*2);
  if(visible&&!reduced.matches&&!reader.isOpen){const {orbitW:w,orbitH:h,cardW:cw,cardH:ch}=sizes;cards.forEach((card,i)=>{const a=phase+i*Math.PI*2/cards.length,cos=Math.cos(a),front=clamp(cos);let normalized=Math.atan2(Math.sin(a),cos);const x=w/2+w*(w<600?.63:.42)*Math.sin(a)-cw/2,y=h*.84-h*.52*cos-ch/2;const opacity=clamp((cos+.45)/.95);card.style.transform=`translate3d(${x}px,${y}px,0) rotate(${normalized*180/Math.PI*.65}deg) scale(${.86+front*.14})`;card.style.opacity=opacity;card.style.zIndex=Math.round(cos*20)+20;card.style.filter=`saturate(${.4+.6*front}) brightness(${.94+.06*front})`;card.style.pointerEvents=opacity>.6?'auto':'none';});}
  const cr=contact.getBoundingClientRect(),travel=contact.offsetHeight-vh;
  const progress=reduced.matches?1:clamp(-cr.top/Math.max(1,travel));contact.dataset.progress=progress.toFixed(3);
  const reveal=ease((progress-.36)/.48),prelude=1-ease((progress-.08)/.22);
  $('.contact-prelude').style.opacity=prelude;$('.contact-prelude').style.transform=`translateY(${-60*(1-prelude)}px)`;
  message.style.opacity=reveal;message.style.transform=`translateY(${(1-reveal)*35}px)`;message.style.filter=`blur(${(1-reveal)*6}px)`;message.inert=reveal<.8;
  $('.contact-wash').style.opacity=reveal*.90;
  stage.querySelector('footer').style.opacity=reveal;
  wallX+=(wallTargetX-wallX)*(1-Math.exp(-dt*7));wallY+=(wallTargetY-wallY)*(1-Math.exp(-dt*7));
  wall.style.transform=`translate3d(${wallX}px,${wallY}px,0) rotate(-7deg)`;
  if(cr.top<vh&&cr.bottom>0)posters.forEach((el,i)=>{const p=reduced.matches?1:ease((progress-i*.005)/.5),direction=i%6<3?-1:1;el.style.transform=`perspective(900px) translate3d(${direction*(1-p)*(360+i%5*70)}px,${(1-p)*(90+i%4*50)}px,0) rotate(${(1-p)*(i%2?22:-22)}deg) rotateY(${direction*(1-p)*40}deg) scale(${.8+.2*p})`;el.style.opacity=p;});
 };
}
