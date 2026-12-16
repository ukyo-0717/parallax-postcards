export function shotState(name,cards,now=Date.now()){
  if(name==='rack')return {screen:'rack'};
  const level=name==='loupe'?3:4,card=cards[level];
  return {screen:name==='results'?'results':'hunt',level,
    found:name==='loupe'?[0,2,4]:name==='results'?Array.from({length:card.count},(_,i)=>i):[0,6,2],
    score:name==='results'?2420:name==='loupe'?300:420,streak:3,started:now-18000,hint:name==='loupe'?7:-1,hintsLeft:name==='loupe'?1:2,
    mouse:name==='loupe'?{x:950,y:555}:name==='results'?{x:640,y:390}:{x:890,y:450},loupe:name==='loupe',
    toast:name==='loupe'?'a coral fan turns violet  +160':'the pavilion lamp goes dark  +160'};
}
