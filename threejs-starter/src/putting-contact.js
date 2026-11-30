import {boundaryEdges} from './mini-boundary.js';
// The guide stops at the fringe to stay readable; the ball itself can roll off the green.
export function firstPuttContact(g,d,max){let distance=max,type=null;for(const e of boundaryEdges(g.hole)){const speed=d.x*e.nx+d.z*e.nz;if(speed>=-1e-9)continue;const t=-((g.ball.x-e.x)*e.nx+(g.ball.z-e.z)*e.nz)/speed;if(t>=0&&t<distance){distance=t;type='fringe'}}return {distance,type}}
