import test from 'node:test';
import assert from 'node:assert/strict';
import {STEP} from '../src/core/physics.js';
import {LumenTrials,trialAt,instruction} from '../src/modes/lumenTrials.js';
function run(g,t,read=g=>g.target){
  for(let i=0;i<Math.round(t/STEP);i++)g.step(STEP,read(g));
}
function at(hits,zen=true){
  const g=new LumenTrials(zen,17);g.hits=hits;g.next();return g;
}
test('new challenges do not skip the three intro crystals',()=>{
  assert.deepEqual(Array.from({length:8},(_,n)=>trialAt(n)),['focus','focus','focus','trace','focus','pulse','trace','split']);
});
test('trace tolerates a short gap but refuses a stationary player',()=>{
  const g=at(3);run(g,4,g=>g.base);assert.equal(g.hits,3);
  assert.ok(g.events.some(e=>e.type==='retry'));
  const follow=at(3);run(follow,3,g=>g.elapsed>.4&&g.elapsed<.5?g.target+.25:g.target);
  assert.equal(follow.hits,4);
});
test('pulse needs three timed changes with a recoverable missed beat',()=>{
  const g=at(5);const base=g.target;run(g,2,()=>base);
  assert.equal(g.part,0);assert.ok(g.events.some(e=>e.type==='retry'));
  run(g,3);assert.equal(g.part,2);run(g,.7);assert.equal(g.hits,6);
});
test('split ignores inactive facets and scores only once in order',()=>{
  const g=at(7,false);run(g,.8,()=>g.nodes[2].value);
  assert.equal(g.part,0);run(g,.56);assert.equal(g.part,1);assert.equal(g.score,0);
  run(g,1.2);assert.equal(g.hits,8);assert.equal(g.score,10);
  assert.deepEqual(g.events.map(e=>e.type),['facet','facet','hit']);
});
test('timeouts retry the same trial and Zen has no penalty',()=>{
  for(const n of [3,5,7]){
    const g=at(n,false);run(g,g.limit+.65,()=>0);assert.equal(g.lives,2);assert.equal(g.trial,trialAt(n));
    const z=at(n);run(z,50,()=>0);assert.equal(z.lives,3);assert.equal(z.score,0);
  }
});
test('long run with delayed samples stays on screen and completes every trial',()=>{
  const g=at(0,false),queue=Array(7).fill(.26);
  for(let i=0;i<120*190;i++){
    if(i%6===0)queue.push(...Array(6).fill(g.target));
    g.step(STEP,queue.shift());
    assert.ok(Math.abs(Math.sin(g.angle)*(80+211*g.target))+35<195);
    assert.ok(g.target>0&&g.target<1);
    assert.ok(instruction(g).length>0);
  }
  assert.ok(g.hits>45,g.hits);assert.equal(g.lives,3);
});
