export function bindInput(canvas,onPointer,onKey){
  canvas.addEventListener('pointermove',event=>{const r=canvas.getBoundingClientRect();onPointer({x:(event.clientX-r.left)*1280/r.width,y:(event.clientY-r.top)*800/r.height})});
  canvas.addEventListener('click',()=>onPointer(null));
  window.addEventListener('keydown',onKey);
}
