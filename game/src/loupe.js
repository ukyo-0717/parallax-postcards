export function drawLoupe(ctx,mouse,bounds,card,index,drawScene){
  const side=mouse.x<640?bounds[0]:bounds[1];
  ctx.save();
  ctx.beginPath();ctx.arc(mouse.x,mouse.y,78,0,Math.PI*2);ctx.clip();
  // Map the cursor's source point to the center of the lens, then redraw the same panel at 2×.
  ctx.translate(mouse.x,mouse.y);ctx.scale(2,2);
  ctx.translate(-mouse.x,-mouse.y);
  drawScene(ctx,side.x,side.y,side.w,side.h,card,index,mouse.x>=640);
  ctx.restore();
  ctx.save();ctx.shadowColor='#102d35';ctx.shadowBlur=8;ctx.strokeStyle='#173e49';ctx.lineWidth=10;ctx.beginPath();ctx.arc(mouse.x,mouse.y,78,0,Math.PI*2);ctx.stroke();ctx.shadowBlur=0;ctx.strokeStyle='#f7df81';ctx.lineWidth=4;ctx.beginPath();ctx.arc(mouse.x,mouse.y,78,0,Math.PI*2);ctx.stroke();ctx.restore();
}
