import {miniSlope,miniHeight} from './mini-surfaces.js';
import {greenFraction} from './natural-greens.js';
import {miniCup} from './cups.js';
// Read the actual surface, not a predicted shot. Arrows point downhill.
export function surfaceRead(game){
 const b=game.ball,c=miniCup(game),dx=c.x-b.x,dz=c.z-b.z,d=Math.hypot(dx,dz)||1,nx=-dz/d,nz=dx/d,points=[];
 for(let row=0;row<11;row++)for(const side of [-3,-2,-1,0,1,2,3]){
  const t=(row+.5)/11,x=b.x+dx*t+nx*side*3.5,z=b.z+dz*t+nz*side*3.5;
  if(greenFraction(game.hole,x,z)>.93||Math.hypot(x-b.x,z-b.z)<3||Math.hypot(x-c.x,z-c.z)<2.5)continue;
  const s=miniSlope(game.hole,x,z),grade=Math.hypot(s.x,s.z);if(grade<.004)continue;
  points.push({x,z,y:miniHeight(game.hole,x,z)+.08,dx:-s.x/grade,dz:-s.z/grade,grade});
 }
 return points;
}
export function markerPlacement(ndc,width,height){
 const rawX=(ndc.x*.5+.5)*width,rawY=(-ndc.y*.5+.5)*height;
 const behind=ndc.z>1||ndc.z< -1;
 const x=Math.max(26,Math.min(width-26,behind?width-rawX:rawX)),y=Math.max(110,Math.min(height-100,behind?height-rawY:rawY));
 return {x,y,visible:!behind,onScreen:!behind&&rawX>=26&&rawX<=width-26&&rawY>=110&&rawY<=height-100,angle:Math.atan2(rawY-height/2,rawX-width/2)*180/Math.PI};
}
