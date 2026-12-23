// Putting coordinates are feet, aligned with the full-course X/Z axes. No distance compression.
export const FEET_PER_METRE=1/.3048;
export const greenSizes={1:[14.95,13],2:[17,16],3:[18,16],4:[20,16],5:[20,16],6:[23,13],7:[20,16],8:[24,18],9:[20,16],10:[21,16],11:[24,12],12:[25,15],13:[26,13],14:[27,15],15:[22,13],16:[20,15],17:[24,17],18:[22,16]};
// Rounded, overlapping landforms in feet. No full-width dividing shelves.
// Broad gradients produce readable breaks while permitting a ball to stop.
export const naturalDesigns={
 1:{name:'Meadow backstop',shelves:[],hills:[[-6, -29, 41, 25, 1.29], [32, 12, 23, 29, 0.65]]},
 2:{name:'Cascade runnels',shelves:[],hills:[[-30, 9, 25, 39, 1.4], [14, -8, 21, 39, -0.52], [33, -28, 26, 24, 0.92]]},
 3:{name:'Cove sweep',shelves:[],hills:[[31, -6, 28, 39, 1.55], [-12, 17, 36, 21, -0.56], [-25, -28, 29, 21, 0.66]]},
 4:{name:'Bluff spine',shelves:[],hills:[[-4, -3, 22, 47, 1.21, 0.65], [29, 22, 26, 22, -0.47]]},
 5:{name:'Willow hollows',shelves:[],hills:[[-26, -13, 25, 28, -0.71], [23, 19, 25, 24, -0.61], [2, -8, 28, 30, 0.95]]},
 6:{name:'Starfall saddle',shelves:[],hills:[[-41, 1, 30, 29, 1.33], [31, -10, 25, 34, 1.48], [4, 19, 37, 21, -0.34]]},
 7:{name:'Copperpine nose',shelves:[],hills:[[8, -29, 29, 33, 1.6], [-24, 19, 23, 27, -0.52], [32, 21, 25, 21, 0.67]]},
 8:{name:'Headland bank',shelves:[],hills:[[45, 12, 34, 46, 1.92], [-22, -23, 41, 32, 0.97], [3, 4, 26, 33, -0.42]]},
 9:{name:'Azalea crossing',shelves:[],hills:[[-27, -18, 24, 22, 1.23], [25, 13, 26, 24, 1.26], [-21, 24, 24, 24, -0.43], [22, -24, 24, 22, -0.33]]},
 10:{name:'Creekbank bend',shelves:[],hills:[[38, 1, 31, 40, 1.83], [-26, -27, 36, 25, 1.12], [-8, 17, 30, 27, -0.4]]},
 11:{name:'Sandstone crown',shelves:[],hills:[[4, -3, 39, 27, 1.55], [-40, -16, 28, 24, .58], [37, 17, 28, 25, -.65]]},
 12:{name:'Timberroot clearing',shelves:[],hills:[[-46, -14, 33, 26, 1.51], [38, -19, 36, 27, 1.42], [2, 21, 26, 25, 0.93], [-8, -9, 29, 26, -0.46]]},
 13:{name:'Dunewatch bank',shelves:[],hills:[[-48,5,32,34,2.05],[9,-23,35,23,.75],[35,11,30,26,-.58]]},
 14:{name:'Alderwater landing',shelves:[],hills:[[-43,-10,31,29,1.38],[45,-18,33,31,1.15],[0,39,45,21,-.32],[3,-26,47,27,.26]]},
 15:{name:'Cedarfall apron',shelves:[],hills:[[11, -24, 47, 25, 1.41, -0.25], [-31, 9, 29, 29, 0.79], [28, 16, 32, 23, -0.4]]},
 16:{name:'Hemlock hollow',shelves:[],hills:[[-3, 8, 55, 22, -1.18, 0.55], [-30, -25, 29, 30, 0.66], [31, 26, 31, 27, 0.72]]},
 17:{name:'Crownridge pass',shelves:[],hills:[[-37, 13, 27, 36, 1.65], [31, -13, 31, 37, 1.67], [1, -31, 29, 24, -0.42]]},
 18:{name:'Cedar Gate diagonal',shelves:[],hills:[[-34,-22,31,25,.9],[-7,-11,25,24,.93],[16,5,25,24,.98],[39,22,29,24,.85],[-28,17,33,28,-.26]]},
};
export function greenRadii(hole){const [x,z]=greenSizes[hole]??greenSizes[1];return {x:x*FEET_PER_METRE,z:z*FEET_PER_METRE}}
export function greenRotation(h){return h<4?0:h===16?-.24:h===15?.08:h===14?-.06:h===6?-.35:.15}
const edgeProfiles={
 4:[.075,.3,.035],6:[.065,-.8,.04],7:[-.06,.4,.05],
 9:[-.07,.6,.035],10:[.055,-1,.05],
 12:[.06,.9,.05],15:[-.08,-.4,.03]
};
// Use the same harmonics for the playable fringe and the course cutout.
const edgeTerms=Object.fromEntries(Object.keys(greenSizes).map(key=>{
 const h=Number(key),[skew,phase,tip]=edgeProfiles[h]??[0,0,.07];
 const terms=h<=3?[]:h===13?[[-.10,1,Math.PI/2],[.055,3,.6]]:
  h===18?[[-.12,2,Math.PI/2-1.2],[.035,3,0]]:[[skew,2,phase],[tip,3,phase]];
 return [h,terms.filter(([amplitude])=>amplitude!==0)];
}));
export function greenEdge(h,a){
 let radius=1;
 for(const [amplitude,n,phase] of edgeTerms[h])radius+=amplitude*Math.sin(n*a+phase);
 return radius;
}
export function greenEdgeGLSL(h){
 return '1.0'+edgeTerms[h].map(([amplitude,n,phase])=>
  `+(${amplitude.toFixed(8)})*sin(${n}.0*ga+(${phase.toFixed(8)}))`).join('');
}
export function naturalOutline(h,n=192){const r=greenRadii(h),a=greenRotation(h),c=Math.cos(a),s=Math.sin(a);return Array.from({length:n},(_,i)=>{const t=i/n*Math.PI*2,e=greenEdge(h,t),x=r.x*e*Math.cos(t),z=r.z*e*Math.sin(t)*(h===14&&Math.sin(t)>0?.65:1);return {x:x*c+z*s,z:-x*s+z*c}})}
export function greenFraction(hole,x,z){const r=greenRadii(hole),a=greenRotation(hole),nx=(x*Math.cos(a)-z*Math.sin(a))/r.x,rawZ=x*Math.sin(a)+z*Math.cos(a),nz=rawZ/(r.z*(hole===14&&rawZ>0?.65:1));return Math.hypot(nx,nz)/greenEdge(hole,Math.atan2(nz,nx))}
export function naturalHeight(hole,x,z){const d=naturalDesigns[hole]??naturalDesigns[1];let y=0;for(const [cx,cz,rx,rz,a,angle=0] of d.hills){
 const c=Math.cos(angle),s=Math.sin(angle),dx=x-cx,dz=z-cz;
 y+=a*Math.exp(-(((dx*c+dz*s)/rx)**2+((dz*c-dx*s)/rz)**2));
}return y}
export function naturalSlope(hole,x,z){const e=.025;return {x:(naturalHeight(hole,x+e,z)-naturalHeight(hole,x-e,z))/(2*e),z:(naturalHeight(hole,x,z+e)-naturalHeight(hole,x,z-e))/(2*e)}}
// Four distinct directional areas; choose a genuinely gentle patch within each, never flatten toward an active cup.
export const naturalPins=Object.fromEntries(Object.keys(greenSizes).map(key=>{
 const h=Number(key),r=greenRadii(h),pins=[];
 for(const [u,v] of [[0,.5],[0,-.5],[-.53,0],[.53,0]]){
  let best=null;
  for(let i=-39;i<=39;i++)for(let j=-39;j<=39;j++){
   const nx=i*.02,nz=j*.02,x=nx*r.x,z=nz*r.z;
   if(greenFraction(h,x,z)>.74||pins.some(p=>Math.hypot(p.x-x,p.z-z)<18))continue;
   if(v&& (nz*Math.sign(v)<.16||Math.abs(nx)>.36))continue;
   if(u&& (nx*Math.sign(u)<.35||Math.abs(nz)>.4))continue;
   const s=naturalSlope(h,x,z),slope=Math.hypot(s.x,s.z);
   const score=Math.max(0,slope-.021)*100+slope*3+Math.hypot(nx-u,nz-(v>0&&h===16?.16:v));
   if(!best||score<best.score)best={x,z,score};
  }
  pins.push({x:best.x,z:best.z});
 }
 return [h,pins];
}));
export function naturalCup(hole=1,layout=0){return {...naturalPins[hole][((layout%4)+4)%4]}}
