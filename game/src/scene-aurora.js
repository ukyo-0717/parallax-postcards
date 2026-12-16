import {sky,fill,ellipse,line,poly,path,label,pine,sceneFrame} from './scene-kit.js';
export function drawAurora(ctx,changed=()=>false){sceneFrame(ctx,0,0,1000,800,c=>{
  sky(c,'#162b50','#45637c');
  // Starfield and layered aurora ribbons over a distant snowy horizon.
  for(let i=0;i<55;i++){let x=(i*173+31)%1000,y=38+(i*97)%300;if(changed('auroraStar')&&i===0)continue;ellipse(c,changed('distantStar')&&i===4?'#538cc6':'#fff3c7',x,y,i%4===0?4:2,i%4===0?4:2)}
  for(let k=0;k<5;k++){const col=changed('auroraRibbon')&&k===1?'#e69abd':['#86d5a5','#74d1b0','#91dfc3','#a1dabb','#7cc8a8'][k];path(c,col,20-k*2,[[k*205-30,72],[k*205+66,133],[k*205+135,222],[k*205+222,195],[k*205+300,102]])}
  poly(c,'#91aeb0',[[0,386],[141,305],[275,384],[406,280],[553,388],[722,299],[871,380],[1000,316],[1000,800],[0,800]]);
  // Pine forest silhouetted along a frozen lake.
  for(let i=0;i<18;i++){let x=i*61-16,y=500+(i%4)*21,s=90+(i%3)*27;pine(c,x,y,s,i%2?'#294c59':'#31535e');if(i%3===0)path(c,'#dae4d8',5,[[x-s*.2,y-s*.52],[x,y-s*.63],[x+s*.19,y-s*.5]])}
  fill(c,'#8caeb2',0,589,1000,211);poly(c,'#b6d4d1',[[0,608],[180,585],[330,612],[530,589],[690,616],[840,590],[1000,610],[1000,800],[0,800]]);
  // Aurora reflections broken into luminous bands in the ice.
  for(let i=0;i<7;i++){if(changed('iceReflection')&&i===0)continue;path(c,i%2?'#9ad9ba':'#c0e3cb',5,[[i*154,656+i%3*29],[i*154+91,656+i%3*29]])}
  // Two stitched snow tents with guy lines and flags.
  for(const [x,y,col] of [[156,466,'#b55348'],[360,452,'#d1b578']]){poly(c,'#d8ded0',[[x,y+148],[x+96,y],[x+198,y+148]]);poly(c,col,[[x+96,y],[x+198,y+148],[x+96,y+148]]);poly(c,'#f2e6c5',[[x+17,y+123],[x+96,y+8],[x+96,y+148]]);line(c,'#6c7772',3,x+8,y+148,x+204,y+148);line(c,'#cad6c9',2,x+26,y+112,x-14,y+171);line(c,'#cad6c9',2,x+172,y+118,x+216,y+169)}
  line(c,'#544d45',3,252,465,252,439);poly(c,'#f5cd68',changed('snowTentFlag')?[[252,439],[271,457],[252,456]]:[[252,439],[278,445],[252,451]]);
  // Sled with curved runners, harness and three eager sled dogs.
  path(c,changed('sledRunner')?'#c84135':'#493c3b',8,[[612,697],[838,697],[861,681]]);line(c,'#87664f',8,637,641,813,641);line(c,'#87664f',6,650,641,631,695);for(let i=0;i<3;i++){let x=675+i*69,y=620+(i%2)*9;ellipse(c,['#c5b49a','#e1d2b6','#917966'][i],x,y,32,21);ellipse(c,'#57483e',x+23,y-8,14,13);ellipse(c,'#17252c',x+27,y-10,3,3);for(let leg=0;leg<4;leg++)line(c,'#57483e',4,x-13+leg*10,y+13,x-18+leg*10,y+29);path(c,'#ccb995',2,[[x-9,y-6],[x-22,y-17],[x-32,y-12]])}
  path(c,'#dfd5ba',3,[[642,641],[697,612],[771,641],[842,615]]);ellipse(c,changed('dogCollar')?'#ebc64d':'#a65345',698,614,12,4);
  // Bells and small cargo tied to the sled.
  if(!changed('sledBell'))ellipse(c,'#eac65d',785,627,8,8);fill(c,'#9c6148',827,604,35,30);line(c,'#ead3a5',2,831,610,857,610);
  // Mail post and numbered trail marker.
  line(c,'#634e43',11,913,355,913,680);fill(c,'#e1cfaa',870,399,93,71);fill(c,'#885640',881,411,70,46);label(c,changed('postSign')?'9':'4',905,445,27,'#f5dfad');line(c,'#d0b78b',5,913,470,913,500);
  // An amber camp lantern hangs at tent height.
  line(c,'#7d7566',4,409,474,435,496);ellipse(c,changed('campLantern')?'#526775':'#ffd16c',435,501,14,18);line(c,'#d4c49d',3,425,482,445,482);
  // Snow tufts and scattered ice cracks in the foreground.
  for(let i=0;i<18;i++){ellipse(c,'#dce5d9',i*59,766-i%4*17,22,5);path(c,'#72939b',2,[[i*67+18,681+i%4*24],[i*67+34,689+i%4*24],[i*67+43,683+i%4*24]])}
  if(!changed('iceCrack'))path(c,'#547986',3,[[431,654],[454,660],[469,651],[493,658]]);
  if(!changed('pineSnow'))path(c,'#e5eadb',5,[[108,431],[124,417],[141,433]]);
})}
