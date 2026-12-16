import {sky,fill,ellipse,line,poly,path,label,tree,sceneFrame} from './scene-kit.js';
export function drawGarden(ctx,changed=()=>false){sceneFrame(ctx,0,0,1000,800,c=>{
  sky(c,'#e9a56e','#f4d2a0');ellipse(c,'#f6d276',820,130,44,44);if(changed('moon'))ellipse(c,'#e9a56e',838,117,39,39);
  // Layered vermilion maple canopy and a far ridge at dusk.
  poly(c,'#79564a',[[0,407],[137,318],[255,388],[406,292],[544,388],[716,303],[868,389],[1000,326],[1000,530],[0,530]]);
  tree(c,100,365,1.12,['#ae483b','#cf5b39','#e28242']);tree(c,865,354,1.05,['#c44436','#dc743d','#e7a348']);tree(c,315,333,.67,['#ba4939','#e07340','#eea34e']);
  // A small pavilion with tiled roof, glowing lamp and decorative lattice.
  fill(c,'#714b42',574,351,203,128);fill(c,'#c98259',605,383,141,91);poly(c,'#613f3b',[[549,359],[669,286],[800,359]]);poly(c,'#db9e65',[[562,356],[669,303],[787,356]]);for(let i=0;i<10;i++)line(c,'#694642',2,570+i*22,354,579+i*20,365);
  fill(c,'#51413c',595,361,152,14);for(let i=0;i<5;i++){line(c,'#e7c48d',3,614+i*27,405,614+i*27,466);line(c,'#e7c48d',2,614,422+i*15,722,422+i*15)}
  ellipse(c,changed('pavilionLamp')?'#4b514f':'#ffd16e',669,372,15,14);line(c,'#553d37',3,668,355,668,396);
  fill(c,changed('pavilionWindow')?'#ffe28b':'#51413c',744,427,18,24);
  // Quiet pond, koi with contrasting black spots, and long reflections.
  fill(c,'#467f7d',0,531,1000,269);for(let i=0;i<9;i++)path(c,'#a5b7a0',5,[[i*123,570+i%3*37],[i*123+72,570+i%3*37]]);
  for(let i=0;i<4;i++){let x=105+i*218,y=646+i%2*53;ellipse(c,i%2?'#f3d9a4':'#e88b57',x,y,36,15);poly(c,'#e88b57',[[x-34,y],[x-58,y-18],[x-55,y+17]]);ellipse(c,'#38504c',changed('koiMark')&&i===2?x+11:x-10,y-2,5,4);ellipse(c,'#202f32',x+20,y-3,3,3);path(c,'#fff0cb',2,[[x-4,y-7],[x+6,y],[x-4,y+7]])}
  // Arched footbridge and carved rail posts.
  fill(c,'#92705a',0,486,1000,21);poly(c,'#b78d69',[[280,501],[328,501],[352,539],[371,556],[400,563],[430,557],[455,536],[475,501],[525,501],[498,558],[461,590],[409,607],[362,594],[320,557]]);line(c,'#6c5548',8,281,484,719,484);for(let i=0;i<16;i++){fill(c,'#835f4c',292+i*27,452,7,35);ellipse(c,'#d2ae7a',295+i*27,450,6,6)}
  if(changed('bridgeRail'))ellipse(c,'#e9c36d',510,483,8,8);
  // Lit stone lantern, path stones, and engraved cap.
  fill(c,'#747068',116,535,77,28);fill(c,'#878174',128,474,53,63);fill(c,'#534e47',123,465,64,12);fill(c,changed('lanternPane')?'#779e82':'#ffd06d',138,483,34,31);poly(c,'#625d54',[[106,470],[151,443],[198,470]]);fill(c,'#706b62',138,562,36,68);
  for(let i=0;i<9;i++){ellipse(c,'#d2b891',i*114+39,734+i%3*16,25,12);line(c,'#927758',2,i*114+20,734+i%3*16,i*114+55,734+i%3*16)}
  ellipse(c,changed('steppingStone')?'#eee2c4':'#d2b891',914,766,25,12);
  // Windblown leaves, seeds, reeds and a small carved sign.
  for(let i=0;i<15;i++){let x=(i*97+45)%970,y=194+(i*53)%580;ellipse(c,changed('fallingLeaf')&&i===2?'#6c95ad':['#c54836','#eb8742','#d7b64d'][i%3],x,y,10,5,i*.3)}
  if(!changed('mapleFruit')){ellipse(c,'#b94b37',367,320,5,10,-.4);ellipse(c,'#b94b37',379,320,5,10,.4);line(c,'#665047',2,373,315,373,305)}
  if(!changed('pondLeaf'))ellipse(c,'#7c9e53',355,680,20,7,-.3);
  ellipse(c,changed('redLeaf')?'#efd258':'#cf5237',551,224,10,5,.5);
  for(let i=0;i<8;i++)line(c,'#4b7160',3,i*137+8,776,i*137+30,741);
})}
