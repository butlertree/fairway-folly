import test from 'node:test';
import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from 'three';
import {naturalDesigns,naturalPins,greenRadii,greenFraction,naturalSlope,naturalOutline,FEET_PER_METRE as F} from './natural-greens.js';
import {getCourse,height,terrainHeight,lie} from './course.js';
import {miniHeight,miniSlope,miniPool} from './mini-surfaces.js';
import {createGame,enterGreen,step,swing,putt,tapIn,puttPowerForDistance} from './game.js';
import {miniCup,pinFor} from './cups.js';
import {turfMeshData,cupCut,turfShade} from './putting-turf.js';
import {puttingCameraPose,keepPuttingBallVisible} from './putting.js';
import {matchGame,turnSnapshot} from './multiplayer-state.js';
const settle=g=>{for(let i=0;i<12000&&!['ready','holed'].includes(g.mode);i++)step(g);assert.ok(['ready','holed'].includes(g.mode),`hole ${g.hole}: ${g.mode}`);return g};
function place(g,x,z){g.mini=true;g.mode='ready';g.ball={x,z,y:miniHeight(g.hole,x,z)+.3,vx:0,vy:0,vz:0};return g}
for(let h=1;h<=18;h++)test(`Natural green ${h}: shared terrain, four safe pins, real distance, readable breaks and cup capture`,()=>{
 const c=getCourse(h),r=greenRadii(h);assert.ok(Math.abs(r.x/F-c.green.rx)<1e-9);assert.ok(Math.abs(r.z/F-c.green.rz)<1e-9);assert.equal(miniPool(h),null);
 let minimum=Infinity,maximum=-Infinity,minL=Infinity,maxL=-Infinity,gentle=0,samples=0,severe=0;
 for(let ix=-8;ix<=8;ix++)for(let iz=-8;iz<=8;iz++){
  const x=ix/10*r.x,z=iz/10*r.z;if(greenFraction(h,x,z)>.9)continue;
  const y=miniHeight(h,x,z),wy=height(c.pin.x+x/F,c.pin.z+z/F,h);assert.ok(Math.abs(y/F+terrainHeight(c.pin.x,c.pin.z,h)-wy)<1e-8);
  assert.equal(lie(c.pin.x+x/F,c.pin.z+z/F,h),'Green');assert.ok(Number.isFinite(y));
  const s=miniSlope(h,x,z),grade=Math.hypot(s.x,s.z);gentle+=grade<.035;severe+=grade>.035;assert.ok(grade<.065,`no runaway shelf ${h}: ${grade}`);samples++;
  minimum=Math.min(minimum,y);maximum=Math.max(maximum,y);const color=turfShade(h,x,z),l=color[0]*.2126+color[1]*.7152+color[2]*.0722;minL=Math.min(minL,l);maxL=Math.max(maxL,l);
 }
 assert.ok(maximum-minimum>1,`relief ${h}`);assert.ok(gentle/samples>.2,`resting areas ${h}`);assert.ok(severe>0,`challenging breaks ${h}`);assert.ok(maxL-minL>.075,`phone contrast ${h}: ${maxL-minL}`);
 for(let layout=0;layout<4;layout++){
  const g=createGame(h);g.layout=layout;const cup=miniCup(g),p=pinFor(g,c),s=miniSlope(h,cup.x,cup.z);
  assert.ok(Math.hypot(s.x,s.z)<.025,`fair pin ${h}/${layout}`);assert.ok(greenFraction(h,cup.x,cup.z)<.76);
  for(let j=layout+1;j<4;j++)assert.ok(Math.hypot(cup.x-naturalPins[h][j].x,cup.z-naturalPins[h][j].z)>12,`distinct pins ${h}`);
  g.ball.x=p.x+1;g.ball.z=p.z+2;g.strokes=2;enterGreen(g);assert.ok(Math.abs(g.ball.x-cup.x-F)<1e-8);assert.ok(Math.abs(g.ball.z-cup.z-2*F)<1e-8);
  place(g,cup.x,cup.z+1);if(!tapIn(g))putt(g,0,-1,puttPowerForDistance(1.4));settle(g);assert.equal(g.mode,'holed');assert.equal(g.strokes,3);assert.equal(g.putts,1);
  const full=createGame(h);full.layout=layout;swing(full,.1,0);full.ball={x:p.x,z:p.z+.003,y:height(p.x,p.z+.003,h)+c.ballRadius,vx:0,vy:0,vz:-.2};full.mode='rolling';step(full);assert.equal(full.mode,'sinking');settle(full);assert.equal(full.mode,'holed');assert.equal(full.putts,0);assert.equal(full.strokes,1);
  const mesh=turfMeshData(h,4,layout);assert.ok(mesh.positions.every(Number.isFinite));for(let i=0;i<cupCut.segments;i++){const [x,y,z]=mesh.positions.slice(i*3,i*3+3);assert.ok(Math.abs(Math.hypot(x-cup.x,z-cup.z)-cupCut.radius)<1e-8);assert.equal(y,miniHeight(h,x,z));}
 }
});
test('each green has a unique contour profile and front/back/left/right pin areas',()=>{
 assert.equal(new Set(Object.values(naturalDesigns).map(d=>JSON.stringify([d.shelves,d.hills]))).size,18);
 for(const pins of Object.values(naturalPins)){assert.ok(pins[0].z>0);assert.ok(pins[1].z<0);assert.ok(pins[2].x<0);assert.ok(pins[3].x>0);}
});
test('wide approaches preserve their exact world position rather than compressing into a miniature board',()=>{
 for(let h=1;h<=18;h++)for(let layout=0;layout<4;layout++)for(const p of naturalOutline(h,16)){
  const g=createGame(h),c=getCourse(h);g.layout=layout;g.ball.x=c.pin.x+p.x*.85/F;g.ball.z=c.pin.z+p.z*.85/F;
  const world={...g.ball};enterGreen(g);assert.ok(Math.abs(c.pin.x+g.ball.x/F-world.x)<1e-8);assert.ok(Math.abs(c.pin.z+g.ball.z/F-world.z)<1e-8);
 }
});
test('rolling putts cross the collar into the actual course without an invisible rebound or stroke',()=>{
 for(let h=1;h<=18;h++){const p=naturalOutline(h,16)[0],g=place(createGame(h),p.x*1.05,p.z*1.05),c=getCourse(h);g.mode='rolling';g.strokes=3;g.putts=1;g.ball.vx=5;const before={...g.ball};step(g);assert.equal(g.mini,false);assert.equal(g.mode,'rolling');assert.equal(g.strokes,3);assert.ok(Math.abs(g.ball.x-(c.pin.x+before.x/F))<1e-8);assert.equal(g.ball.vx,5/F);}
});
test('current saved green restores the same lie, score and pin; old settled approaches migrate without compression',()=>{
 for(let h=1;h<=18;h++){const g=createGame(h);g.layout=2;const p=pinFor(g,getCourse(h));g.ball.x=p.x+1;g.ball.z=p.z+1;g.strokes=2;enterGreen(g);const snapshot=turnSnapshot(g),match={hole:h,scores:[],snapshot,weather:'calm',layout:2};const restored=matchGame(match,'test');assert.deepEqual(restored.ball,g.ball);assert.equal(restored.strokes,2);snapshot.greenRevision=2;snapshot.ball.x=2;snapshot.ball.z=1;const migrated=matchGame(match,'test');assert.ok(Math.abs(migrated.ball.x-g.ball.x)<1e-8);assert.ok(Math.abs(migrated.ball.z-g.ball.z)<1e-8);assert.equal(migrated.strokes,2);assert.equal(migrated.greenRevision,3);}
});
test('phone and desktop cameras keep the rolling ball and cup visible across all natural greens',()=>{
 for(let hole=1;hole<=18;hole++)for(const aspect of [390/844,1280/720]){const g=createGame(hole),cup=miniCup(g);place(g,cup.x-12,cup.z+15);g.angle=Math.atan2(12,15);g.puttCameraAnchor={x:g.ball.x,z:g.ball.z,angle:g.angle};putt(g,12,-15,puttPowerForDistance(22));
 for(let i=0;i<800&&g.mini&&g.mode==='rolling';i++){step(g);if(!g.mini)break;if(i%20)continue;const pose=puttingCameraPose(g,aspect),camera=new PerspectiveCamera(45,aspect,.1,2000);camera.position.set(...keepPuttingBallVisible(pose.position,pose.target,g.ball,aspect));camera.lookAt(new Vector3(...pose.target));camera.updateMatrixWorld();for(const p of [g.ball,{x:cup.x,y:miniHeight(hole,cup.x,cup.z),z:cup.z}]){const v=new Vector3(p.x,p.y,p.z).project(camera);assert.ok(Math.abs(v.x)<.81&&Math.abs(v.y)<.81&&v.z<1,`framing ${hole}`);}}
 }
});

import {naturalRoutes,playNaturalShot} from './natural-test-helpers.js';
import {blendGreenTurf} from './turf-palette.js';
import {Color} from 'three';

test('every hole accepts two different approach lines and shows consistent terrain light',()=>{
 for(let hole=1;hole<=18;hole++){
  const route=naturalRoutes[hole],base=createGame(hole);
  for(const shot of route.slice(0,-1))playNaturalShot(base,shot);
  const [club,x,z,power]=route.at(-1);
  const dx=x-base.ball.x,dz=base.ball.z-z;
  const angle=Math.atan2(dx,dz),range=Math.hypot(dx,dz);
  const finishes=[];
  for(const offset of [0,4,-4,8,-8,12,-12]){
   const trial=structuredClone(base);
   playNaturalShot(trial,[club,x,z,power,0,angle+Math.atan2(offset,range)]);
   if(!trial.mini||trial.strokes!==base.strokes+1)continue;
   const ball=trial.ball;
   if(finishes.some(p=>Math.hypot(p.x-ball.x,p.z-ball.z)<10))continue;
   finishes.push(ball);
   if(finishes.length===2)break;
  }
  assert.equal(finishes.length,2,'distinct landing areas on '+hole);
  const r=greenRadii(hole),samples=[];
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){
   const x=i*r.x/10,z=j*r.z/10,color=new Color();
   blendGreenTurf(color,greenFraction(hole,x,z),hole,x/F,z/F);
   samples.push({far:color.g,near:turfShade(hole,x,z)[1]});
  }
  samples.sort((a,b)=>a.far-b.far);
  const bright=samples.at(-1),dark=samples[0];
  assert.ok(bright.far-dark.far>.05&&bright.near>dark.near,'matching crest and shadow on '+hole);
 }
});

import {overviewCamera} from './overview-camera.js';

test('phone overview frames the entire irregular fringe on all eighteen holes',()=>{
 for(const [w,h] of [[360,800],[390,844]])for(let hole=1;hole<=18;hole++){
  const pose=overviewCamera({hole,mini:true},w,h);
  assert.ok(pose.distance<1800);
  const camera=new PerspectiveCamera(45,w/h,.1,3500);
  camera.position.set(...pose.position);
  camera.lookAt(...pose.target);
  camera.setViewOffset(w,h,pose.viewOffsetX,pose.viewOffsetY,w,h);
  camera.updateMatrixWorld();
  for(const {x,z} of naturalOutline(hole)){
   const p=new Vector3(x,miniHeight(hole,x,z),z).project(camera);
   assert.ok(Math.abs(p.x)<.96&&Math.abs(p.y)<.85,'fringe on '+hole);
  }
 }
});
