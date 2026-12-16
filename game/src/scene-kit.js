export function fill(ctx,color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
export function ellipse(ctx,color,x,y,rx,ry,rotation=0){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);ctx.fill()}
export function line(ctx,color,width,x1,y1,x2,y2){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
export function poly(ctx,color,points){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(const p of points.slice(1))ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.fill()}
export function path(ctx,color,width,points){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(const p of points.slice(1))ctx.lineTo(p[0],p[1]);ctx.stroke()}
export function label(ctx,text,x,y,size=18,color='#293c3a'){ctx.fillStyle=color;ctx.font=`bold ${size}px Georgia`;ctx.fillText(text,x,y)}
export function sky(ctx,top,bottom){const g=ctx.createLinearGradient(0,0,0,800);g.addColorStop(0,top);g.addColorStop(1,bottom);fill(ctx,g,0,0,1000,800)}
export function windowBox(ctx,x,y,lit=true,w=24,h=34){fill(ctx,'#493e3b',x-3,y-3,w+6,h+6);fill(ctx,lit?'#f8d47f':'#38515a',x,y,w,h);line(ctx,'#493e3b',3,x+w/2,y,x+w/2,y+h)}
export function tree(ctx,x,y,scale,colors=['#9b403a','#db7543','#f2a650']){fill(ctx,'#68483c',x-7*scale,y,14*scale,110*scale);for(let i=0;i<8;i++)ellipse(ctx,colors[i%colors.length],x+Math.sin(i*2.4)*48*scale,y-12*scale+Math.cos(i*1.7)*27*scale,35*scale,27*scale,i*.3)}
export function pine(ctx,x,y,s,color='#31544e'){poly(ctx,color,[[x,y-s],[x-s*.48,y-s*.35],[x-s*.25,y-s*.36],[x-s*.63,y],[x+s*.63,y],[x+s*.25,y-s*.36],[x+s*.48,y-s*.35]])}
export function sceneFrame(ctx,x,y,w,h,draw){ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x,y);ctx.scale(w/1000,h/800);draw(ctx);ctx.restore()}
