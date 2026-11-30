import {scenicWindAt} from './wind';
import {miniHeight,cascadePool} from './mini-surfaces';
import {turfMeshData} from './putting-turf';
import {useFrame,useThree} from '@react-three/fiber';
import {greenOutline,offsetOutline} from './mini-boundary.js';
import React,{useMemo,useEffect,useRef} from 'react';
import {RoundedBox} from '@react-three/drei';
import * as THREE from 'three';

// Decoration surrounds the existing playable rectangle; its inner bank faces still match physics.
export function turfTexture(detailed=false){const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;const c=canvas.getContext('2d');c.fillStyle='#e6e8d7';c.fillRect(0,0,256,256);c.fillStyle='rgba(235,242,175,.07)';c.fillRect(0,0,256,128);let seed=17;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};for(let i=0;i<14000;i++){const n=random(),x=random()*256,y=random()*256;c.fillStyle=n>.5?(detailed?'rgba(255,255,220,.27)':'rgba(235,242,175,.12)'):(detailed?'rgba(30,66,32,.22)':'rgba(39,88,39,.09)');c.fillRect(x,y,1,2)}const t=new THREE.CanvasTexture(canvas);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(detailed?.24:.12,detailed?.24:.12);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export function MiniLandscape({hole,cup={x:0,z:-12},game}){
 const foliage=useRef([]),reduced=useMemo(()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false,[]);
 useFrame(()=>{
   if(reduced||!game)return;
   const w=scenicWindAt(game.wind,game.time);
   foliage.current.forEach((tree,i)=>{
     if(!tree)return;
     const pulse=.68+.32*Math.sin(game.time*1.8-i*.6);
     tree.rotation.set(w.z*.009*pulse,0,-w.x*.009*pulse);
   });
 });
 const shape=useMemo(()=>{
   const s=new THREE.Shape();
   if(hole===6||hole>=11){
     offsetOutline(hole,2.6).forEach(({x,z},i)=>i?s.lineTo(x,z):s.moveTo(x,z));
   }else{
     for(let i=0;i<=128;i++){
       const a=i/128*Math.PI*2,r=1+.04*Math.sin(a*5);
       const x=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.45*13*r,z=Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.6*19*r;
       i?s.lineTo(x,z):s.moveTo(x,z);
     }
   }
   s.closePath();
   const cutout=new THREE.Path();cutout.absarc(cup.x,cup.z,1,0,Math.PI*2,true);s.holes.push(cutout);
   return s;
 },[hole,cup.x,cup.z]);return <>
 {[{y:hole>=13?-1.12:-.65,depth:1,color:'#6a984d',scale:1},{y:-1.5,depth:1.3,color:'#426b3b',scale:.99},{y:-2.7,depth:1.5,color:'#294e36',scale:.94}].map((l,i)=><mesh key={i} position={[0,l.y,0]} rotation={[Math.PI/2,0,0]} scale={[l.scale,l.scale,1]} castShadow receiveShadow><extrudeGeometry args={[shape,{depth:l.depth,bevelEnabled:true,bevelSize:.3,bevelThickness:.22,bevelSegments:3,steps:1}]}/><meshStandardMaterial color={hole===11?['#819650','#9d865e','#655a43'][i]:l.color} roughness={1}/></mesh>)}
 {(hole===6||hole>=11?[]:hole===10?[-1]:[-1,1]).flatMap(s=>[-12,-5,4,12].map((z,i)=><group userData={{miniFoliage:true}} key={s+':'+i} position={[s*(11.1+(i%2)*.6),-.25,z]}><mesh scale={[1.5,.55,1.8]} receiveShadow><sphereGeometry args={[1,20,12]}/><meshStandardMaterial color={i%2?'#79a453':'#8bb461'}/></mesh>{i%2===0&&<group ref={tree=>{foliage.current[(s===1?4:0)+i]=tree}}><mesh position={[0,1,0]} castShadow><cylinderGeometry args={[.09,.16,2.5,8]}/><meshStandardMaterial color="#80633f"/></mesh><mesh position={[0,2.5,0]} scale={[1,.7,1]} castShadow><icosahedronGeometry args={[1.15,2]}/><meshStandardMaterial color="#8cb75a"/></mesh></group>}</group>))}

 </>}
export function GreenBank({x,z,w,d}){return <RoundedBox args={[w,.7,d]} radius={.12} smoothness={4} position={[x,.35,z]} castShadow receiveShadow><meshStandardMaterial color="#789451" roughness={.95}/></RoundedBox>}
export function PuttingTurf({floor,hole=1,layout=0}){const texture=useMemo(()=>turfTexture(true),[]);useEffect(()=>()=>texture.dispose(),[texture]);return <ContourTurf texture={texture} hole={hole} layout={layout}/>}

export function roundedGreenShape(halfX=9,halfZ=15,r=3,path=new THREE.Shape()){path.moveTo(-halfX+r,-halfZ);path.lineTo(halfX-r,-halfZ);path.absarc(halfX-r,-halfZ+r,r,-Math.PI/2,0,false);path.lineTo(halfX,halfZ-r);path.absarc(halfX-r,halfZ-r,r,0,Math.PI/2,false);path.lineTo(-halfX+r,halfZ);path.absarc(-halfX+r,halfZ-r,r,Math.PI/2,Math.PI,false);path.lineTo(-halfX,-halfZ+r);path.absarc(-halfX+r,-halfZ+r,r,Math.PI,Math.PI*1.5,false);path.closePath();return path}
export function greenShape(hole=1,offset=0,path=new THREE.Shape()){const p=offset?offsetOutline(hole,offset):greenOutline(hole);p.forEach((v,i)=>i?path.lineTo(v.x,v.z):path.moveTo(v.x,v.z));path.closePath();return path}
export function CurvedBanks({hole=1,game}){const shader=useRef(),{camera}=useThree();useFrame(()=>{if(shader.current){shader.current.uniforms.uBankBall.value.set(game.ball.x,game.ball.y,game.ball.z);shader.current.uniforms.uBankCamera.value.copy(camera.position);shader.current.uniforms.uBankCutaway.value=1}});const geometry=useMemo(()=>{
 const shape=greenShape(hole,.5);
 shape.holes.push(greenShape(hole,0,new THREE.Path()));
 const bank=new THREE.ExtrudeGeometry(shape,{depth:hole===13?2.55:hole===14||hole===16?2.4:.65,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:2});
 if(hole>=13){
   const p=bank.attributes.position;
   for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)-miniHeight(hole,p.getX(i),p.getY(i)));
   bank.computeVertexNormals();
 }
 return bank;
 },[hole]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);
 return <mesh geometry={geometry} rotation={[Math.PI/2,0,0]} position={[0,.65,0]} castShadow receiveShadow><meshStandardMaterial onBeforeCompile={s=>{s.uniforms.uChannel={value:new THREE.Vector4(cascadePool.x,cascadePool.z,cascadePool.rx,hole===3?cascadePool.rz:0)};s.uniforms.uBankBall={value:new THREE.Vector3()};s.uniforms.uBankCamera={value:new THREE.Vector3()};s.uniforms.uBankCutaway={value:0};s.vertexShader='varying vec3 bankWorld;\n'+s.vertexShader;s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nbankWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');s.fragmentShader='varying vec3 bankWorld;uniform vec3 uBankBall;uniform vec3 uBankCamera;uniform float uBankCutaway;uniform vec4 uChannel;\n'+s.fragmentShader;s.fragmentShader=s.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nif(uChannel.w>0.&&bankWorld.x>0.){vec2 q=(bankWorld.xz-uChannel.xy)/uChannel.zw;float a=atan(q.y,q.x);if(length(q)<1.+.12*sin(a*3.+.8)+.06*cos(a*5.))discard;}\nvec3 sight=uBankCamera-uBankBall;float along=dot(bankWorld-uBankBall,sight)/max(dot(sight,sight),.001);vec3 nearest=uBankBall+clamp(along,0.,1.)*sight;if(uBankCutaway>0.5&&along>0.&&along<1.&&distance(bankWorld,nearest)<1.05)discard;');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 grain=bankWorld*vec3(15.0,38.0,15.0);
 float variation=sin(grain.x+sin(grain.z))*sin(grain.y+grain.z);
 variation*=1.0-smoothstep(.45,1.7,length(fwidth(grain)));
 float top=smoothstep(.32,.65,bankWorld.y);
 diffuseColor.rgb*=.92+.12*top+.052*variation;
 `);shader.current=s}} color={hole===12?'#6f8350':hole===11?'#a19a6b':hole===3?'#b9b897':'#799852'} roughness={1}/></mesh>}

function ContourTurf({texture,hole,layout}){const geometry=useMemo(()=>{const data=turfMeshData(hole,88,layout),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(data.positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(data.uv,2));g.setAttribute('color',new THREE.Float32BufferAttribute(data.colors,3));g.setIndex(data.index);g.computeVertexNormals();return g},[hole,layout]);useEffect(()=>()=>geometry.dispose(),[geometry]);return <mesh geometry={geometry} receiveShadow><meshStandardMaterial vertexColors map={texture} bumpMap={texture} bumpScale={.007} roughness={.95} side={THREE.DoubleSide}/></mesh>}
