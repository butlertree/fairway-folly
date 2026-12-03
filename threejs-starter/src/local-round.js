export function createLocalPlayers(names){return names.map((name,i)=>({name:name.trim().slice(0,24)||`Player ${i+1}`,scores:[]}))}
export function finishLocalHole(round,strokes){
 if(round.localComplete||!round.localPlayers||!Number.isInteger(strokes)||strokes<1)throw new Error('Invalid local score');
 const players=round.localPlayers.map((p,i)=>i===round.localSeat?{...p,scores:[...p.scores,strokes]}:p);
 const seat=(round.localSeat+1)%players.length;
 const index=round.localIndex+(seat===0?1:0);
 return {...round,localPlayers:players,localSeat:seat,localIndex:index,localComplete:index>=round.courseHoles.length,name:players[seat].name};
}
