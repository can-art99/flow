import test from 'node:test';
import assert from 'node:assert/strict';
import {progress,complete} from '../src/core/journey.js';
import {Journey,stages,reflection} from '../src/modes/journey.js';
test('one crystal advances, distinct achievements persist independently',()=>{
  let data=complete({},'lumen',20,1,1);
  assert.equal(progress(data,'lumen',20).next,2);
  assert.throws(()=>complete(data,'lumen',20,3,7));
  for(const mask of [5,3,1])data=complete(data,'lumen',20,1,mask);
  assert.equal(data.lumen[0],7);
  data=complete(data,'gravity',20,1,3);
  assert.equal(progress(data,'lumen',20).total,3);
  assert.equal(progress(data,'gravity',20).total,2);
});
for(const delay of [0,14])test('20 chapters with '+delay+' frames of input lag',()=>{
  let data={};
  for(const {n} of stages){
    const g=new Journey(n),queue=Array(delay).fill(.26);
    for(let i=0;i<120*65&&!g.done;i++){
      queue.push(g.target);g.step(1/120,queue.shift());g.events.length=0;
    }
    assert.ok(g.done,'failed '+n);
    assert.equal(g.score,0);
    if(!delay)assert.equal(g.mask,7,'stage '+n);
    data=complete(data,'lumen',20,n,g.mask);
  }
  assert.ok(progress(data,'lumen',20).complete);
});
test('miss a beat and retry without losing progress',()=>{
  let g=new Journey(7);
  for(let i=0;i<360;i++)g.step(1/120,.72);
  assert.equal(g.clean,false);
  for(let i=0;i<900&&!g.done;i++)g.step(1/120,g.target);
  assert.ok(g.done);assert.equal(g.mask&4,0);
});
test('mirror turns the light at the surface',()=>{
  const a=reflection(.6,.52),b=reflection(.85,.52);
  assert.ok(a.y>a.my&&b.y>a.y&&b.x>a.x);
});
