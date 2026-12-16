export function firstUnfound(differences,found){return differences.findIndex((_,index)=>!found.includes(index))}
export function drawHintRing(ctx,difference,bounds,phase=0){if(!difference)return;const b=bounds[0];ctx.save();ctx.strokeStyle='#ffffffaa';ctx.lineWidth=4;ctx.beginPath();ctx.arc(b.x+difference.x*b.w,b.y+difference.y*b.h,38+Math.sin(phase)*7,0,Math.PI*2);ctx.stroke();ctx.restore()}
