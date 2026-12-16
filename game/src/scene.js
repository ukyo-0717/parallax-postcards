import {differences} from './postcards.js';
import {drawOasis} from './scene-oasis.js';
import {drawCanal} from './scene-canal.js';
import {drawRailway} from './scene-railway.js';
import {drawLagoon} from './scene-lagoon.js';
import {drawGarden} from './scene-garden.js';
import {drawAurora} from './scene-aurora.js';
import {sceneFrame} from './scene-kit.js';

const renderers={oasis:drawOasis,canal:drawCanal,railway:drawRailway,lagoon:drawLagoon,garden:drawGarden,aurora:drawAurora};
export function drawScene(ctx,x,y,w,h,card,index,second=false){
  const altered=new Set(differences(card).map(d=>d.object));
  const changed=id=>second&&altered.has(id);
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.translate(x,y);ctx.scale(w/1000,h/800);
  renderers[card.scene](ctx,changed);
  ctx.restore();
}
export function drawPostcard(ctx,x,y,w,h,card,index,second=false){
  ctx.fillStyle='#fff2d5';ctx.fillRect(x-8,y-8,w+16,h+16);ctx.fillStyle='#a95d43';ctx.fillRect(x-8,y-8,26,6);ctx.fillRect(x+w-18,y+h+2,26,6);
  drawScene(ctx,x,y,w,h,card,index,second);ctx.strokeStyle='#365a5b';ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);
  ctx.fillStyle='#f5dfab';ctx.fillRect(x+w-45,y+12,36,36);ctx.strokeStyle='#b75e49';ctx.strokeRect(x+w-45,y+12,36,36);ctx.fillStyle='#b75e49';ctx.font='22px Georgia';ctx.fillText('✦',x+w-39,y+39);
}
