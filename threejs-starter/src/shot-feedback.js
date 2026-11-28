// Measure the actual simulated shot, not the club's flat-ground estimate.
const yards = (a,b) => Math.hypot(a.x-b.x,a.z-b.z)/.9144;
export function beginShotFeedback(g){
 g.lastShot=null;
 g.shotMeasurement={origin:{...g.ball},club:g.club,carry:null};
}
export function recordLanding(g){
 const shot=g.shotMeasurement;
 if(shot&&shot.carry===null)shot.carry=yards(shot.origin,g.ball);
}
export function finishShotFeedback(g,lie,penalty=0){
 const shot=g.shotMeasurement;
 if(!shot)return;
 g.lastShot={club:shot.club,carry:shot.carry,total:yards(shot.origin,g.ball),lie,penalty,at:g.time};
 g.shotMeasurement=null;
}
export function shotFeedbackText(shot){
 if(!shot)return '';
 return `${shot.club} · ${shot.carry===null?'':`${Math.round(shot.carry)} yd carry · `}${Math.round(shot.total)} yd total · ${shot.lie}${shot.penalty?' · +1 penalty':''}`;
}
