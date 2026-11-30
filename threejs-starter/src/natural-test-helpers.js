// Real, deterministic shot/putt probes. Accepted trials retain their original stroke history.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {swing,step,putt,canTapIn,tapIn,puttPowerForDistance} from './game.js';
import {miniCup} from './cups.js';
import {miniHeight} from './mini-surfaces.js';
export const naturalRoutes=JSON.parse(fs.readFileSync(new URL('../../docs/natural-green-routes.json',import.meta.url),'utf8'));
export function settleNatural(g){for(let i=0;i<12000&&!['ready','holed'].includes(g.mode);i++)step(g);return g}
export function playNaturalShot(g,p){const [club,x,z,power,accuracy=0,angle]=p;g.club=club;g.angle=angle??Math.atan2(x-g.ball.x,g.ball.z-z);swing(g,power,accuracy);settleNatural(g)}
export function playNaturalApproach(g){playNaturalShot(g,naturalRoutes[g.hole].at(-1))}
export function playNaturalHole(g){for(const p of naturalRoutes[g.hole])playNaturalShot(g,p);assert.ok(g.mini,`hole ${g.hole}: ${g.lie}`)}
export function finishNaturalGreen(g){
 assert.ok(g.mini,`hole ${g.hole} must reach its real green`);
 for(let turn=0;turn<6&&g.mode!=='holed';turn++){
  if(canTapIn(g)){tapIn(g);settleNatural(g);if(g.mode==='holed')return;}
  const cup=miniCup(g),dx=cup.x-g.ball.x,dz=cup.z-g.ball.z,d=Math.hypot(dx,dz),a=Math.atan2(dx,dz),rise=miniHeight(g.hole,cup.x,cup.z)-miniHeight(g.hole,g.ball.x,g.ball.z),pace=puttPowerForDistance(Math.max(1,d+rise*32.2/2.2));let best=null;
  for(let i=-10;i<=10;i++)for(let j=-5;j<=5;j++){
   const t=structuredClone(g),power=Math.max(2,Math.min(100,pace+j*2));putt(t,Math.sin(a+i*.055),Math.cos(a+i*.055),power);settleNatural(t);
   if(t.mode==='holed'){Object.assign(g,t);return;}
   const remaining=Math.hypot(t.ball.x-cup.x,t.ball.z-cup.z);
   if(t.mini&&t.mode==='ready'&&t.strokes===g.strokes+1&&(!best||remaining<best.d))best={t,d:remaining};
  }
  assert.ok(best,`no playable putt on hole ${g.hole}`);Object.assign(g,best.t);
 }
 assert.equal(g.mode,'holed',`hole ${g.hole} finish`);
}
