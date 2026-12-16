import {sky,fill,ellipse,line,poly,path,windowBox,sceneFrame} from './scene-kit.js';
export function drawCanal(ctx,changed=()=>false){sceneFrame(ctx,0,0,1000,800,c=>{
  sky(c,'#82b8c1','#f2d8aa');ellipse(c,'#f5d28c',818,132,48,48);fill(c,'#465f5b',0,330,1000,190);
  // Distinct gabled houses with chimneys, dormers and patterned windows.
  const houses=[[8,122,'#d47758','#4f7275'],[148,112,'#efd19a','#b75347'],[280,132,'#9db7a2','#435e68'],[437,128,'#d08a5b','#5e6974'],[583,136,'#d8ba82','#497578'],[738,118,'#c26c54','#42545e'],[866,125,'#e4c88e','#9a5147']];
  for(let i=0;i<houses.length;i++){let [x,w,col,roof]=houses[i],top=165+(i%3)*30;fill(c,col,x,top,w,215);if(i%3===0)poly(c,roof,[[x-12,top+5],[x+w/2,top-73],[x+w+12,top+5]]);else if(i%3===1){poly(c,roof,[[x-10,top+7],[x+15,top-64],[x+w-10,top-64],[x+w+10,top+7]]);fill(c,'#e0b891',x+14,top-48,w-28,18)}else poly(c,roof,[[x-12,top+5],[x+w*.25,top-44],[x+w*.7,top-44],[x+w+10,top+5]]);fill(c,'#493f3e',x+w*.45,top-22,16,42);for(let r=0;r<2;r++)for(let j=0;j<2;j++){let id=i===5&&r===0&&j===1?'windowLamp':'w'+i+'-'+r+'-'+j;windowBox(c,x+19+j*43,top+34+r*56,!(id==='windowLamp'&&changed(id)),20,29)}}
  if(!changed('roofFinial')){line(c,'#33494a',6,365,201,365,168);poly(c,'#b95443',[[350,173],[365,160],[380,173],[365,186]])}
  for(const [x,y] of [[78,221],[358,223],[694,181]]){fill(c,'#72564a',x,y-39,24,48);line(c,'#96674d',3,x+3,y-33,x+22,y-33,x+22,y-7)}
  // Laundry strings, towels and a fluttering shirt between upper floors.
  path(c,'#4c5350',3,[[55,222],[200,198],[336,218]]);for(const [i,x] of [112,166,231,286].entries()){line(c,'#75645b',2,x,210+i%2*2,x,254);fill(c,i===1&&changed('laundryShirt')?'#a83f45':['#d9e5d3','#c75a49','#e6c477','#7399a0'][i],x-12,235,24,24);line(c,'#f4dfbd',2,x-8,238,x+6,238)}
  if(!changed('cloudBird'))path(c,'#384b4d',4,[[144,145],[158,138],[172,145]]);
  // Canal, long reflections, ripples and an arched stone bridge.
  fill(c,'#347d87',0,518,1000,282);for(let i=0;i<7;i++)path(c,'#4e7772',12,[[i*150+30,520],[i*150+40,576],[i*150+26,640],[i*150+38,707]]);
  for(let i=0;i<22;i++)path(c,i%2?'#82b5ac':'#d8c58f',3,[[i*49,548+i%5*41],[i*49+55,548+i%5*41]]);
  bridge(c,188,493);bridge(c,505,493);bridge(c,820,493);
  fill(c,changed('bridgeKeystone')?'#dfbb54':'#9a7861',493,439,24,18);
  // Boats carry cabins, rigging, masts, flags and visible portholes.
  boat(c,120,603,'#b4543f',false);boat(c,665,620,'#eed19b',changed('boatMast'));
  // Market awnings are sewn in alternating canvas panels.
  for(let i=0;i<5;i++){let x=30+i*198;fill(c,'#eee0be',x,384,134,54);for(let s=0;s<6;s++)fill(c,changed('awningStripe')&&i===3&&s===2?'#39777d':(s%2?'#c25748':'#e4c47f'),x+s*22,384,22,54);fill(c,'#71594c',x-6,435,146,9)}
  for(let i=0;i<8;i++){ellipse(c,'#775c4b',i*143+18,526,12,19);line(c,'#dbc18f',3,i*143+18,510,i*143+18,534)}
  for(let i=0;i<5;i++)path(c,'#33484a',3,[[i*171+45,318],[i*171+55,309],[i*171+65,318]]);
  if(changed('reflection'))fill(c,'#347d87',490,516,115,190);
})}
function bridge(c,x,y){fill(c,'#d4bd99',x-92,y-17,184,44);for(let i=0;i<7;i++)line(c,'#a38f74',2,x-85+i*27,y-17,x-85+i*27,y+27);c.fillStyle='#347d87';c.beginPath();c.arc(x,y,73,Math.PI,0);c.fill();c.fillRect(x-73,y,146,42);c.strokeStyle='#d4bd99';c.lineWidth=12;c.beginPath();c.arc(x,y,73,Math.PI,0);c.stroke();fill(c,'#d4bd99',x-87,y-17,174,14)}
function boat(c,x,y,hull,flag){poly(c,hull,[[x,y],[x+170,y],[x+141,y+42],[x+31,y+42]]);fill(c,'#614b42',x+58,y-107,7,108);path(c,'#ddd2b5',2,[[x+62,y-101],[x+135,y-38],[x+63,y-48]]);poly(c,'#f0dfbd',[[x+68,y-96],[x+125,y-46],[x+68,y-50]]);line(c,'#514b43',2,x+62,y-108,x+62,y-137);poly(c,flag?'#d95642':'#e5c76e',[[x+64,y-134],[x+96,y-127],[x+64,y-119]]);for(let i=0;i<3;i++)ellipse(c,'#374c50',x+59+i*22,y+18,5,5);fill(c,'#ac714f',x+76,y-29,51,29);line(c,'#f6dfaa',2,x+70,y-1,x+132,y-1)}
