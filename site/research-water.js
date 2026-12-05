// A damped string expressed as displacement from a drawn curve.
// Restoring the displacement (rather than shortening the curve) preserves its loops.
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
export function createWater(points, anchorIndices, textIndices = []) {
  const nodes = points.map(p => ({x:p.x,y:p.y,dx:0,dy:0,vx:0,vy:0}));
  const anchors = anchorIndices.map(index => ({index,x:0,y:0,dragging:false}));
  const weights = new Map(textIndices.map(index => [index, 14]));
  function step(dt, time, still = false) {
    dt = Math.min(dt, 1/120);
    const forces = nodes.map((n,i) => {
      const left=nodes[Math.max(0,i-1)],right=nodes[Math.min(nodes.length-1,i+1)];
      const restoring=weights.get(i)||1.9;
      const waveX=still?0:2.1*Math.sin(time*.43+i*.065);
      const waveY=still?0:3.2*Math.sin(time*.37+i*.052+.8);
      return {x:95*(left.dx+right.dx-2*n.dx)-restoring*(n.dx-waveX)-5.8*n.vx,
              y:95*(left.dy+right.dy-2*n.dy)-restoring*(n.dy-waveY)-5.8*n.vy};
    });
    for(const a of anchors){
      // A floating object draws a short length of thread with it, avoiding a sharp kink.
      for(let i=Math.max(0,a.index-13);i<=Math.min(nodes.length-1,a.index+13);i++){
        const influence=Math.exp(-Math.pow((i-a.index)/6,2));
        const n=nodes[i],stiffness=i===a.index?75:16*influence;
        forces[i].x+=stiffness*(a.x*influence-n.dx);
        forces[i].y+=stiffness*(a.y*influence-n.dy);
      }
    }
    nodes.forEach((n,i)=>{
      n.vx=clamp(n.vx+forces[i].x*dt,-300,300);n.vy=clamp(n.vy+forces[i].y*dt,-300,300);
      n.dx+=n.vx*dt;n.dy+=n.vy*dt;
    });
    for(const a of anchors)if(a.dragging){const n=nodes[a.index];n.dx=a.x;n.dy=a.y;n.vx=n.vy=0;}
  }
  function settleWithoutMotion(){
    nodes.forEach((n,i)=>{
      let x=0,y=0,w=0;
      for(const a of anchors){const weight=Math.exp(-Math.pow((i-a.index)/11,2));x+=a.x*weight;y+=a.y*weight;w+=weight;}
      n.dx=x/Math.max(1,w);n.dy=y/Math.max(1,w);n.vx=n.vy=0;
      if(weights.has(i)){n.dx=clamp(n.dx,-8,8);n.dy=clamp(n.dy,-8,8);}
    });
  }
  return {nodes,anchors,step,settleWithoutMotion};
}
export function waterPath(nodes){
  const p=nodes.map(n=>[n.x+n.dx,n.y+n.dy]);
  if(!p.length)return '';
  let d=`M${p[0][0].toFixed(2)},${p[0][1].toFixed(2)}`;
  for(let i=1;i<p.length-1;i++)d+=` Q${p[i][0].toFixed(2)},${p[i][1].toFixed(2)} ${((p[i][0]+p[i+1][0])/2).toFixed(2)},${((p[i][1]+p[i+1][1])/2).toFixed(2)}`;
  return d+` L${p.at(-1)[0].toFixed(2)},${p.at(-1)[1].toFixed(2)}`;
}
