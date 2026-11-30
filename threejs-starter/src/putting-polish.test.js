import test from 'node:test';import assert from 'node:assert/strict';
import {PerspectiveCamera,Vector3} from 'three';
import {turfMeshData,cupCut,turfShade} from './putting-turf.js';
import {miniHeight,miniPool} from './mini-surfaces.js';
import {puttingAim} from './aim.js';
import {puttingCameraPose,keepPuttingBallVisible} from './putting.js';
import {cameraBlend} from './camera-motion.js';
import {createGame,enterGreen,putt,step,mini} from './game.js';
function green(hole,x,z,angle=0){const g=createGame(hole);enterGreen(g);g.ball={x,z,y:miniHeight(hole,x,z)+.3,vx:0,vy:0,vz:0};g.angle=angle;g.puttPower=100;return g}







test('phone address framing reserves room below the ball for a full pullback gesture',()=>{for(const [w,h]of [[375,667],[390,844]])for(let hole=1;hole<=9;hole++)for(const angle of [0,Math.PI/2,-Math.PI/2,Math.PI]){const g=green(hole,0,10,angle),pose=puttingCameraPose(g,w/h),cam=new PerspectiveCamera(45,w/h,.1,500);cam.position.set(...pose.position);cam.lookAt(new Vector3(...pose.target));cam.updateMatrixWorld();const p=new Vector3(g.ball.x,g.ball.y,g.ball.z).project(cam),y=(1-p.y)*h/2;assert.ok(y<h-160,`${hole} pullback clearance`);assert.ok(Math.abs(p.x)<.5)}});


test('a sideways pullback widens the address view to include the ball and first contact',()=>{
  for(const aspect of [390/844,1280/720]){
    const g=green(3,0,10);
    const view={position:[0,3,13],target:[0,.3,10]};
    g.puttCameraAnchor={x:0,z:10,angle:0,view};
    g.pull={x:1,z:0,percent:1};
    assert.deepEqual(puttingCameraPose(g,aspect),view);
    g.pull.percent=100;
    const aim=puttingAim(g);
    assert.equal(aim.contact,'fringe');
    const camera=new PerspectiveCamera(45,aspect,.1,500);
    const project=(pose,point)=>{
      camera.position.set(...pose.position);
      camera.lookAt(new Vector3(...pose.target));
      camera.updateMatrixWorld();
      return new Vector3(point.x,point.y,point.z).project(camera);
    };
    assert.ok(Math.abs(project(view,aim).x)>1);
    const wider=puttingCameraPose(g,aspect);
    assert.deepEqual(wider.target,view.target);
    for(const point of [g.ball,aim]){
      const p=project(wider,point);
      assert.ok(Math.abs(p.x)<.8&&Math.abs(p.y)<.8&&p.z<1);
    }
  }
});
