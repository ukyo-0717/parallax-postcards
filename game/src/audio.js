export function createAudio(){
  let context=null,muted=false;
  function tone(frequency,duration=.11,type='sine',volume=.045,delay=0){
    if(muted)return;try{context??=new AudioContext();if(context.state==='suspended')context.resume();const now=context.currentTime+delay,osc=context.createOscillator(),gain=context.createGain();osc.type=type;osc.frequency.setValueAtTime(frequency,now);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);osc.connect(gain);gain.connect(context.destination);osc.start(now);osc.stop(now+duration+.02)}catch{}
  }
  return {find(streak=1){tone(660+Math.min(streak,6)*75,.13,'sine');tone(990+Math.min(streak,6)*80,.16,'sine',.035,.08)},wrong(){tone(150,.2,'triangle',.05)},hint(){tone(740,.22,'sine',.03);tone(1100,.24,'sine',.025,.09)},toggle(){muted=!muted;return muted}};
}
