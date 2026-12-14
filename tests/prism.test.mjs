import test from 'node:test';
import assert from 'node:assert/strict';
import {Prism} from '../src/modes/prism.mjs';
for(let n=1;n<=4;n++)test('prism '+n,()=>{
 const g=new Prism(n);
 for(let i=0;i<360;i++)g.step(1/120);
 assert.equal(g.fill,0);
 g.active=true;
 for(let i=0;i<1800&&!g.mask;i++){
   if(n<=2)g.input=g.energy;else if(n===3||Math.abs(g.phase-.64)<.01)g.tap(g.target[0]);g.step(1/120);
   assert.ok(g.wait>=0);
 }
 assert.equal(g.mask,7);
});
test('overload cools and recovers',()=>{
 const g=new Prism(1,.69);g.active=true;
 for(let i=0;i<40;i++)g.step(1/120);
 g.input=1;for(let i=0;i<120;i++)g.step(1/120);
 assert.equal(g.errors,1);assert.equal(g.fill,0);
 g.input=.69;for(let i=0;i<300;i++)g.step(1/120);
 assert.equal(g.mask&5,1);
});
test('wrong sequence replays, missed pulse preserves hits',()=>{
 const m=new Prism(3);m.tap(2);assert.equal(m.wait,0);m.demo=4;m.tap(1);
 assert.ok(m.showing);assert.equal(m.errors,1);
 const p=new Prism(4);p.i=1;p.tap();assert.equal(p.errors,1);assert.equal(p.i,1);
});
test('refraction, additive colors and reflection path',()=>{
 for(const n of [5,6,7]){
   const g=new Prism(n);g.active=true;
   for(let i=0;i<360;i++)g.step(1/120);
   assert.equal(g.mask,0);
   for(const action of [null,null,null,null,null,[.79,.21,.573],[[0,1],[1,2],[0,1],[0]],[[0,2,4]]][n]){
      if(n===5)g.input=action;
      else for(const j of action)g.tap(j);
      for(let i=0;i<270;i++)g.step(1/120);
   }
   assert.equal(g.mask,7);
 }
});
