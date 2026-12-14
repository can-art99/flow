import test from 'node:test';
import assert from 'node:assert/strict';
import {Gravity,Tilt,orbits} from '../src/modes/gravity.js';
import {complete,progress} from '../src/core/journey.js';
test('calibration rejects no signal, handles neutral, left, right and stale signal',()=>{
  const t=new Tilt();
  for(let i=0;i<20;i++)t.push(0,0,0,32*i);
  assert.equal(t.read(660),null);
  for(let i=0;i<16;i++)t.push(.7,-9.7,0,700+i*32);
  assert.equal(t.read(1200),0);
  t.push(-2,-9.4,0,1205);assert.equal(t.read(1205),-1);
  t.push(3,-9.2,0,1240);assert.equal(t.read(1240),1);
  assert.equal(t.read(2000),null);
});
test('neutral brakes, inner orbit moves faster, long holds stay bounded',()=>{
  const a=new Gravity(),b=new Gravity();
  for(let i=0;i<110;i++){a.step(1/120,-1);b.step(1/120,1)}
  assert.equal(a.r,82);assert.equal(b.r,166);assert.ok(a.angle>b.angle);
  for(let i=0;i<20;i++)a.step(1/120,1);
  for(let i=0;i<100;i++)a.step(1/120,0);
  const r=a.r;
  for(let i=0;i<100;i++)a.step(1/120,0);
  assert.ok(Math.abs(a.r-r)<.01);
});
test('each orbit level playable with radial input only',()=>{
  let save={lumen:[7]};
  for(let n=1;n<=3;n++){
    const g=new Gravity(n);
    for(let k=0;k<120*65&&!g.done;k++){
      const ahead=a=>(a-g.angle+2*Math.PI)%(2*Math.PI);
      const star=g.stars.filter(s=>!s.taken).sort((a,b)=>ahead(a.a)-ahead(b.a))[0];
      let aim=star.r;
      for(const [ring,a] of g.danger){
        const distance=ahead(a);
        if((distance<.56||distance>6.06)&&Math.abs(orbits[ring]-aim)<22)aim=ring===0?124:82;
      }
      g.step(1/120,Math.max(-1,Math.min(1,(aim-g.r)/13)));
    }
    assert.ok(g.mask,'level '+n);
    save=complete(save,'gravity',3,n,g.mask);
  }
  assert.equal(progress(save,'gravity',3).complete,true);assert.equal(save.lumen[0],7);
});
test('hazard cannot consume multiple lives per crossing, zen never ends',()=>{
  const g=new Gravity(2),zen=new Gravity(2,true);
  for(let k=0;k<120*30;k++){
    g.step(1/120,0);zen.step(1/120,0);
    if(k===250)assert.equal(g.misses,1);
  }
  assert.equal(g.misses,3);assert.equal(g.mask,0);
  assert.ok(!zen.done&&zen.misses===0);
});
