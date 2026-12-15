import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import liquid from '../mobile/LiquidSource.js';

test('Liquid mobile bridge, 10 stages, both forks and pause',()=>{
 for(const rightRoute of [true,false]){
 const messages=[], nodes={};
 const ctx={document:{querySelector:key=>nodes[key]??={style:{},getContext(){return{}},getBoundingClientRect(){return {width:360,height:450,left:0,top:0}}},querySelectorAll:()=>[]},
 window:{ReactNativeWebView:{postMessage:s=>messages.push(JSON.parse(s))}},matchMedia:()=>({matches:true}),ResizeObserver:class{observe(){}},requestAnimationFrame(){},rightRoute,assert};
 const code=liquid.split('<script>')[1].split('</script>')[0].replace('__CONFIG__',JSON.stringify({completed:[[],[],[],[],[]],sound:false,haptic:true}));
 vm.runInNewContext(code+`
 function run(n){for(let i=0;i<n;i++)step(1/120)}
 for(let j=0;j<10;j++){
 assert.equal(id,j);
 held=1;
 for(let k=0;k<1800&&!chilling;k++){[tx,ty]=drops[0]||[ice,346];run(1)}
 assert.ok(chilling);
 for(let i=0;chilling&&i<600;i++){tx=180+112*Math.sin(i*.084);run(1)}
 assert.equal(phase,1);
 let a=j===3&&x<166?32-gate-x:(fork()&&rightRoute?268:gate)-x,b=276-y,d=hypot(a,b);
 origin=[180,220];held=1;
 canvas.onpointerup({pointerId:1,clientX:180-a/d*90,clientY:220-b/d*90});
 run(160);assert.equal(phase,2);
 for(let pass=0;pass<(twin()?2:1);pass++){
 if(tides())for(let k=0;k<550&&Math.sin(1.85*(t+.83))<.94;k++)run(1);
 held=1;
 for(let i=0;i<1250&&y>34;i++){const k=filters.findIndex(([h])=>y>=h-11);tx=(k<0?cup:hole(k))-wind()*.1;run(1);assert.ok(!retry)}
 for(let i=0;i<90;i++){tx=cup-wind()*.1;run(1)}
 held=false;run(84)
 }
 assert.equal(phase,3);run(130)
 }
 window.flowPause();assert.ok(paused);$('a').onclick({preventDefault(){}})
 `,ctx,{timeout:4000});
 assert.deepEqual(messages.filter(m=>m.type==='win').map(m=>m.value),Array.from({length:10},(_,i)=>[4,i]));
 assert.equal(messages.at(-1).type,'home');
 }
});
