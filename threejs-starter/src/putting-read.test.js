import test from 'node:test';
import assert from 'node:assert/strict';
import {markerPlacement,surfaceRead} from './putting-read.js';
import {naturalHeight,naturalSlope,greenFraction,greenRadii} from './natural-greens.js';
import {createGame,step} from './game.js';
import {miniCup} from './cups.js';
import {miniHeight} from './mini-surfaces.js';
test('marker coordinates stay within safe bounds at phone and desktop sizes, including targets behind the camera',()=>{
 for(const [w,h] of [[390,844],[844,390],[1280,720]])for(const x of [-5,0,5])for(const y of [-5,0,5])for(const z of [.5,2]){
  const p=markerPlacement({x,y,z},w,h);assert.ok(p.x>=26&&p.x<=w-26);assert.ok(p.y>=110&&p.y<=h-100);assert.equal(p.onScreen,x===0&&y===0&&z===.5);
 }
});
test('surface dots flow downhill on each green without covering the ball or cup',()=>{
 for(let hole=1;hole<=18;hole++){const g=createGame(hole),cup=miniCup(g);g.ball={x:cup.x-16,z:cup.z+20};const arrows=surfaceRead(g);assert.ok(arrows.length>0);for(const a of arrows){assert.ok(naturalHeight(hole,a.x+a.dx*.1,a.z+a.dz*.1)<naturalHeight(hole,a.x,a.z));assert.ok(Math.hypot(a.x-cup.x,a.z-cup.z)>=2.5);}}
});
test('slow balls can stop throughout the green rather than running twenty feet down a shelf',()=>{
 for(let hole=1;hole<=18;hole++){const r=greenRadii(hole);for(const u of [-.6,-.3,0,.3,.6])for(const v of [-.6,-.3,0,.3,.6]){
 const x=u*r.x,z=v*r.z;if(greenFraction(hole,x,z)>.85)continue;const cup=miniCup({hole});if(Math.hypot(x-cup.x,z-cup.z)<4)continue;
 const s=naturalSlope(hole,x,z),grade=Math.hypot(s.x,s.z)||1,g=createGame(hole);g.mini=true;g.mode='rolling';g.strokes=2;g.ball={x,z,y:miniHeight(hole,x,z)+.3,vx:-s.x/grade*.3,vz:-s.z/grade*.3,vy:0};
 for(let i=0;i<600&&g.mode==='rolling';i++)step(g);assert.equal(g.mode,'ready',`hole ${hole} at ${u}/${v}`);assert.ok(Math.hypot(g.ball.x-x,g.ball.z-z)<3,`rollback ${hole}`);
 }}
});
