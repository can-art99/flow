import test from 'node:test';
import assert from 'node:assert/strict';
import {Prism} from '../src/modes/prism.mjs';
for(let n=1;n<=4;n++)test('prism '+n,()=>{
 const g=new Prism(n);
 for(let i=0;i<360;i++)g.step(1/120);
 assert.equal(g.fill,0);
 g.active=true;
 for(let i=0;i<1800&&!g.mask;i++){
   g.input=g.energy;g.step(1/120);
   assert.ok(g.wait>=0);
 }
 assert.equal(g.mask,7);
});
test('overload cools and recovers',()=>{
 const g=new Prism(1,.69);g.active=true;
 for(let i=0;i<40;i++)g.step(1/120);
 g.input=1;for(let i=0;i<120;i++)g.step(1/120);
 assert.equal(g.errors,1);assert.equal(g.fill,0);
 g.input=.69;for(let i=0;i<180;i++)g.step(1/120);
 assert.equal(g.mask&5,1);
});
