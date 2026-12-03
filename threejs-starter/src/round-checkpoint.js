import {roundHoles} from './daily-challenge.js';
import {conditions,holePars} from './rounds.js';
import {validSnapshot} from './multiplayer-state.js';
export function validRoundCheckpoint(saved){
 const {round,shot,scorecard}=saved??{};
 if(!round?.id||!Number.isInteger(round.holes)||round.holes<1||round.holes>holePars.length||!conditions.includes(round.weather)||!Number.isInteger(round.layout)||round.layout<0||round.layout>3)return false;
 const holes=roundHoles(round);
 if(!Array.isArray(holes)||holes.length!==round.holes||new Set(holes).size!==holes.length||holes.some(h=>!Number.isInteger(h)||h<1||h>holePars.length))return false;
 if(round.localPlayers){
  const ps=round.localPlayers,seat=round.localSeat,i=round.localIndex;
  if(!Array.isArray(ps)||ps.length<2||ps.length>4||!Number.isInteger(seat)||seat<0||seat>=ps.length||!Number.isInteger(i)||i<0||i>holes.length)return false;
  if(ps.some((p,j)=>typeof p.name!=='string'||!Array.isArray(p.scores)||p.scores.length!==(round.localComplete?holes.length:i+(j<seat?1:0))||p.scores.some(s=>!Number.isInteger(s)||s<1||s>99)))return false;
  if(!!round.localComplete!==(i===holes.length))return false;
 }
 const index=holes.indexOf(shot?.hole);
 return index>=0&&validSnapshot(shot,shot.hole)&&Array.isArray(scorecard)&&scorecard.length===index&&scorecard.every((h,i)=>h.hole===holes[i]&&h.par===holePars[h.hole-1]&&Number.isInteger(h.strokes)&&h.strokes>0);
}
