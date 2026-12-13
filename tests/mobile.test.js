import test from 'node:test';
import assert from 'node:assert/strict';
import {LightSession} from '../mobile/light.mjs';
import {Lumen} from '../src/modes/lumen.js';
import {Clock} from '../src/core/physics.js';

function fixture(platform='ios', overrides={}) {
  let now=0, level=.86;
  const writes=[];
  const api={
    isAvailableAsync:async()=>true,
    isUsingSystemBrightnessAsync:async()=>true,
    getBrightnessAsync:async()=>level,
    setBrightnessAsync:async v=>{ level=v; writes.push(v); },
    restoreSystemBrightnessAsync:async()=>writes.push('system'),
    ...overrides
  };
  const light=new LightSession(api,platform,()=>now);
  return {light,writes,api,advance:ms=>{now+=ms;return light.sample()}};
}
test('simulated control works even if device is unavailable and never writes', async()=>{
  const {light,writes}=fixture('ios',{isAvailableAsync:async()=>false});
  await assert.rejects(light.begin(true));
  assert.equal(light.sample(),null);
  await light.end();
  await light.begin(false);
  light.adjust(.7);
  assert.equal(light.sample(),.7);
  await light.end();
  assert.deepEqual(writes,[]);
});
test('real gesture clamps, coalesces and restores once even for a high starting level', async()=>{
  const {light,writes,advance}=fixture();
  await light.begin(true);
  assert.equal(light.sample(),1);
  assert.deepEqual(writes,[]);
  light.adjust(.5); light.adjust(-1);advance(38);
  assert.deepEqual(writes,[]);
  advance(3);await light.pending;
  assert.equal(light.sample(),0);
  light.adjust(4);advance(40);await light.pending;
  assert.equal(light.sample(),1);
  await light.end();await light.end();
  assert.deepEqual(writes,[.20,.65,.86]);
});
test('a device sample, not the requested level, drives the shared simulation',async()=>{
  const {light,advance}=fixture('ios',{getBrightnessAsync:async()=>.50});
  await light.begin(true);
  light.adjust(.02);advance(45);await light.pending;
  const g=new Lumen(), clock=new Clock();
  for(let i=0;i<52;i++)clock.advance(1/60,dt=>g.step(dt,light.sample()));
  assert.ok(Math.abs(light.sample()-2/3)<.00001);
  assert.equal(g.score,10);
  await light.end();
});
test('pause during write safely serializes the next session behind restoration',async()=>{
  let resolve;
  const {light,api,writes,advance}=fixture();
  const set=api.setBrightnessAsync;
  api.setBrightnessAsync=async v=>{
    if(v===.2)await new Promise(done=>{resolve=done});
    await set(v);
  };
  await light.begin(true);
  light.adjust(0);advance(45);
  const restoring=light.end();
  const restarting=light.begin(true);
  assert.equal(light.sample(),null);
  resolve();await restoring;await restarting;
  assert.deepEqual(writes,[.2,.86]);
  assert.equal(light.sample(),1);
  await light.end();
});
test('Android drops app override and never touches system settings',async()=>{
  const {light,advance,writes}=fixture('android');
  await light.begin(true);
  light.adjust(1);advance(44);await light.pending;await light.end();
  assert.deepEqual(writes,[.65,'system']);
});
test('invalid readings halt hardware gameplay and restoration failure does not block touch',async()=>{
  const {light,advance,api}=fixture();
  await light.begin(true);
  api.getBrightnessAsync=async()=>NaN;
  light.adjust(.5);advance(50);await light.pending;
  assert.equal(light.sample(),null);
  api.setBrightnessAsync=async()=>{throw Error('inactive')};
  await assert.rejects(light.end(),/inactive/);
  await light.begin(false);
  assert.equal(light.sample(),.26);
  await light.end();
});

import {fieldLevel,grabOffset,railLevel} from '../mobile/controls.mjs';

test('thumb moves horizontally in either direction without coupling to vertical drift',()=>{
  for(const width of [228,300,412]){
    const center=width/2, level=.5;
    const drag=(x,y)=>railLevel(x,width,grabOffset(center,width,level));
    assert.equal(drag(center,100),level);
    assert.ok(drag(center+70,108)>level);
    assert.ok(drag(center-70,92)<level);
    assert.equal(drag(center+70,108),drag(center+70,-184));
    assert.equal(drag(0,88),0);
    assert.equal(drag(width,92),1);
    const held=grabOffset(center+8,width,level);
    assert.equal(railLevel(center+8,width,held),level);
    assert.equal(grabOffset(center+48,width,level),0);
    const toX=v=>16+v*(width-32);
    for(const v of [0,.33,.95,1,.88,.55,.32,.67,.2,0]){
      assert.ok(Math.abs(drag(toX(v),103)-v)<1e-6);
    }
  }
});
test('field gestures brighten upward, reverse immediately at the limits',()=>{
  assert.equal(fieldLevel(.5,-60,200),.8);
  assert.equal(fieldLevel(.5,60,200),.2);
  assert.equal(fieldLevel(fieldLevel(.2,90,200),-10,200),.05);
  assert.equal(fieldLevel(fieldLevel(.9,-90,200),10,200),.95);
});
test('rapid reversal drives all thumb positions, final brightness wins after a delayed write',async()=>{
  const {light,api,advance,writes}=fixture();
  let release;
  const original=api.setBrightnessAsync;
  api.setBrightnessAsync=async v=>{
    if(!release)await new Promise(resolve=>{release=resolve});
    await original(v);
  };
  await light.begin(true);
  const points=new Set();
  for(let i=0;i<60;i++){
    const level=railLevel(16+(i<30?i*9:268.5-(i-30)*8),302);
    points.add(level);light.adjust(level);
    assert.equal(advance(1000/60),1);
  }
  assert.equal(points.size,60);
  assert.equal(writes.length,0);
  release();await light.pending;
  advance(20);await light.pending;
  assert.equal(writes.length,2);
  assert.ok(Math.abs(light.sample()-36.5/270)<1e-6);
  assert.ok(writes.every(v=>v>=.2&&v<=.65));
  await light.end();assert.equal(writes.at(-1),.86);
});
