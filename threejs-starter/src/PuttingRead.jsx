import React,{useState} from 'react';
export function PuttingRead({game}){
 const [enabled,setEnabled]=useState(false);
 if(!game.mini||game.mode!=='ready')return null;
 return <><div className="putting-read-overlay">
 {enabled&&(game.screenBreaks??[]).map((p,i)=><span key={i} className="slope-flow" style={{left:p.x,top:p.y,transform:`translate(-50%,-50%) rotate(${p.angle}deg)`,'--flow-duration':`${Math.max(1.1,5.5-p.grade*75)}s`,'--flow-delay':`${-(i*.73)%5}s`,opacity:Math.min(.9,.68+p.grade*4)}} aria-hidden="true"><i/></span>)}
 </div><button className="slope-toggle" aria-pressed={enabled} onClick={()=>setEnabled(v=>!v)}>{enabled?'Reading green':'Read green'}</button>{enabled&&<span className="slope-key">Dots flow downhill</span>}</>;
}
