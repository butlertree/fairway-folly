import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,getCourse,height,lie,swing,step,yardsToPin,enterGreen,putt} from './game.js';
import {creekbankCenter,timberCrossingZ,culverts} from './creekbank.js';
import {approachStart,clearApproachStart} from './approach-start.js';
import {miniHeight,miniSlope} from './mini-surfaces.js';

test('Creekbank Hollow has a raised tee, a genuine carry over water, and left waste sand',()=>{
 const course=getCourse(10),game=createGame(10),z=timberCrossingZ,x=creekbankCenter(z);
 assert.equal(course.par,4);
 assert.ok(Math.abs(yardsToPin(game.ball,10)-440)<.001);
 assert.equal(lie(0,course.tee.z,10),'Tee box');
 assert.equal(lie(x,z,10),'Water');
 assert.ok(height(x,z,10)<course.waterLevel);
 assert.equal(lie(-12,-3,10),'Waste sand');
 assert.equal(lie(22,-55,10),'Fairway');
 const tee={...game.ball};
 game.angle=Math.atan2(x,course.tee.z-z);
 swing(game,.06,0);
 for(let i=0;i<3000&&game.mode!=='ready';i++)step(game);
 assert.equal(game.strokes,2);
 assert.ok(game.ball.z<tee.z);
 assert.equal(game.lie,lie(game.ball.x,game.ball.z,10));
 assert.ok(!['Water','OB'].includes(game.lie));
 assert.match(game.message,/^Water/);
});




test('Creekbank waste sand lies below both banks along the landing zone',()=>{
 for(const z of [-48,-3,40]){
   const floor=height(-12,z,10);
   assert.ok(floor<height(-41,z,10));
   assert.ok(floor<height(28,z,10));
 }
});




test('a well aimed drive finds the landing strip while a miss right finds the creek',()=>{
 for(const [targetX,strokes,expectedLie] of [[22,1,'Fairway'],[38,2,'Rough']]){
   const game=createGame(10);
   game.angle=Math.atan2(targetX,game.ball.z+55);
   swing(game,1,0);
   for(let i=0;i<4800&&game.mode!=='ready';i++)step(game);
   assert.equal(game.mode,'ready');
   assert.equal(game.strokes,strokes);
   assert.equal(game.lie,expectedLie);
   if(strokes===2)assert.match(game.message,/^Water/);
 }
});
