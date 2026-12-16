import {sky,fill,ellipse,line,poly,path,label,sceneFrame} from './scene-kit.js';
export function drawOasis(ctx,changed=()=>false){sceneFrame(ctx,0,0,1000,800,c=>{
  sky(c,'#db8d73','#f5d49a');ellipse(c,changed('sun')?'#dc9b66':'#f4bd5e',770,145,62,62);
  poly(c,'#a96254',[[0,350],[120,330],[190,250],[258,250],[310,315],[390,315],[440,265],[500,260],[568,355],[700,355],[760,295],[825,294],[890,350],[1000,320],[1000,600],[0,600]]);
  poly(c,'#d79b65',[[0,520],[165,453],[340,496],[515,432],[720,480],[870,440],[1000,490],[1000,800],[0,800]]);poly(c,'#f1c77e',[[0,620],[220,560],[420,610],[650,550],[850,585],[1000,550],[1000,800],[0,800]]);
  // An oasis pool catches the first orange light.
  ellipse(c,'#397d77',503,570,232,89);ellipse(c,'#78aaa0',500,559,172,48);
  // Palms, individual curved fronds and fine leaflets.
  for(const [x,y,s] of [[180,478,.85],[355,435,1],[672,431,.94],[848,477,.76]]){fill(c,'#77533e',x-9,y,18,230*s);for(let i=0;i<9;i++){const a=i*Math.PI/4.5,ex=x+Math.cos(a)*112*s,ey=y-Math.sin(a)*72*s;path(c,'#3f7157',12*s,[[x,y+6],[x+Math.cos(a)*55*s,y-Math.sin(a)*40*s],[ex,ey]]);for(let k=1;k<5;k++)line(c,'#91a76b',2*s,x+Math.cos(a)*k*22*s,y-Math.sin(a)*k*15*s,x+Math.cos(a)*k*22*s+Math.sin(a)*10*s,y-Math.sin(a)*k*15*s+Math.cos(a)*7*s)}}
  if(!changed('palmFrond')){path(c,'#355e49',8,[[355,435],[380,411],[421,410]])}
  // Striped caravan tents, stitched seams, ropes and little pennants.
  for(const [x,y,col] of [[95,540,'#b44e3e'],[770,535,'#e0b64f']]){poly(c,'#65483e',[[x,y+135],[x+112,y-3],[x+228,y+135]]);poly(c,'#e9c98f',[[x+112,y-3],[x+228,y+135],[x+112,y+135]]);for(let i=0;i<5;i++)poly(c,changed('tentStripe')&&x<100&&i===2?'#337d91':col,[[x+22+i*38,y+100-i*23],[x+37+i*38,y+82-i*18],[x+53+i*38,y+135],[x+38+i*38,y+135]]);line(c,'#694c3d',3,x+10,y+137,x+232,y+137);line(c,'#f4dfad',2,x+22,y+143,x+216,y+143)}
  // Stone well, rope and a removable wooden bucket.
  ellipse(c,'#82634c',507,612,64,18);fill(c,'#b99468',448,600,118,48);for(let i=0;i<6;i++)line(c,'#785c45',3,451+i*21,604,451+i*21,645);ellipse(c,'#292f30',507,604,43,12);line(c,'#69513d',7,473,564,541,564);line(c,'#614737',3,541,564,541,602);if(!changed('wellBucket'))fill(c,'#a87548',527,596,24,22);
  for(const [i,[x,y,s]] of [[380,687,1],[607,687,.8],[915,700,1.2]].entries()){ellipse(c,changed('clayPot')&&i===2?'#337d91':'#a74f3d',x,y,23*s,28*s);ellipse(c,'#d49264',x,y-22*s,14*s,5*s);line(c,'#713f34',2,x-8*s,y+5*s,x+8*s,y+5*s)}
  // Small desert birds and a patterned saddle blanket.
  for(const [x,y,id] of [[334,154,'birdA'],[390,198,'birdB'],[442,142,'birdC']])if(!(id==='birdA'&&changed('birdA'))){path(c,'#493f3d',4,[[x-12,y],[x,y-8],[x+12,y]])}
  poly(c,changed('mesaFlag')?'#b75c47':'#e8cd79',[[148,335],[177,335],[177,359],[148,351]]);line(c,'#65483e',4,148,335,148,378);
  // Scattered pebbles and wind-drawn dune striations.
  for(let i=0;i<24;i++){ellipse(c,i%2?'#b87f54':'#f5d89d',i*43%1000,646+(i*29%140),8+i%9,3+i%3)}
  for(let i=0;i<5;i++)path(c,'#d49b63',3,[[i*210,704+i%2*22],[i*210+70,689+i%2*22],[i*210+145,698+i%2*22]]);
})}
