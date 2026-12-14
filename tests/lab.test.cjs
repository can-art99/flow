const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const fake={style:{setProperty(){}},getContext(){return{}},append(){},hasPointerCapture(){return false}};
const ctx={document:{querySelector:()=>fake,querySelectorAll:()=>[],createElement:()=>({...fake})},matchMedia:()=>({}),window:{},location:{hash:''},ResizeObserver:class{observe(){}},requestAnimationFrame(){},assert,console};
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
 for(const [x,y,state] of paths[n].slice(1)){s.temp=[.1,.5,.85][state];tickFor(2.8)}
 assert(s.win);
 m=1;reset(n);
 for(let pass=0;pass<(n===2?2:1);pass++){
 s.pull=amplitude();s.run=true;s.age=0;
 if(n===1){tickFor(.92);press()}else tickFor(1.45)
 }
 assert(s.win);
 m=2;reset(n);
 for(const [x,y,sign] of fields[n]){
 s.sign=sign;s.run=true;s.mx=sign===1?x:s.x+(s.x-x)*.2;s.my=sign===1?y:s.y+(s.y-y)*.2;
 for(let j=0;j<650&&s.run;j++){if(sign<0){s.mx=s.x+(s.x-x)*.22;s.my=s.y+(s.y-y)*.22}step(1/120,0)}
 }
 assert(s.win);
}
`,ctx);
