const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const fake={style:{setProperty(){}},getContext(){return{}},append(){},hasPointerCapture(){return false}};
const events=[];const ctx={events,navigator:{vibrate(n){events.push(n);return true}},document:{querySelector:()=>fake,querySelectorAll:()=>[],createElement:()=>({...fake})},matchMedia:()=>({}),window:{},location:{hash:''},ResizeObserver:class{observe(){}},requestAnimationFrame(){},assert,console};
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname,'..','test','lab','lab.js'),'utf8')+`
function tickFor(t){for(let k=0;k<t*120&&!s.win;k++)step(1/120,0)}
for(let n=0;n<3;n++){
 m=0;let ok=0;
 for(let j=0;j<450;j++){
   reset(n);s.t=j*.039;s.flight=true;
   for(let k=0;k<1200&&s.flight&&!s.win;k++){
     const gap=gates[n][s.count]-s.y;
     held=gap>0&&gap<55&&abs(portal(s.count)-180)>25;
     step(1/120,0)
   }
   if(s.win)ok++;
 }
 console.log('gravity',n,ok);assert(ok>0);
 m=4;reset(n);
 if(!n){
   held=true;for(const [x,y] of wet){s.tx=x;s.ty=y;tickFor(1.4)}
 }else if(n===1){
   for(const [x,y] of shards){
     const r=hypot(x-s.x,y-s.y);s.vx=550*(x-s.x)/r;s.vy=550*(y-s.y)/r;
     for(let j=0;j<135&&!s.win&&hypot(x-s.x,y-s.y)>23;j++)step(1/120,0)
   }
 }else{
   for(const [x,y] of clouds){
     s.tx=x;
     for(let j=0;j<430&&!s.win&&!s.found[clouds.findIndex(v=>v[0]===x)];j++){
       held=s.y>y+12;step(1/120,0)
     }
   }
 }
 assert(s.win);
 m=1;reset(n);events.length=0;
 for(let pass=0;pass<(n===2?2:1);pass++){
 s.pull=amplitude();s.run=true;s.age=0;
 if(n===1){tickFor(.92);press()}else tickFor(1.45)
 }
 assert(s.win);
 assert(events.length);m=2;reset(n);events.length=0;
 for(const [x,y,sign] of fields[n]){
 s.sign=sign;s.run=true;s.mx=sign===1?x:s.x+(s.x-x)*.2;s.my=sign===1?y:s.y+(s.y-y)*.2;
 for(let j=0;j<650&&s.run;j++){if(sign<0){s.mx=s.x+(s.x-x)*.22;s.my=s.y+(s.y-y)*.22}step(1/120,0)}
 }
 assert(s.win);assert(events.includes(20));
}
m=1;reset(3);s.pull=.65+.275*sin(.93*1.65);s.run=true;tickFor(1.5);assert(s.win);
`,ctx);
