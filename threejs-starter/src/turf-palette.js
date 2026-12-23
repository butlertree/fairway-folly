import {naturalHeight,naturalSlope,FEET_PER_METRE} from './natural-greens.js';
import {Color,MathUtils} from 'three';

// One grass palette for the Verdant Isles. Lighting and slope shading provide variation.
export const turfPalette={
 rough:'#659755',
 upland:'#609248',
 fairway:'#a7ca77',
 green:'#b4d181',
 puttingLow:[.21,.36,.07],
 puttingHigh:[.45,.62,.16]
};

const collarColor=new Color('#89ac63');
const greenColor=new Color(turfPalette.green);
// Share the direction of light across both cameras. Keep fine mowing detail
// on the close mesh only, where there are enough vertices to resolve it.
export function contourLight(height,slope){
 const facing=MathUtils.clamp(.5+(-slope.x*.8+slope.z*.6)*4.9,0,1);
 return .77+facing*.4+.075*MathUtils.clamp(height,-2.5,2.5);
}
export function blendGreenTurf(color,fraction,hole,dx,dz){
 if(fraction>=1.19)return;
 color.lerp(collarColor,1-MathUtils.smoothstep(fraction,1.03,1.19));
 const weight=1-MathUtils.smoothstep(fraction,.89,1.015);
 color.lerp(greenColor,weight);
 if(weight&&hole){
  const x=dx*FEET_PER_METRE,z=dz*FEET_PER_METRE;
  const light=contourLight(naturalHeight(hole,x,z),naturalSlope(hole,x,z));
  color.multiplyScalar(1+weight*(light-.97));
 }
}
