import {miniCup} from './cups.js';
import {greenFraction,FEET_PER_METRE} from './natural-greens.js';
export function clearApproachStart(hole,x,z){return greenFraction(hole,x,z)<1.1}
export function approachStart(hole,dx,dz,cup=miniCup({hole})){return {x:cup.x+dx*FEET_PER_METRE,z:cup.z+dz*FEET_PER_METRE,distanceFeet:Math.hypot(dx,dz)*FEET_PER_METRE}}
