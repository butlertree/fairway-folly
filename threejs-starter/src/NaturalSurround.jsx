import {BunkerGroundMaterial} from './CourseBunkers';
import React,{useMemo,useEffect} from 'react';
import * as THREE from 'three';
import {greenRadii,naturalOutline,FEET_PER_METRE} from './natural-greens.js';
import {getCourse,height,terrainHeight,lie} from './course.js';
// The collar and surrounding slopes are sampled from the real course, in putting feet.
// There is no raised board, collision rail, or artificial barrier around the green.
export function NaturalSurround({hole}){
 const geometry=useMemo(()=>{const c=getCourse(hole),r=greenRadii(hole),base=terrainHeight(c.pin.x,c.pin.z,hole),positions=[],colors=[],index=[],segments=384,rings=96,outline=naturalOutline(hole,384);
 for(let j=0;j<=rings;j++)for(let i=0;i<segments;i++){const a=i/segments*Math.PI*2,f=.997+j/rings*3.203,x=outline[i].x*f,z=outline[i].z*f,wx=c.pin.x+x/FEET_PER_METRE,wz=c.pin.z+z/FEET_PER_METRE,y=(height(wx,wz,hole)-base)*FEET_PER_METRE;positions.push(x,y-.006,z);const color=new THREE.Color(0,0,0);for(const [ox,oz] of [[0,0],[-.65,0],[.65,0],[0,-.65],[0,.65]]){const surface=lie(wx+ox,wz+oz,hole);color.add(new THREE.Color(surface==='Sand'||surface==='Waste sand'?'#d8c597':surface==='Water'?'#679f9d':surface==='Fairway'?'#a7ca77':'#659755').multiplyScalar(.2))}if(f<1.065)color.lerp(new THREE.Color('#91b56a'),Math.max(0,1-(f-1)/.065));colors.push(color.r,color.g,color.b);if(j<rings){const n=j*segments+i,k=j*segments+(i+1)%segments;index.push(n,k,n+segments,k,k+segments,n+segments)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.setAttribute('mowing',new THREE.Float32BufferAttribute(positions.map(()=>0).slice(0,positions.length/3),1));g.setIndex(index);g.computeVertexNormals();return g},[hole]);useEffect(()=>()=>geometry.dispose(),[geometry]);
 return <mesh geometry={geometry} receiveShadow><BunkerGroundMaterial hole={hole} puttingCenter={getCourse(hole).pin} vertexColors roughness={1} side={THREE.DoubleSide}/></mesh>;
}
