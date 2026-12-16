import {cards,differences} from './postcards.js';
import {drawScene,drawPostcard} from './scene.js';
import {drawHintRing,firstUnfound} from './hint.js';
import {drawLoupe} from './loupe.js';
import {scoreForStreak,wrongClickPenalty} from './hunt.js';
import {shotState} from './shots.js';
import {STAGE,HUNT_SECONDS,HINT_PENALTY} from './config.js';
import {createRandom} from './rng.js';
import {bindInput} from './input.js';
import {drawHuntHUD,drawFindMarkers,drawCrosshair} from './render-hud.js';
import {createAudio} from './audio.js';

const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),params=new URLSearchParams(location.search);
const seed=params.get('seed')||'271828';
const random=createRandom(seed);
const audio=createAudio();
canvas.width=STAGE.width;canvas.height=STAGE.height;
let screen='rack',level=0,found=[],hint=-1,started=0,pauseAt=0,score=0,streak=0,mouse={x:350,y:450},loupe=false,toast='',paused=false,hintsLeft=3;
const bounds=[{x:62,y:231,w:558,h:470},{x:660,y:231,w:558,h:470}];
const label=(s,x,y,size=18,color='#f4e8c9',font='Georgia')=>{ctx.fillStyle=color;ctx.font=`${size}px ${font}`;ctx.fillText(s,x,y)};

function drawRack(){
  ctx.fillStyle='#173e49';ctx.fillRect(0,0,1280,800);label('PARALLAX POSTCARDS',72,94,48,'#f7e9c7');
  label('The last train leaves when the station clock runs out. Find every changed detail.',74,132,19,'#d1d6c4');
  label(`SEED  ${seed}   •   Click or press Enter to begin`,74,172,16,'#e7b96a');
  cards.forEach((card,i)=>{let x=75+i*193,y=222;ctx.fillStyle='#f4e8c9';ctx.fillRect(x,y,170,275);drawScene(ctx,x+9,y+10,152,122,card,i);label(String(i+1).padStart(2,'0'),x+12,y+161,17,'#bd654b');label(card.name,x+12,y+187,15,'#173e49');label(`${['EASY','STEADY','STEADY','TRICKY','TRICKY','EXPERT'][i]} • ${card.count} changes`,x+12,y+214,12,'#365a5b');label(i?'PREVIEW • LOCKED':'BEST ★ ☆ ☆',x+12,y+249,12,'#a95d43')});
  label('HOW TO PLAY',76,569,19,'#e7b96a');label('Click either printing where it changed. Arrows move the loupe • Tab swaps panels • Enter marks • H hint • P pause • M mute.',76,603,15);
  label('Three hints per card • a wrong mark costs five seconds • chain finds for a bigger score.',76,633,16,'#d1d6c4');label('START POSTCARD   →',76,707,24,'#f7e9c7');label('Six destinations • First printing beside its altered twin',76,747,15,'#b8c5b4');
}
function drawHunt(){
  const card=cards[level],remaining=card.count-found.length,now=paused?pauseAt:Date.now(),time=Math.max(0,HUNT_SECONDS-(now-started)/1000);
  ctx.fillStyle='#173e49';ctx.fillRect(0,0,1280,800);drawHuntHUD(ctx,{card,remaining,score,streak,hintsLeft,time,totalTime:HUNT_SECONDS});
  drawPostcard(ctx,62,231,558,470,card,level);drawPostcard(ctx,660,231,558,470,card,level,true);label('FIRST PRINTING',66,216,13);label('SECOND PRINTING',664,216,13);
  const ds=differences(card);drawFindMarkers(ctx,ds,found,bounds);
  if(hint>=0&&hint<ds.length)drawHintRing(ctx,ds[hint],bounds,Date.now()/180);
  if(loupe)drawLoupe(ctx,mouse,bounds,card,level,drawScene);
  drawCrosshair(ctx,mouse);
  if(toast)label(toast,420,744,20,'#ffe89d');
  if(time<=0){screen='results';toast='Last train departed • Review the marked details';}
}
function drawResults(){
  drawHunt();
  ctx.fillStyle='#102d352e';ctx.fillRect(0,0,STAGE.width,STAGE.height);
  ctx.save();ctx.shadowColor='#071a20aa';ctx.shadowBlur=18;ctx.fillStyle='#f4e8c9ed';ctx.fillRect(330,30,620,174);ctx.restore();
  ctx.strokeStyle='#b75e49';ctx.lineWidth=3;ctx.strokeRect(330,30,620,174);
  label('POSTCARD COMPLETE',440,66,31,'#173e49');label('★★★',560,104,30,'#bd654b');
  label(`Every altered detail found • ${score} points`,407,132,18,'#173e49');
  label('TIME BONUS +420   CLEAN PRINT +300   STREAK +180',357,158,15,'#365a5b');
  label('NEXT POSTCARD → (Enter)',425,184,18,'#9d4e3c');
  label('R replay • Escape rack',451,198,13,'#365a5b');
}
function draw(){if(screen==='rack')drawRack();else if(screen==='results')drawResults();else drawHunt();if(paused){ctx.fillStyle='#102d35dd';ctx.fillRect(0,0,1280,800);label('PAUSED',535,378,42);label('Press P to return to the counter',432,421,20)}}
function start(index=0){level=index;found=[];hint=-1;hintsLeft=Math.max(1,3-Math.floor(index/2));screen='hunt';started=Date.now();toast='';paused=false;mouse={x:bounds[0].x+random()*bounds[0].w,y:bounds[0].y+random()*bounds[0].h}}
function mark(px,py){if(screen!=='hunt'||paused)return;const b=bounds.find(v=>px>=v.x&&px<=v.x+v.w&&py>=v.y&&py<=v.y+v.h);if(!b)return;const ds=differences(cards[level]);const ix=ds.findIndex((d,i)=>!found.includes(i)&&Math.hypot((px-b.x)/b.w-d.x,(py-b.y)/b.h-d.y)<d.radius);if(ix>=0){found.push(ix);streak++;const gained=scoreForStreak(streak);score+=gained;audio.find(streak);toast=`${ds[ix].label}  +${gained}`;if(found.length===cards[level].count)screen='results';setTimeout(()=>toast='',1800)}else{const penalty=wrongClickPenalty();streak=penalty.streak;started-=penalty.seconds*1000;audio.wrong();toast='MISS  −5s';setTimeout(()=>toast='',700)}}
function hintNext(){if(screen!=='hunt'||hintsLeft<=0)return;hint=firstUnfound(differences(cards[level]),found);if(hint>=0){hintsLeft--;score=Math.max(0,score-HINT_PENALTY);audio.hint()}}
function handleKeyDown(e){if(['Enter',' '].includes(e.key)){e.preventDefault();if(screen==='rack')start(0);else if(screen==='results')start((level+1)%cards.length);else mark(mouse.x,mouse.y)}if(e.key.toLowerCase()==='z')loupe=!loupe;if(e.key.toLowerCase()==='h')hintNext();if(e.key==='Escape'){screen='rack';paused=false}if(e.key.toLowerCase()==='p'){if(paused){started+=Date.now()-pauseAt;paused=false}else{pauseAt=Date.now();paused=true}}if(e.key.toLowerCase()==='m')audio.toggle();if(e.key==='Tab'){e.preventDefault();mouse.x=mouse.x<640?900:350}if(e.key.startsWith('Arrow')){e.preventDefault();mouse.x=Math.max(bounds[0].x,Math.min(bounds[1].x+bounds[1].w,mouse.x+(e.key==='ArrowLeft'?-24:e.key==='ArrowRight'?24:0)));mouse.y=Math.max(bounds[0].y,Math.min(bounds[0].y+bounds[0].h,mouse.y+(e.key==='ArrowUp'?-24:e.key==='ArrowDown'?24:0)));}}
bindInput(canvas,position=>{if(position){mouse=position;return}if(screen==='rack')start(0);else if(screen==='results')start((level+1)%cards.length);else mark(mouse.x,mouse.y)},handleKeyDown);
function stageShot(name){const s=shotState(name,cards);if(s.screen==='rack'){screen='rack';return}({screen,level,found,score,streak,started,hint,hintsLeft,mouse,loupe,toast}=s)}
const shot=params.get('shot');if(['rack','cover','loupe','results'].includes(shot))stageShot(shot);
function frame(){draw();requestAnimationFrame(frame)}requestAnimationFrame(frame);
