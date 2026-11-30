import {naturalCup,FEET_PER_METRE} from './natural-greens.js';
const fullPinLayouts={18:[{x:0,z:-12},{x:-4.5,z:-11},{x:4,z:-11},{x:1,z:-8.5}],17:[{x:0,z:-12},{x:-4.5,z:-11},{x:4.2,z:-10.6},{x:1.4,z:-8.6}],16:[{x:0,z:-12},{x:-4.4,z:-11},{x:4.2,z:-11},{x:1,z:-8.4}],15:[{x:0,z:-12},{x:-4.8,z:-11},{x:4.5,z:-10.5},{x:1.5,z:-8.1}],14:[{x:0,z:-12},{x:-4.5,z:-12},{x:4.5,z:-12},{x:1,z:-13.5}],13:[{x:0,z:-12},{x:-4,z:-11},{x:4.5,z:-11.5},{x:1,z:-8.8}],12:[{x:0,z:-12},{x:-4.2,z:-11},{x:4.5,z:-11},{x:1,z:-8.5}],11:[{x:0,z:-12},{x:-4.2,z:-10.8},{x:4.1,z:-11},{x:1,z:-8.5}],10:[{x:0,z:-12},{x:-4,z:-10.5},{x:4.5,z:-10.8},{x:0,z:-8.5}],7:[{x:0,z:-12},{x:-3,z:-10},{x:3,z:-10},{x:0,z:-8}],8:[{x:0,z:-12},{x:-4,z:-10},{x:4,z:-10},{x:0,z:-8}],9:[{x:0,z:-12},{x:-4,z:-10},{x:4,z:-10},{x:0,z:-8}],4:[{x:0,z:-12},{x:-4.7,z:-10.5},{x:4.5,z:-11},{x:0,z:-8.2}],5:[{x:0,z:-12},{x:-4,z:-11.5},{x:4.3,z:-10.8},{x:0,z:-8.5}],6:[{x:0,z:-12},{x:-4.3,z:-10.5},{x:4.5,z:-11.7},{x:-1,z:-8.2}],1:[{x:0,z:-12},{x:-5,z:-10.5},{x:3,z:-11.8},{x:-6.7,z:-8}],2:[{x:0,z:-12},{x:-4,z:-10.7},{x:4.3,z:-11.8},{x:-7,z:-9}],3:[{x:0,z:-12},{x:-5.8,z:-9},{x:5.1,z:-9.8},{x:0,z:-6.3}]};
[fullPinLayouts[7],fullPinLayouts[8]]=[fullPinLayouts[8],fullPinLayouts[7]];
// The same four natural pin positions are used during the approach and putting.
export const cupLayouts=Object.fromEntries(Object.keys(fullPinLayouts).map(h=>[h,[0,1,2,3].map(layout=>({...naturalCup(Number(h),layout),layout}))]));
export function cupFor(hole=1,layout=0){return {...cupLayouts[hole][((layout%4)+4)%4]}}
export function legacyFixedMiniCup(game){return game.hole===15?{x:1.1,z:-1.6}:game.hole===12?{x:-2.2,z:-2.4}:{x:0,z:0}}
export function miniCup(game){return naturalCup(game.hole??1,game.layout??game.cup?.layout??0)}
export function pinFor(game,course){const p=miniCup(game);return {x:course.pin.x+p.x/FEET_PER_METRE,z:course.pin.z+p.z/FEET_PER_METRE}}

export function legacyMiniCup(hole,layout=0){return fullPinLayouts[hole][layout]}
