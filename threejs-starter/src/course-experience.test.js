import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,enterGreen,getCourse,step,canTapIn,tapIn,swing,lie} from './game.js';
import {pinFor,miniCup} from './cups.js';
import {approachStart,clearApproachStart} from './approach-start.js';
import {beginShotFeedback,recordLanding,finishShotFeedback,shotFeedbackText} from './shot-feedback.js';
for(let hole=1;hole<=18;hole++)test(`Hole ${hole}: all pin sets reward proximity and every offered short tap-in completes`,()=>{
 for(let layout=0;layout<4;layout++){
  const base=createGame(hole);base.layout=layout;const pin=pinFor(base,getCourse(hole));
  assert.equal(lie(pin.x,pin.z,hole),'Green');
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8,g=createGame(hole);g.layout=layout;g.strokes=2;
   g.ball.x=pin.x+Math.sin(a)*.9144;g.ball.z=pin.z+Math.cos(a)*.9144;enterGreen(g);
   const cup=miniCup(g),near=Math.hypot(g.ball.x-cup.x,g.ball.z-cup.z),far=approachStart(hole,Math.sin(a)*12,Math.cos(a)*12);
   assert.ok(clearApproachStart(hole,g.ball.x,g.ball.z));assert.ok(clearApproachStart(hole,far.x,far.z));
   assert.ok(near<3.5,`close approach loses reward: ${near}`);assert.ok(far.distanceFeet>near+3);
   if(canTapIn(g)){assert.ok(tapIn(g));for(let j=0;j<6000&&!['ready','holed'].includes(g.mode);j++)step(g);assert.equal(g.mode,'holed');assert.equal(g.strokes,3);}
  }
 }
});
test('paused and locked full shots cannot spend strokes or launch a ball',()=>{
 for(const key of ['paused','inputLocked']){const g=createGame();g[key]=true;swing(g,1,0);assert.equal(g.strokes,0);assert.equal(g.mode,'ready');assert.equal(g.ball.vx,0);}
});
test('shot feedback keeps first landing carry separate from rollout and penalty drop',()=>{
 const g={ball:{x:0,z:0},club:'7 iron',time:0};beginShotFeedback(g);
 g.ball.z=-100;recordLanding(g);g.ball.z=-110;recordLanding(g);finishShotFeedback(g,'Water',1);
 assert.ok(Math.abs(g.lastShot.carry-100/.9144)<1e-9);assert.ok(Math.abs(g.lastShot.total-110/.9144)<1e-9);
 g.ball.z=0;assert.match(shotFeedbackText(g.lastShot),/109 yd carry · 120 yd total · Water · \+1 penalty/);
 beginShotFeedback(g);assert.equal(g.lastShot,null);
});
test('airborne hazard feedback does not invent a ground carry',()=>{
 const g={ball:{x:0,z:0},club:'Driver',time:0};beginShotFeedback(g);g.ball.x=20;finishShotFeedback(g,'Out of bounds',1);
 assert.equal(g.lastShot.carry,null);assert.doesNotMatch(shotFeedbackText(g.lastShot),/carry/);
});
import {PerspectiveCamera} from 'three';
import {isPuttPickup} from './putting.js';
test('putter pickup keeps a finger-sized target at near and overview zoom without selecting offscreen balls',()=>{
 const rect={left:20,top:40,width:375,height:667};
 for(const distance of [10,60]){
  const camera=new PerspectiveCamera(45,375/667,.1,1000);camera.position.set(0,distance,distance);camera.lookAt(0,0,0);camera.updateMatrixWorld();
  assert.ok(isPuttPickup({x:0,y:0,z:0},camera,rect,20+187.5+25,40+333.5));
  assert.equal(isPuttPickup({x:0,y:0,z:0},camera,rect,20+187.5+40,40+333.5),false);
  assert.equal(isPuttPickup({x:10000,y:0,z:0},camera,rect,20,40),false);
 }
});
