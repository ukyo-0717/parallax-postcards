import {sky,fill,ellipse,line,poly,path,label,pine,sceneFrame} from './scene-kit.js';
export function drawRailway(ctx,changed=()=>false){sceneFrame(ctx,0,0,1000,800,c=>{
  sky(c,'#9ecbd0','#e7d4a6');ellipse(c,'#f6db9d',820,120,43,43);
  // High peaks and layered pine slopes frame the cloud-filled gorge.
  poly(c,'#738c87',[[0,345],[100,164],[185,274],[315,108],[454,324],[585,150],[719,318],[857,123],[1000,342],[1000,600],[0,600]]);
  poly(c,'#e9e1c5',[[249,202],[315,108],[373,206],[337,188],[315,167],[290,203]]);poly(c,'#f1e6c8',[[797,205],[857,123],[910,211],[876,192],[855,170],[835,198]]);
  poly(c,'#476c60',[[0,420],[120,300],[250,429],[400,305],[548,440],[700,303],[835,431],[1000,315],[1000,650],[0,650]]);
  for(let i=0;i<21;i++){let x=(i*73)%1000,y=390+(i*47)%220;pinecraft(c,x,y,36+(i%4)*12,i%3===0?'#31544c':'#3d6256',i===2&&changed('pineTop'))}
  // Waterfall spilling from the upper ledge into the gorge.
  poly(c,'#c5e6ef',[[337,283],[381,276],[395,487],[381,534],[367,486]]);for(let i=0;i<5;i++)path(c,'#f0f1df',4,[[348+i*8,299],[344+i*7,377],[354+i*6,444]]);
  // Clouds drift below the track.
  for(let i=0;i<7;i++){let x=i*155-24,y=582+i%2*23;ellipse(c,'#f4efe0',x,y,94,29);ellipse(c,'#e7e3d3',x+30,y-15,45,24)}
  // Viaduct masonry crosses the gorge; each arch has carefully jointed stones.
  fill(c,'#81796d',0,407,1000,42);fill(c,'#b6a58c',0,443,1000,222);for(let i=0;i<20;i++){line(c,'#84796a',2,i*52,444,i*52,663);line(c,'#958878',2,i*52,489,i*52+49,489);line(c,'#958878',2,i*52,554,i*52+49,554)}
  for(let x=72;x<980;x+=217){c.fillStyle='#476c60';c.beginPath();c.rect(x,497,115,168);c.arc(x+57,497,57,Math.PI,0);c.fill();fill(c,'#829b91',x-5,489,125,12);for(let j=0;j<4;j++)line(c,'#b5a48a',2,x+14+j*25,495,x+14+j*25,531)}
  // Rail bed, sleepers and a steam locomotive hauling numbered carriages.
  fill(c,'#544e49',0,385,1000,20);for(let i=0;i<42;i++)line(c,'#6b5d50',5,i*25,382,i*25,407);line(c,'#353b3b',6,0,382,1000,382);line(c,'#353b3b',6,0,398,1000,398);
  fill(c,'#9c4939',448,322,118,57);fill(c,'#b95a42',430,342,34,37);fill(c,'#383d3d',473,306,21,16);ellipse(c,'#30383b',466,385,18,18);ellipse(c,'#30383b',544,385,18,18);fill(c,'#f0d189',481,331,33,22);fill(c,'#c6ddd0',485,334,24,15);
  for(let i=0;i<4;i++){let x=570+i*93;fill(c,i%2?'#436b78':'#547d84',x,330,88,49);fill(c,'#d7c6a1',x-4,322,96,10);for(let j=0;j<3;j++){fill(c,'#edcf89',x+10+j*26,340,17,19);line(c,'#364b4d',2,x+18+j*26,340,x+18+j*26,359)}label(c,changed('carriageNumber')&&i===2?'8':String(i+1),x+31,374,15,'#f5e2b6')}
  if(!changed('trainSmoke')){ellipse(c,'#f4eee0',451,283,23,15);ellipse(c,'#f4eee0',420,260,17,12);ellipse(c,'#f4eee0',397,243,12,9)}
  // Signal gantry and lenses.
  line(c,'#3e4b49',9,839,267,839,385);line(c,'#3e4b49',7,776,279,908,279);fill(c,'#313e3d',814,285,49,79);ellipse(c,changed('signalLamp')?'#d64a39':'#e6b44f',839,309,12,12);ellipse(c,'#b64235',839,343,12,12);line(c,'#a3b3a3',3,818,368,860,368);
  // Yellow mountain flowers and a bright river glint at the foot of the gorge.
  for(let i=0;i<11;i++){ellipse(c,changed('gorgeFlower')&&i===2?'#e0c249':'#e3d58d',i*91+21,715+i%3*19,7,6);line(c,'#557055',2,i*91+21,719,i*91+21,736)}
  if(!changed('riverRipple'))for(let i=0;i<5;i++)path(c,'#c8ded0',3,[[690+i*27,747],[714+i*27,747]]);
  // The altered rock is a single distinct ledge stone beside the waterfall.
  fill(c,changed('waterfallRock')?'#f8f1da':'#696c60',319,478,24,18);line(c,'#a7b4a4',2,319,478,342,478);
  if(!changed('viaductStone'))fill(c,'#81796d',253,583,31,22);
  if(!changed('highCloud'))ellipse(c,'#fff7df',258,112,38,14);
})}
function pinecraft(c,x,y,s,color,missingTop=false){if(!missingTop)pine(c,x,y,s,color);else poly(c,color,[[x,y-s*.55],[x-s*.48,y-s*.18],[x-s*.25,y-s*.2],[x-s*.63,y],[x+s*.63,y],[x+s*.25,y-s*.2],[x+s*.48,y-s*.18]]);fill(c,'#6a5744',x-3,y,6,18)}
