// Each bit records a distinct achievement. Replays can add but never erase a bit.
export const journeyKey='flow.journey.1';
export const worlds=['lumen','gravity','momentum','polar','echo','liquid','thermo','ripple','elastic','shadow','vortex','inertia'];
export function awards(mask=0){return [1,2,4].filter(bit=>bit&mask).length}
export function progress(data,world,count){
  const levels=data?.[world]||[];
  let done=0,total=0;
  while(done<count && Number.isInteger(levels[done]) && levels[done]>=1 && levels[done]<=7 && (levels[done]&1)){
    total+=awards(levels[done++]);
  }
  return {done,total,next:Math.min(count,done+1),complete:done===count};
}
export function complete(data,world,count,n,mask){
  if(!worlds.includes(world)||!Number.isInteger(n)||n<1||n>progress(data,world,count).next||
     !Number.isInteger(mask)||mask>7||mask<1||!(mask&1))throw Error('Invalid level result');
  const list=Array.isArray(data[world])?data[world].slice(0,count):[];
  list[n-1]=(list[n-1]|mask)&7;
  return {...data,[world]:list};
}
