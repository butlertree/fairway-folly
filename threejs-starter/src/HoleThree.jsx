import {contouredTerrainHeight} from './course.js';
import {turfPalette,blendGreenTurf} from './turf-palette.js';
import {BunkerGroundMaterial} from './CourseBunkers';
import {CourseWaterfall} from './CourseWaterfall';
import {WaterMaterial} from './Water';
import React,{useMemo} from 'react';
import * as THREE from 'three';
import {holeThree,heightThree,lieThree,coveFraction,greenFraction,coveOutlet} from './hole-three';
import {edgeShape} from './landscape';
import {WaterPond} from './Water';
export function KingfisherTerrain(){const geometry=useMemo(()=>{const p=[],colors=[],idx=[],mowing=[],n=120,m=192,c=holeThree;for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){const a=i/m*Math.PI*2,r=j/n,e=edgeShape(a),x=84*r*e*Math.cos(a),z=123*r*e*Math.sin(a),y=contouredTerrainHeight(x,z,3),surface=lieThree(x,z);p.push(x,y,z);const gr=greenFraction(x,z),col=new THREE.Color(surface==='Sand'?'#e6d4ab':gr<1.22?turfPalette.fairway:coveFraction(x,z)<1.13&&y<65?'#b4c88d':y>86?turfPalette.upland:turfPalette.rough);if(surface!=='Water'&&surface!=='Sand')blendGreenTurf(col,gr,3,x-c.pin.x,z-c.pin.z);col.multiplyScalar(1+.015*Math.sin(x*.035+z*.02)*Math.cos(z*.018));mowing.push(surface==='Fairway'?1:0);colors.push(col.r,col.g,col.b);if(i<m&&j<n){const k=j*(m+1)+i;idx.push(k,k+m+1,k+1,k+1,k+m+1,k+m+2)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.setAttribute('mowing',new THREE.Float32BufferAttribute(mowing,1));g.setIndex(idx);g.computeVertexNormals();return g},[]);return <><mesh geometry={geometry} receiveShadow><BunkerGroundMaterial hole={3} vertexColors roughness={.95} side={THREE.DoubleSide}/></mesh><WaterPond pond={holeThree.lake} terrain flow={.25} level={holeThree.waterLevel}/><CoveSpillway/>{[[-48,-90],[-57,-68],[-53,-43],[51,6],[57,31],[-28,92]].map(([x,z],i)=><group key={i} position={[x,heightThree(x,z),z]}><mesh position={[0,3.5,0]} castShadow><cylinderGeometry args={[.28,.55,7,10]}/><meshStandardMaterial color="#8a6a43"/></mesh>{[-1,1].map((s,k)=><mesh key={s} position={[s*1.3,8+k,0]} scale={[1.2,.65,1]} castShadow><icosahedronGeometry args={[3.4,2]}/><meshStandardMaterial color={k?'#96bd5d':'#639844'}/></mesh>)}</group>)}</>}

function CoveSpillway(){const o=coveOutlet,length=o.x-55;return <><mesh position={[55+length/2,64.04,-18]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[length+.3,6.4,24,4]}/><WaterMaterial flow pond={{x:70,z:-18,rx:25,rz:5}}/></mesh><CourseWaterfall outlet={o} level={64.04} rotation={Math.PI/2}/></>}
