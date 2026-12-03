// Putting coordinates are feet, aligned with the full-course X/Z axes. No distance compression.
export const FEET_PER_METRE=1/.3048;
export const greenSizes={1:[14.95,13],2:[17,16],3:[18,16],4:[20,16],5:[20,16],6:[23,13],7:[20,16],8:[24,18],9:[20,16],10:[21,16],11:[24,12],12:[25,15],13:[26,13],14:[27,15],15:[22,13],16:[20,15],17:[24,17],18:[22,16]};
// amplitude (feet), axis angle, offset (feet), transition width (feet).
// Shelves use smooth tanh transitions; Gaussian shoulders create local breaks, not a cup funnel.
export const naturalDesigns={
 1:{name:'Verdant rolls',shelves:[[.9,.3,0,13]],hills:[[-22,-15,19,16,.8],[23,16,17,20,-.55]]},
 2:{name:'Cascade terraces',shelves:[[1.65,1.57,1,9]],hills:[[-24,-21,18,16,.65],[22,17,18,17,-.4]]},
 3:{name:'Kingfisher ridge',shelves:[[.9,.75,-5,11]],hills:[[18,-18,17,15,.65],[-23,17,20,18,-.55]]},
 4:{name:'Amberlight diagonal',shelves:[[1.45,-.6,2,10]],hills:[[-26,21,19,18,.7],[26,-22,21,18,-.45]]},
 5:{name:'Willow double shelf',shelves:[[1.1,1.57,-18,8],[1.1,1.57,19,9]],hills:[[-28,0,20,23,.65]]},
 6:{name:'Starfall saddle',shelves:[],hills:[[-28,0,17,23,1.8],[28,0,18,23,1.55],[0,-24,28,14,.45]]},
 7:{name:'Copperpine spine',shelves:[[.75,.2,0,13]],hills:[[0,-13,10,28,1.8],[-26,22,20,16,-.45]]},
 8:{name:'Seabell crosswind',shelves:[[1.55,-.2,0,21]],hills:[[-30,-26,25,18,.75],[28,24,20,22,-.7]]},
 9:{name:'Azalea three shelves',shelves:[[1.2,.8,-19,8],[1.1,.8,20,9]],hills:[[-23,-18,20,20,.6],[26,14,20,17,-.5]]},
 10:{name:'Creekbank shoulder',shelves:[[.8,1.3,4,18]],hills:[[25,5,16,28,1.45],[-26,-12,22,20,-.55]]},
 11:{name:'Sandstone hogback',shelves:[],hills:[[3,0,35,9,1.6],[-37,-18,19,13,.5],[34,18,19,13,-.4]]},
 12:{name:'Timberroot valley',shelves:[[.8,-.7,7,16]],hills:[[-31,-4,22,27,1.4],[29,8,22,25,1.6],[0,0,15,31,-.4]]},
 13:{name:'Dunewatch split terrace',shelves:[[1.95,.12,-8,9]],hills:[[34,-15,22,17,.65],[-36,17,19,16,-.45]]},
 14:{name:'Alderwater false front',shelves:[[-1.6,1.57,22,7]],hills:[[-34,-8,22,21,.8],[31,0,20,22,.65]]},
 15:{name:'Cedarfall ledges',shelves:[[1.1,.4,-18,10],[.8,-.5,22,12]],hills:[[-28,-17,20,17,.8],[27,18,19,15,-.45]]},
 16:{name:'Hemlock hollow',shelves:[],hills:[[-22,-8,15,27,1.65],[23,14,16,25,1.3],[0,2,12,35,-.65]]},
 17:{name:'Crownridge pass',shelves:[[.7,1.57,-14,15]],hills:[[-29,7,16,25,1.6],[30,6,17,23,1.85],[0,22,22,12,-.45]]},
 18:{name:'Cedar Gate finale',shelves:[[1.3,.65,-17,9],[.85,-.55,20,11]],hills:[[-29,18,22,20,.75],[25,-23,22,16,-.65]]}
};
export function greenRadii(hole){const [x,z]=greenSizes[hole]??greenSizes[1];return {x:x*FEET_PER_METRE,z:z*FEET_PER_METRE}}
export function greenRotation(h){return h<4?0:h===16?-.24:h===15?.08:h===14?-.06:h===6?-.35:.15}
export function greenEdge(h,a){return h<4?1:1+.07*Math.sin(a*3)}
export function naturalOutline(h,n=192){const r=greenRadii(h),a=greenRotation(h),c=Math.cos(a),s=Math.sin(a);return Array.from({length:n},(_,i)=>{const t=i/n*Math.PI*2,e=greenEdge(h,t),x=r.x*e*Math.cos(t),z=r.z*e*Math.sin(t)*(h===14&&Math.sin(t)>0?.65:1);return {x:x*c+z*s,z:-x*s+z*c}})}
export function greenFraction(hole,x,z){const r=greenRadii(hole),a=greenRotation(hole),nx=(x*Math.cos(a)-z*Math.sin(a))/r.x,rawZ=x*Math.sin(a)+z*Math.cos(a),nz=rawZ/(r.z*(hole===14&&rawZ>0?.65:1));return Math.hypot(nx,nz)/greenEdge(hole,Math.atan2(nz,nx))}
export function naturalHeight(hole,x,z){const d=naturalDesigns[hole]??naturalDesigns[1];let y=0;for(const [a,angle,offset,width] of d.shelves)y+=a*Math.tanh((x*Math.cos(angle)+z*Math.sin(angle)-offset)/(width*.72));for(const [cx,cz,rx,rz,a] of d.hills)y+=a*Math.exp(-(((x-cx)/(rx*.78))**2+((z-cz)/(rz*.78))**2));return y*({1:2.6,2:2.0,3:2.4,4:2.1,5:2.0,6:2.8,7:2.2,8:2.1,9:2.0,10:2.5,11:2.8,12:2.4,13:1.9,14:1.7,15:2.2,16:2.6,17:2.4,18:2.1}[hole]??2)}
export function naturalSlope(hole,x,z){const e=.025;return {x:(naturalHeight(hole,x+e,z)-naturalHeight(hole,x-e,z))/(2*e),z:(naturalHeight(hole,x,z+e)-naturalHeight(hole,x,z-e))/(2*e)}}
// Four distinct directional areas; choose a genuinely gentle patch within each, never flatten toward an active cup.
export const naturalPins=Object.fromEntries(Object.keys(greenSizes).map(key=>{
 const h=Number(key),r=greenRadii(h),pins=[];
 for(const [u,v] of [[0,.5],[0,-.5],[-.53,0],[.53,0]]){
  let best=null;
  for(let i=-39;i<=39;i++)for(let j=-39;j<=39;j++){
   const nx=i*.02,nz=j*.02,x=nx*r.x,z=nz*r.z;
   if(greenFraction(h,x,z)>.76||pins.some(p=>Math.hypot(p.x-x,p.z-z)<18))continue;
   if(v&& (nz*Math.sign(v)<.16||Math.abs(nx)>.36))continue;
   if(u&& (nx*Math.sign(u)<.35||Math.abs(nz)>.4))continue;
   const s=naturalSlope(h,x,z),slope=Math.hypot(s.x,s.z),score=slope*40+Math.hypot(nx-u,nz-v)*.4;
   if(!best||score<best.score)best={x,z,score};
  }
  pins.push({x:best.x,z:best.z});
 }
 return [h,pins];
}));
export function naturalCup(hole=1,layout=0){return {...naturalPins[hole][((layout%4)+4)%4]}}
