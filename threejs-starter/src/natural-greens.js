// Putting coordinates are feet, aligned with the full-course X/Z axes. No distance compression.
export const FEET_PER_METRE=1/.3048;
export const greenSizes={1:[14.95,13],2:[17,16],3:[18,16],4:[20,16],5:[20,16],6:[23,13],7:[20,16],8:[24,18],9:[20,16],10:[21,16],11:[24,12],12:[25,15],13:[26,13],14:[27,15],15:[22,13],16:[20,15],17:[24,17],18:[22,16]};
// Rounded, overlapping landforms in feet. No full-width dividing shelves.
// Broad gradients produce readable breaks while permitting a ball to stop.
export const naturalDesigns={
 1:{name:'Verdant meadow',shelves:[],hills:[[-23, -13, 27, 25, 1.25], [21, 18, 29, 25, 0.9], [2, -28, 24, 22, -0.4]]},
 2:{name:'Cascade waves',shelves:[],hills:[[-27, 15, 30, 25, 1.45], [22, -20, 28, 30, 1.2], [4, 7, 24, 26, -0.5]]},
 3:{name:'Kingfisher sweep',shelves:[],hills:[[20, -19, 29, 24, 1.4], [-27, -5, 25, 33, 0.8], [-4, 22, 30, 22, -0.55]]},
 4:{name:'Amberlight rolling diagonal',shelves:[],hills:[[-29, 21, 29, 28, 1.4], [27, -23, 31, 26, 1.55], [2, -4, 25, 25, -0.45]]},
 5:{name:'Willow hummocks',shelves:[],hills:[[-29, -19, 28, 24, 1.2], [25, 21, 30, 28, 1.3], [26, -22, 26, 26, -0.55], [-20, 24, 24, 24, -0.35]]},
 6:{name:'Starfall saddle',shelves:[],hills:[[-31, 1, 28, 31, 1.5], [30, -11, 28, 30, 1.35], [0, 20, 32, 24, -0.5]]},
 7:{name:'Copperpine rolling ridge',shelves:[],hills:[[0, -18, 28, 35, 1.5], [-30, 22, 27, 24, 0.8], [27, 15, 25, 28, -0.5]]},
 8:{name:'Seabell broad waves',shelves:[],hills:[[-34, -22, 34, 28, 1.6], [32, 22, 30, 32, 1.4], [-2, 1, 30, 29, -0.55]]},
 9:{name:'Azalea swales',shelves:[],hills:[[-26, -22, 27, 26, 1.4], [30, 12, 29, 29, 1.3], [-21, 24, 27, 24, 0.8], [2, -1, 26, 27, -0.5]]},
 10:{name:'Creekbank shoulder',shelves:[],hills:[[29, 6, 29, 34, 1.7], [-29, -16, 29, 27, 0.9], [-8, 22, 28, 25, -0.45]]},
 11:{name:'Sandstone rolling crown',shelves:[],hills:[[4, -3, 39, 27, 1.55], [-40, -16, 28, 24, 0.75], [37, 17, 28, 25, -0.65]]},
 12:{name:'Timberroot glade',shelves:[],hills:[[-34, -9, 32, 31, 1.5], [32, 15, 31, 30, 1.55], [0, -2, 29, 35, -0.55]]},
 13:{name:'Dunewatch rolling dunes',shelves:[],hills:[[-38, 15, 34, 27, 1.65], [31, -18, 32, 29, 1.6], [0, 8, 29, 26, -0.6]]},
 14:{name:'Alderwater shoulders',shelves:[],hills:[[-39, -22, 32, 29, 1.5], [37, -20, 30, 29, 1.35], [0, -28, 34, 30, 0.35], [0, 34, 40, 33, -0.25]]},
 15:{name:'Cedarfall billows',shelves:[],hills:[[-29, -18, 28, 28, 1.3], [28, 17, 29, 26, 1.4], [2, -3, 25, 27, -0.4]]},
 16:{name:'Hemlock hollow',shelves:[],hills:[[-25, -14, 29, 32, 1.35], [25, 20, 28, 29, 1.4], [0, 2, 26, 33, -0.5]]},
 17:{name:'Crownridge rolling pass',shelves:[],hills:[[-31, 8, 30, 34, 1.6], [33, -9, 31, 32, 1.7], [0, 24, 30, 26, -0.5]]},
 18:{name:'Cedar Gate rolls',shelves:[],hills:[[-30, 20, 31, 28, 1.45], [28, -23, 29, 28, 1.55], [-23, -25, 27, 25, 0.65], [3, 1, 27, 30, -0.5]]},
};
export function greenRadii(hole){const [x,z]=greenSizes[hole]??greenSizes[1];return {x:x*FEET_PER_METRE,z:z*FEET_PER_METRE}}
export function greenRotation(h){return h<4?0:h===16?-.24:h===15?.08:h===14?-.06:h===6?-.35:.15}
export function greenEdge(h,a){return h<4?1:1+.07*Math.sin(a*3)}
export function naturalOutline(h,n=192){const r=greenRadii(h),a=greenRotation(h),c=Math.cos(a),s=Math.sin(a);return Array.from({length:n},(_,i)=>{const t=i/n*Math.PI*2,e=greenEdge(h,t),x=r.x*e*Math.cos(t),z=r.z*e*Math.sin(t)*(h===14&&Math.sin(t)>0?.65:1);return {x:x*c+z*s,z:-x*s+z*c}})}
export function greenFraction(hole,x,z){const r=greenRadii(hole),a=greenRotation(hole),nx=(x*Math.cos(a)-z*Math.sin(a))/r.x,rawZ=x*Math.sin(a)+z*Math.cos(a),nz=rawZ/(r.z*(hole===14&&rawZ>0?.65:1));return Math.hypot(nx,nz)/greenEdge(hole,Math.atan2(nz,nx))}
export function naturalHeight(hole,x,z){const d=naturalDesigns[hole]??naturalDesigns[1];let y=0;for(const [cx,cz,rx,rz,a] of d.hills)y+=a*Math.exp(-(((x-cx)/rx)**2+((z-cz)/rz)**2));return y}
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
