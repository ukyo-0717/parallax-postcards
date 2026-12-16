import {sky,fill,ellipse,line,poly,path,label,windowBox,sceneFrame} from './scene-kit.js';
export function drawLagoon(ctx,changed=()=>false){sceneFrame(ctx,0,0,1000,800,c=>{
  // Bright split view: sailboat and beach above, clear turquoise reef below.
  sky(c,'#83d2c8','#f7d89e');ellipse(c,'#ffe6a0',805,114,54,54);fill(c,'#8ad2cb',0,355,1000,445);line(c,'#eaf2d3',7,0,354,1000,354);
  // Far shore, beach huts, palms and a striped beach canopy.
  poly(c,'#e4bd79',[[0,303],[139,282],[279,305],[419,278],[554,301],[712,270],[860,299],[1000,276],[1000,377],[0,377]]);
  for(let i=0;i<5;i++){let x=44+i*190;fill(c,['#d67859','#f0d394','#b87859','#e5b86e','#bd7659'][i],x,230+(i%2)*23,113,82);poly(c,'#83534a',[[x-6,232+(i%2)*23],[x+54,190+(i%2)*23],[x+119,232+(i%2)*23]]);windowBox(c,x+20,252,true,17,22);windowBox(c,x+69,252,true,17,22)}
  // Anchored sailboat: patch, rigging, anchor line and buoy.
  poly(c,'#614b42',[[126,304],[332,304],[296,348],[161,348]]);line(c,'#493d38',7,227,165,227,305);poly(c,'#f6ecd2',[[235,177],[314,278],[235,270]]);poly(c,changed('sailPatch')?'#df594a':'#e9c873',[[242,193],[260,218],[241,215]]);line(c,'#66574d',3,227,180,327,268);path(c,'#8b725d',2,[[286,309],[312,365],[320,387]]);ellipse(c,changed('anchorBuoy')?'#d34d42':'#ead075',322,372,11,17);label(c,'12',171,331,15,'#f9e6bc');
  // Atern/gull overhead.
  if(!changed('tern'))path(c,'#384b4d',5,[[759,148],[781,133],[801,148],[823,133],[844,149]]);
  // Coral gardens: branching coral, sea fans, anemones and waving kelp.
  fill(c,'#377c7b',0,540,1000,260);
  for(let i=0;i<12;i++){let x=i*88+9,y=686-i%3*31;colorCoral(c,x,y,i%5,changed('coralFan')&&i===1)}
  for(let i=0;i<8;i++){path(c,i%2?'#447f61':'#337866',12,[[i*147+21,776],[i*147+5,703],[i*147+35,646],[i*147+22,592]]);path(c,'#77ad71',4,[[i*147+22,730],[i*147+56,700],[i*147+67,665]])}
  for(let i=0;i<12;i++){let x=29+i*82,y=475+(i%4)*36;fish(c,x,y,i%3,changed('fishStripe')&&i===6)}
  // Reef turtle with patterned shell; the shell spot changes colour in print two.
  ellipse(c,'#638b58',362,570,75,51);ellipse(c,'#416b50',362,568,43,40);for(let i=0;i<6;i++)line(c,'#9eaa6c',2,331+i*12,545,331+i*12,589);ellipse(c,changed('turtleSpot')?'#e7ca69':'#a7ad70',362,568,11,10);ellipse(c,'#648e60',427,559,21,17);ellipse(c,'#172e35',434,555,3,3);for(const [x,y] of [[313,602],[404,602],[316,538],[403,538]])ellipse(c,'#638b58',x,y,22,12);
  // Beach edge, shells and sand stars in the foreground.
  for(let i=0;i<16;i++){let x=22+i*62,y=755-i%4*12;ellipse(c,i%2?'#f4d6a0':'#e9ac83',x,y,12,7);path(c,'#a77767',2,[[x-8,y],[x,y-8],[x+8,y]])}
  if(!changed('shell')){ellipse(c,'#f6dfb2',444,718,18,10);for(let i=0;i<5;i++)line(c,'#b68970',1,436+i*4,714,444,722)}
  for(let i=0;i<6;i++)ellipse(c,'#ddc881',i*183+45,398+i%2*14,2,2);
  if(!changed('waterline'))ellipse(c,'#f4f4d2',509,354,28,4);
  if(changed('beachWindow'))fill(c,'#395966',44+3*190+20,252,17,22);
  fish(c,821,610,changed('littleFish')?0:2,false);
})}
function colorCoral(c,x,y,k,changed){let col=['#d85658','#f27e68','#d5a25d','#8873a8','#eb9d72'][k];if(changed)col='#9878bc';path(c,col,11,[[x,y+90],[x-8,y+34],[x-28,y+5]]);path(c,col,10,[[x-8,y+36],[x+16,y+10],[x+22,y-15]]);path(c,col,9,[[x,y+56],[x+29,y+39],[x+39,y+12]]);for(const [a,b] of [[-28,5],[22,-15],[39,12]])ellipse(c,col,x+a,y+b,8,9)}
function fish(c,x,y,k,missingStripe){const color=['#e6c767','#f18c5e','#71ced0'][k];ellipse(c,color,x,y,24,12);poly(c,color,[[x-22,y],[x-39,y-13],[x-39,y+13]]);ellipse(c,'#203941',x+12,y-2,2,2);line(c,'#fff0c2',3,x-5,y-9,x-5,y+9);if(!missingStripe)line(c,'#fff0c2',2,x+1,y-8,x+1,y+8)}
