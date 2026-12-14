import {test} from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

test('50 offline stages can be cleared and end once, including checkpoints and automatic transitions',()=>{
  const src=readFileSync(new URL('../mobile/LabSource.js',import.meta.url),'utf8');
  const code=src.split('<script>(()=>{')[1].split('})()</script>')[0];
  const messages=[];
  const node={style:{setProperty(){}},append(){},getContext(){return {}}};
  const ctx={
    document:{querySelector:()=>node,querySelectorAll:()=>[],createElement:()=>node},
    window:{flowConfig:{mode:0,sound:false,haptic:true,completed:[[],[],[],[],[]]},
      ReactNativeWebView:{postMessage:value=>messages.push(JSON.parse(value))}},
    matchMedia:()=>({matches:true}),requestAnimationFrame(){},ResizeObserver:class{observe(){}},
    assert
  };
  vm.runInNewContext(code+`
    for(let i=0;i<5;i++){
      select(i);
      for(let j=0;j<10;j++){
        assert.equal(s.id,j);
        for(let k=0;k<30000&&!s.win;k++){
          if(i===0&&!s.flight&&k%29===0){press();release()}
          if(i===1){
            if(!s.run){
              const t=s.t;s.t+=.93;s.pull=amplitude();s.t=t;
              held=true;release()
            }
            if(s.n===1&&s.age>=.93)press()
          }
          if(i===2){
            const [x,y,p]=field(),r=max(1,hypot(x-s.x,y-s.y));
            if(s.sign!==p)press();
            s.run=true;
            s.mx=clamp(p>0?x:s.x-36*(x-s.x)/r,25,335);
            s.my=clamp(p>0?y:s.y-36*(y-s.y)/r,28,420)
          }
          if(i===3){
            if(!s.run)press();
            held=s.y+s.vy*.11>echoY()
          }
          if(i===4){
            const [x,y]=liquidRoutes[j].find((_,q)=>!s.found[q]);
            s.tx=x;s.ty=y;
            if(s.n===0)held=true;
            if(s.n===1&&k%60===0){
              const r=hypot(x-s.x,y-s.y)||1;
              s.vx=550*(x-s.x)/r;s.vy=550*(y-s.y)/r
            }
            if(s.n===2)held=s.y+s.vy*.24>y
          }
          step(1/120,0);
        }
        assert.ok(s.win,chapters[i][j]+' '+JSON.stringify(s));
        for(let f=0;f<122;f++)step(1/120,0);
      }
      assert.ok(s.done)
    }
  `,ctx,{timeout:10000});
  assert.equal(messages.filter(x=>x.type==='win').length,50);
  assert.ok(messages.some(x=>x.type==='haptic'));
});
