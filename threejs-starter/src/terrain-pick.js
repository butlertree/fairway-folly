import {miniHeight} from './mini-surfaces.js';
import {Vector3} from 'three';
import {courseHit} from './aim.js';
import {height} from './course.js';
// Full-course input must intersect the heightfield, not a plane below an uphill ray.
export function terrainRaycast(hole){return function(raycaster,intersections){
 const hit=courseHit(raycaster.ray.origin,raycaster.ray.direction,hole);
 if(!hit)return;
 const point=new Vector3(hit.x,height(hit.x,hit.z,hole),hit.z),distance=point.distanceTo(raycaster.ray.origin);
 if(distance<raycaster.near||distance>raycaster.far)return;
 intersections.push({distance,point,object:this});
}}

// Explicitly replace the full-course picker when switching to the feet-based green.
export function inputRaycast(game){return game.mini?puttingRaycast(game.hole):terrainRaycast(game.hole)}

export function puttingRaycast(hole){return function(raycaster,intersections){const o=raycaster.ray.origin,d=raycaster.ray.direction;let previous=null;for(let t=0;t<1000;t+=.75){const x=o.x+d.x*t,z=o.z+d.z*t,gap=o.y+d.y*t-miniHeight(hole,x,z);if(gap<=0&&previous!==null){let lo=previous,hi=t;for(let i=0;i<18;i++){const m=(lo+hi)/2;if(o.y+d.y*m>miniHeight(hole,o.x+d.x*m,o.z+d.z*m))lo=m;else hi=m}if(hi<raycaster.near||hi>raycaster.far)return;intersections.push({distance:hi,point:new Vector3(o.x+d.x*hi,o.y+d.y*hi,o.z+d.z*hi),object:this});return}previous=t}}}
