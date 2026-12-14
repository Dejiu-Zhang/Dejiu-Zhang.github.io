import {createWater, waterPath, clamp} from './research-water.js?v=water-20261205';
// Botanical illustrations and layout are scoped to the Research chapter.
const illustrations = {
  "daisy": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(0 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(51.42857142857143 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(102.85714285714286 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(154.28571428571428 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(205.71428571428572 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(257.14285714285717 60 60)\"/><ellipse cx=\"60\" cy=\"36\" rx=\"16\" ry=\"27\" fill=\"#fff4dd\" transform=\"rotate(308.57142857142856 60 60)\"/><circle cx=\"60\" cy=\"60\" r=\"18\" fill=\"#ffc947\"/></svg>",
  "tulip": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M61 103V55\" stroke=\"#61bbb0\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M59 94C34 93 23 77 23 64C43 63 56 77 59 94ZM64 92C87 91 100 73 99 62C77 63 65 77 64 92Z\" fill=\"#80cabb\"/><path d=\"M22 27C24 8 42 14 48 30C53 8 70 7 75 29C88 10 103 19 100 37C98 63 81 76 60 76C37 76 21 60 22 27Z\" fill=\"#ff7893\"/></svg>",
  "blossom": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(0 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(72 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(144 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(216 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#ffbfd0\" transform=\"rotate(288 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(0 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(72 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(144 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(216 60 60)\"/><ellipse cx=\"60\" cy=\"53\" rx=\"5\" ry=\"9\" fill=\"#df5685\" transform=\"rotate(288 60 60)\"/></svg>",
  "blueflower": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(0 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(72 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(144 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(216 60 60)\"/><ellipse cx=\"60\" cy=\"37\" rx=\"23\" ry=\"27\" fill=\"#7c9ef6\" transform=\"rotate(288 60 60)\"/><circle cx=\"60\" cy=\"60\" r=\"14\" fill=\"#ffe697\"/></svg>",
  "strawberry": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M29 36C39 25 49 29 60 33C72 27 88 28 97 43C112 67 77 103 60 108C41 102 9 65 29 36Z\" fill=\"#f56881\"/><path d=\"M60 39C44 42 32 34 38 27C42 22 51 26 55 29C47 12 59 9 64 25C71 9 83 15 73 30C95 23 101 37 80 40C73 49 62 46 60 39Z\" fill=\"#65beb7\"/><g fill=\"#fff1d8\"><ellipse cx=\"41\" cy=\"54\" rx=\"4\" ry=\"7\" transform=\"rotate(18 41 54)\"/><ellipse cx=\"79\" cy=\"61\" rx=\"4\" ry=\"7\" transform=\"rotate(-15 79 61)\"/><ellipse cx=\"59\" cy=\"83\" rx=\"4\" ry=\"7\"/></g></svg>",
  "cherries": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M39 78C47 58 53 38 55 22M80 80C72 53 63 34 55 22\" stroke=\"#995276\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M56 23C71 8 95 14 103 27C85 41 70 36 56 23Z\" fill=\"#73c3bd\"/><circle cx=\"33\" cy=\"84\" r=\"24\" fill=\"#ed6385\"/><circle cx=\"85\" cy=\"86\" r=\"24\" fill=\"#e84f78\"/></svg>",
  "cat": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"65\" cy=\"70\" rx=\"44\" ry=\"35\" fill=\"#fff1dc\"/><path d=\"M53 38L58 17Q65 11 78 40\" fill=\"#ee9a79\"/><path d=\"M17 45L16 26Q21 20 42 38\" fill=\"#ee9a79\"/><ellipse cx=\"38\" cy=\"62\" rx=\"28\" ry=\"27\" fill=\"#fff1dc\"/><path d=\"M23 65Q29 72 35 64M47 62Q53 68 59 59\" stroke=\"#41466b\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M102 66C113 89 83 111 61 100C49 94 56 82 69 88C84 94 94 85 96 78\" fill=\"#ee9a79\"/><ellipse cx=\"32\" cy=\"88\" rx=\"18\" ry=\"8\" fill=\"#fff5e7\"/><path d=\"M38 73L42 75L39 78Z\" fill=\"#ecb3aa\"/></svg>",
  "bunny": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"40\" cy=\"38\" rx=\"17\" ry=\"34\" fill=\"#fff5e8\" transform=\"rotate(-12 40 38)\"/><ellipse cx=\"79\" cy=\"38\" rx=\"17\" ry=\"34\" fill=\"#fff5e8\" transform=\"rotate(12 79 38)\"/><ellipse cx=\"40\" cy=\"35\" rx=\"7\" ry=\"23\" fill=\"#ffb7c8\" transform=\"rotate(-12 40 35)\"/><ellipse cx=\"79\" cy=\"35\" rx=\"7\" ry=\"23\" fill=\"#ffb7c8\" transform=\"rotate(12 79 35)\"/><ellipse cx=\"60\" cy=\"81\" rx=\"39\" ry=\"32\" fill=\"#fff5e8\"/><circle cx=\"45\" cy=\"80\" r=\"5\" fill=\"#424669\"/><circle cx=\"77\" cy=\"80\" r=\"5\" fill=\"#424669\"/><path d=\"M58 89Q61 86 64 89L61 92Z\" fill=\"#edb3ba\"/></svg>",
  "bird": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M43 94V106M73 94V106\" stroke=\"#7385b0\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M12 66Q-1 43 16 45L32 59C37 18 75 10 95 33C111 52 99 86 77 96C47 110 23 91 12 66Z\" fill=\"#9cb6f6\"/><path d=\"M32 68C44 64 60 45 71 53C88 71 54 98 35 85C27 80 26 74 32 68Z\" fill=\"#7a9ae8\"/><circle cx=\"82\" cy=\"43\" r=\"5\" fill=\"#374365\"/><path d=\"M97 44Q113 37 117 49Q110 61 98 55Z\" fill=\"#ffc182\"/></svg>",
  "mushroom": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 120 120\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M48 58L42 94Q40 112 62 112Q84 111 80 94L72 56Z\" fill=\"#fff0d4\"/><path d=\"M9 63C15 42 35 13 61 12C85 13 106 42 111 62C115 79 87 76 61 74C34 74 7 83 9 63Z\" fill=\"#f47f71\"/><g fill=\"#fff1dd\"><ellipse cx=\"60\" cy=\"34\" rx=\"13\" ry=\"15\"/><ellipse cx=\"31\" cy=\"58\" rx=\"11\" ry=\"12\"/><ellipse cx=\"89\" cy=\"57\" rx=\"11\" ry=\"12\"/></g></svg>"
};

const svgNS='http://www.w3.org/2000/svg';
const desktop={width:1400,height:850,
  art:{flower:[650,440,280],cat:[150,680,260],cherries:[1240,70,145],mushroom:[1240,740,135],bird:[140,185,85],smallflower:[470,305,100],tulip:[850,285,210],bunny:[820,650,155]},
  text:[[90,225],[980,200],[500,650]],
  // Three drawn strands feel like one meandering thread, disappearing behind the type.
  paths:[
    'M320 185 C400 115 490 130 550 100 C620 70 600 -25 540 20 C470 70 580 130 650 80 C850 -30 930 140 1100 55 C1170 5 1220 30 1240 70 C1370 90 1420 175 1330 240',
    'M65 345 C-60 400 0 615 150 680 C300 700 270 475 440 450 C530 400 570 410 650 440 C800 460 990 480 965 615 C940 710 890 650 830 735',
    'M150 680 C290 655 340 740 480 765',
    'M980 760 C1080 755 1215 620 1150 595 C1060 560 1015 790 1240 740 C1320 720 1415 795 1450 825'
  ]};
const tablet={width:800,height:910,
  art:{flower:[325,425,210],cat:[85,660,180],cherries:[700,65,110],mushroom:[695,810,110],bird:[75,140,65],smallflower:[340,235,65],tulip:[650,230,130],bunny:[510,700,115]},
  text:[[40,180],[460,330],[160,720]],
  paths:[
    'M200 125 C290 50 360 130 340 35 C300 -10 270 95 385 80 C530 0 540 130 700 65 C785 65 810 155 765 230',
    'M20 340 C-45 450 15 625 85 660 C210 675 165 420 325 425 C470 435 460 505 595 555 C685 635 580 700 545 785',
    'M85 660 C130 680 100 800 140 850',
    'M625 790 C680 760 750 645 685 665 C625 685 640 835 695 810 C770 805 800 855 840 890'
  ]};
const mobile={width:390,height:1130,
  art:{flower:[245,365,164],cat:[80,405,135],cherries:[306,55,82],mushroom:[290,765,90],bird:[58,110,57],smallflower:[287,178,58],tulip:[302,525,96],bunny:[290,881,102]},
  text:[[25,140],[25,570],[25,905]],
  paths:[
    'M135 75 C180 0 242 112 210 26 C185 -15 160 45 240 57 C260 63 290 10 306 55 C375 95 385 110 365 210',
    'M15 290 C-15 360 10 400 80 405 C170 430 130 325 245 365 C340 390 388 440 345 498 C310 555 150 495 90 550',
    'M90 550 C-5 650 -30 760 110 803 C240 851 270 685 325 705 C385 730 285 813 290 765 C220 705 195 800 235 865 C290 925 410 945 360 1085'
  ]};
function addResearch() {
 const section=document.getElementById('research');
 if(!section)return false;
 if(section.dataset.illustrated==='water')return true;
 section.dataset.illustrated='water';
 section.innerHTML=`<div class="research-caption"><div class="chapter-label">02 / RESEARCH</div><h2 id="title-research">Research</h2></div>
 <div class="research-playground">
 <svg class="research-thread" aria-hidden="true" preserveAspectRatio="none"></svg>
 <article class="research-topic topic-model"><span class="topic-anchor" aria-hidden="true"></span><h3>Model<br>evaluation</h3><p><span>Learning from past labels to evaluate new models.</span></p><a href="https://arxiv.org/abs/2606.29784" target="_blank" rel="noopener noreferrer">HERO · NeurIPS 2026</a></article>
 <article class="research-topic topic-causal"><span class="topic-anchor" aria-hidden="true"></span><h3><span>Causal</span><br>inference</h3><p><span>How New York City’s congestion charge changed travel.</span></p><a href="https://www.sciencedirect.com/science/article/abs/pii/S0965856426001072" target="_blank" rel="noopener noreferrer">Congestion pricing</a></article>
 <article class="research-topic topic-health"><span class="topic-anchor" aria-hidden="true"></span><h3>AI for<br>public health</h3><p><span>Evaluating adolescent digital twins against real-world evidence.</span></p><a href="./papers/adolescent-digital-twins/">Adolescent digital twins</a></article>
 <span class="water-hint" aria-hidden="true">drag me</span>
 </div>
 <div class="research-bottom"><span>01—03</span><button type="button" class="water-reset" hidden>Reset</button><span>Scroll or play</span></div>
 <p id="water-instructions" class="sr-only">Drag the flower, sleeping cat, cherries, mushroom or bunny to move the floating thread. You can also focus an illustration and use the arrow keys. Press Home to reset that illustration, or use Reset to restore the scene.</p>`;
 const stage=section.querySelector('.research-playground'),svg=section.querySelector('.research-thread');
 const names={flower:'blueflower',cat:'cat',cherries:'cherries',mushroom:'mushroom',bird:'bird',smallflower:'blueflower',tulip:'tulip',bunny:'bunny'};
 const labels={flower:'flower',cat:'sleeping cat',cherries:'cherries',mushroom:'mushroom',bunny:'bunny'};
 const draggable=Object.keys(labels);
 const arts={};
 for(const [name,art] of Object.entries(names)){
   const el=document.createElement(draggable.includes(name)?'button':'span');el.className=`water-art art-${name}`;
   if(draggable.includes(name)){el.type='button';el.setAttribute('aria-label',`Move the ${labels[name]}`);el.setAttribute('aria-describedby','water-instructions');el.dataset.draggable=name;}
   else el.setAttribute('aria-hidden','true');
   el.innerHTML=illustrations[art];stage.append(el);arts[name]=el;
 }
 const topics=[...section.querySelectorAll('.research-topic')],reset=section.querySelector('.water-reset');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let strands=[],pins={},mirrors=[],topicPins=[],layout=desktop,scale=1,visible=false,raf=0,last=0,clock=0,drag=null;
 function nearest(x,y){
   let best=null,distance=Infinity;
   strands.forEach((s,si)=>s.points.forEach((p,index)=>{const d=Math.hypot(p.x-x,p.y-y);if(d<distance){distance=d;best={si,index};}}));return best;
 }
 function measure(){
   if(drag)release();
   layout=stage.clientWidth<700?mobile:stage.clientWidth<980?tablet:desktop;scale=stage.clientWidth/layout.width;
   stage.dataset.layout=layout===mobile?'mobile':layout===tablet?'tablet':'desktop';
   stage.style.height=`${layout.height*scale}px`;
   stage.style.setProperty('--scene-scale',scale);
   svg.setAttribute('viewBox',`0 0 ${layout.width} ${layout.height}`);svg.replaceChildren();
   strands=layout.paths.map(d=>{
     const path=document.createElementNS(svgNS,'path');path.setAttribute('d',d);svg.append(path);
     const length=path.getTotalLength(),count=Math.ceil(length/9);
     const points=Array.from({length:count+1},(_,i)=>{const p=path.getPointAtLength(i/count*length);return {x:p.x,y:p.y};});
     return {path,points,water:null};
   });
   for(const name of draggable){const [x,y]=layout.art[name];pins[name]=nearest(x,y);}
   // Heavy text tethers react to the same string, at a much smaller amplitude.
   topicPins=layout===desktop?[nearest(90,355),nearest(1330,240),nearest(830,735)]:layout===tablet?[nearest(20,340),nearest(595,555),nearest(545,785)]:[nearest(15,290),nearest(90,550),nearest(360,1020)];
   mirrors=[];
   strands.forEach((s,si)=>{
     const keys=draggable.filter(name=>pins[name].si===si);
     s.water=createWater(s.points,keys.map(name=>pins[name].index),topicPins.filter(p=>p.si===si).map(p=>p.index));
     keys.forEach((name,i)=>pins[name].anchor=s.water.anchors[i]);
     for(const name of draggable){
       if(keys.includes(name))continue;
       const [x,y]=layout.art[name];let index=0;
       s.points.forEach((p,i)=>{if(Math.hypot(p.x-x,p.y-y)<Math.hypot(s.points[index].x-x,s.points[index].y-y))index=i;});
       if(Math.hypot(s.points[index].x-x,s.points[index].y-y)<12){const anchor={index,x:0,y:0,dragging:false};s.water.anchors.push(anchor);mirrors.push({name,anchor});}
     }
   });
   for(const [name,[x,y,size]]of Object.entries(layout.art)){
     const el=arts[name];el.style.left=`${x*scale}px`;el.style.top=`${y*scale}px`;el.style.width=`${size*scale}px`;
   }
   topics.forEach((el,i)=>{el.style.left=`${layout.text[i][0]*scale}px`;el.style.top=`${layout.text[i][1]*scale}px`;});
   reset.hidden=true;section.classList.remove('has-played');render();spaceFooter();start();
 }
 function spaceFooter(){
   const textBottom=Math.max(...topics.map(el=>parseFloat(el.style.top)+el.offsetHeight));
   section.querySelector('.research-bottom').style.marginTop=`${Math.max(12,textBottom-stage.clientHeight+24)}px`;
 }
 new ResizeObserver(spaceFooter).observe(topics[2]);
 function render(){
   strands.forEach(s=>s.path.setAttribute('d',waterPath(s.water.nodes)));
   for(const [name,el] of Object.entries(arts)){
     const pin=pins[name],n=pin?strands[pin.si].water.nodes[pin.index]:null;
     const [x,y]=layout.art[name],idle=reduced.matches?0:Math.sin(clock*.43+x*.014);
     const dx=n?n.dx:idle*1.8,dy=n?n.dy:Math.cos(clock*.37+y*.017)*2.3*(reduced.matches?0:1);
     const tilt=clamp((n?n.vx*.022:idle*1.3),-4,4);
     el.style.transform=`translate(-50%,-50%) translate(${dx*scale}px,${dy*scale}px) rotate(${tilt}deg)`;
   }
   topics.forEach((el,i)=>{
     const pin=topicPins[i],n=strands[pin.si].water.nodes[pin.index];
     const dx=clamp(n.dx*.45,-8,8)*scale,dy=clamp(n.dy*.45,-7,7)*scale;
     el.style.transform=`translate(${dx}px,${dy}px)`;
   });
   const f=layout.art.flower;const hint=section.querySelector('.water-hint');hint.style.left=`${(layout===tablet?f[0]-35:f[0]+f[2]*.43)*scale}px`;hint.style.top=`${(f[1]+f[2]*(layout===tablet?.58:.22))*scale}px`;
 }
 function frame(now){
   raf=0;if(!visible||document.hidden)return;
   const dt=Math.min(.04,(now-last)/1000||.016);last=now;clock+=dt;
   mirrors.forEach(({name,anchor})=>{const a=pins[name].anchor;anchor.x=a.x;anchor.y=a.y;anchor.dragging=a.dragging;});
   if(reduced.matches)strands.forEach(s=>s.water.settleWithoutMotion());
   else {const steps=Math.ceil(dt*120);for(let i=0;i<steps;i++)strands.forEach(s=>s.water.step(dt/steps,clock));}
   render();if(!reduced.matches)raf=requestAnimationFrame(frame);
 }
 function start(){if(visible&&!document.hidden&&!raf){last=performance.now();raf=requestAnimationFrame(frame);}}
 function moveAnchor(name,x,y){
   const a=pins[name].anchor,[baseX,baseY,size]=layout.art[name];
   const range=layout===mobile?75:165;
   a.x=clamp(x,Math.max(-range,size*.4-baseX),Math.min(range,layout.width-size*.4-baseX));
   a.y=clamp(y,Math.max(-range,size*.4-baseY),Math.min(range,layout.height-size*.4-baseY));
   reset.hidden=false;section.classList.add('has-played');start();
 }
 function release(cancel=false){
   if(!drag)return;
   const {name,el,id,previous}=drag;
   if(cancel)Object.assign(pins[name].anchor,previous);
   pins[name].anchor.dragging=false;drag=null;el.classList.remove('is-dragging');
   if(el.hasPointerCapture(id))el.releasePointerCapture(id);start();
 }
 for(const name of draggable){
   const el=arts[name];
   el.addEventListener('pointerdown',e=>{
     if(e.button!==0||drag)return;
     const a=pins[name].anchor,n=strands[pins[name].si].water.nodes[pins[name].index];
     drag={name,el,id:e.pointerId,x:e.clientX,y:e.clientY,dx:n.dx,dy:n.dy,previous:{x:a.x,y:a.y}};
     a.dragging=true;el.setPointerCapture(e.pointerId);el.classList.add('is-dragging');e.preventDefault();start();
   });
   el.addEventListener('pointermove',e=>{if(drag?.name!==name||drag.id!==e.pointerId)return;moveAnchor(name,drag.dx+(e.clientX-drag.x)/scale,drag.dy+(e.clientY-drag.y)/scale);});
   el.addEventListener('pointerup',()=>release());el.addEventListener('pointercancel',()=>release(true));el.addEventListener('lostpointercapture',()=>release());
   el.addEventListener('keydown',e=>{
     const a=pins[name].anchor,step=e.shiftKey?30:12;
     const keys={ArrowLeft:[-step,0],ArrowRight:[step,0],ArrowUp:[0,-step],ArrowDown:[0,step]};
     if(keys[e.key]){e.preventDefault();moveAnchor(name,a.x+keys[e.key][0],a.y+keys[e.key][1]);}
     if(e.key==='Home'){e.preventDefault();moveAnchor(name,0,0);}
     if(e.key==='Escape')release(true);
   });
 }
 reset.addEventListener('click',()=>{release();draggable.forEach(name=>{pins[name].anchor.x=pins[name].anchor.y=0;});reset.hidden=true;section.classList.remove('has-played');arts.flower.focus({preventScroll:true});start();});
 window.addEventListener('blur',()=>release());
 document.addEventListener('visibilitychange',()=>{if(document.hidden){release();cancelAnimationFrame(raf);raf=0;}else start();});
 reduced.addEventListener('change',()=>{cancelAnimationFrame(raf);raf=0;start();});
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(!visible){release();cancelAnimationFrame(raf);raf=0;}else start();},{rootMargin:'100px'}).observe(section);
 let width=0;new ResizeObserver(()=>{if(Math.abs(stage.clientWidth-width)>.5){width=stage.clientWidth;measure();}}).observe(stage);
 measure();return true;
}
if(!addResearch()){
 const chapters=document.getElementById('chapters');
 if(chapters){const observer=new MutationObserver(()=>{if(addResearch())observer.disconnect();});observer.observe(chapters,{childList:true});}
}
